'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { readStudentRegistration, type RegistrationFieldErrors } from '@/lib/registration-validation'

export type RegistrationState = { error?: string; success?: string; fieldErrors?: RegistrationFieldErrors } | null

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const PROBLEM_CODE_PATTERN = /^PS-[A-Z0-9-]{2,20}$/

export async function registerForEvent(_previous: RegistrationState, formData: FormData): Promise<RegistrationState> {
  const eventId = formData.get('eventId')
  const eventSlug = formData.get('eventSlug')
  const problemCode = typeof formData.get('problemCode') === 'string' ? String(formData.get('problemCode')).trim() : ''
  const registration = readStudentRegistration(formData)

  if (typeof eventId !== 'string' || !UUID_PATTERN.test(eventId)) {
    return { error: 'This event could not be found. Reload the page and try again.' }
  }
  if (!registration.data) return { fieldErrors: registration.errors }
  if (problemCode && !PROBLEM_CODE_PATTERN.test(problemCode)) {
    return { error: 'Choose a valid problem statement or leave it empty.' }
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { error: 'Log in to register for this event.' }

  const { data: event, error: eventError } = await supabase
    .from('events')
    .select('id, status, registration_deadline, team_size_max')
    .eq('id', eventId)
    .maybeSingle()

  if (eventError || !event || event.status !== 'published') {
    return { error: 'This event is not available for registration.' }
  }
  if (new Date(event.registration_deadline).getTime() <= Date.now()) {
    return { error: 'Registration is closed for this event.' }
  }
  if (registration.data.teamMembers.length + 1 > event.team_size_max) {
    return { fieldErrors: { teamMembers: `This event allows up to ${event.team_size_max} people per team, including the team leader.` } }
  }

  if (problemCode) {
    const { data: statement } = await supabase
      .from('problem_statements')
      .select('code')
      .eq('code', problemCode)
      .eq('is_published', true)
      .maybeSingle()
    if (!statement) return { error: 'Choose a published problem statement or leave it empty.' }
  }

  const { error } = await supabase.from('registrations').insert({
    user_id: user.id,
    event_id: eventId,
    problem_statement_code: problemCode || null,
    full_name: registration.data.fullName,
    mobile: registration.data.mobile,
    email: registration.data.email,
    team_name: registration.data.teamName,
    team_leader_name: registration.data.teamLeaderName,
    team_members: registration.data.teamMembers,
    registration_status: 'registered',
  })

  if (error) {
    if (error.code === '23505') return { error: 'You are already registered for this event.' }
    if (error.code === '42501') return { error: 'Registration is closed for this event.' }
    return { error: 'Registration could not be saved. Try again shortly.' }
  }

  if (typeof eventSlug === 'string') revalidatePath(`/events/${eventSlug}`)
  revalidatePath('/dashboard')
  return { success: 'Your registration is confirmed. View your team details on the Student Dashboard.' }
}
