'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { readStudentRegistration, type RegistrationFieldErrors } from '@/lib/registration-validation'

export type RegistrationState = {
  status: 'idle' | 'registered' | 'already' | 'error'
  message: string
  fieldErrors?: RegistrationFieldErrors
}

const UNIQUE_VIOLATION = '23505'
const MAX_CODE_LENGTH = 32

export async function registerForProblemStatement(
  _previous: RegistrationState,
  formData: FormData,
): Promise<RegistrationState> {
  const code = String(formData.get('code') ?? '').trim()
  const registration = readStudentRegistration(formData)

  if (!code || code.length > MAX_CODE_LENGTH) {
    return { status: 'error', message: 'This problem statement could not be found.' }
  }
  if (!registration.data) {
    return { status: 'error', message: '', fieldErrors: registration.errors }
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return { status: 'error', message: 'Sign in to register for this problem statement.' }
  }

  const { data: statement } = await supabase
    .from('problem_statements')
    .select('code')
    .eq('code', code)
    .eq('is_published', true)
    .maybeSingle()
  if (!statement) return { status: 'error', message: 'This problem statement is no longer available.' }

  const { error } = await supabase.from('problem_registrations').insert({
    user_id: user.id,
    problem_statement_code: code,
    full_name: registration.data.fullName,
    mobile: registration.data.mobile,
    email: registration.data.email,
    team_name: registration.data.teamName,
    team_leader_name: registration.data.teamLeaderName,
    team_members: registration.data.teamMembers,
    registration_status: 'registered',
  })

  if (error?.code === UNIQUE_VIOLATION) {
    return { status: 'already', message: 'You are already registered for this problem statement.' }
  }
  if (error) {
    return { status: 'error', message: 'Registration failed. Please try again.' }
  }

  revalidatePath(`/problem-statements/${code}`)
  revalidatePath('/dashboard')
  return { status: 'registered', message: 'Your registration is confirmed. View your team details on the Student Dashboard.' }
}
