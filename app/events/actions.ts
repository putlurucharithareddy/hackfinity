'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export type RegistrationState = { error: string; success?: undefined } | { success: string; error?: undefined } | null

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const PROBLEM_CODE_PATTERN = /^PS-[A-Z0-9-]{2,20}$/

export async function registerForEvent(_previous: RegistrationState, formData: FormData): Promise<RegistrationState> {
  const eventId = formData.get('eventId')
  const eventSlug = formData.get('eventSlug')
  const teamName = typeof formData.get('teamName') === 'string' ? String(formData.get('teamName')).trim() : ''
  const problemCode = typeof formData.get('problemCode') === 'string' ? String(formData.get('problemCode')).trim() : ''

  if (typeof eventId !== 'string' || !UUID_PATTERN.test(eventId)) {
    return { error: 'This event could not be found. Reload the page and try again.' }
  }
  if (teamName.length > 80) {
    return { error: 'Team name must be 80 characters or fewer.' }
  }
  if (problemCode && !PROBLEM_CODE_PATTERN.test(problemCode)) {
    return { error: 'Choose a valid problem statement or leave it empty.' }
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Log in to register for this event.' }
  }

  const { error } = await supabase.from('registrations').insert({
    event_id: eventId,
    team_name: teamName || null,
    problem_statement_code: problemCode || null,
  })

  if (error) {
    if (error.code === '23505') return { error: 'You are already registered for this event.' }
    if (error.code === '42501') return { error: 'Registration is closed for this event.' }
    return { error: 'Registration could not be saved. Try again shortly.' }
  }

  if (typeof eventSlug === 'string') {
    revalidatePath(`/events/${eventSlug}`)
  }
  revalidatePath('/dashboard')

  return { success: 'You are registered. See the details on your dashboard.' }
}
