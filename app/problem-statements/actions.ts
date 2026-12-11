'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export type RegistrationState = {
  status: 'idle' | 'registered' | 'already' | 'error'
  message: string
}

const UNIQUE_VIOLATION = '23505'
const MAX_CODE_LENGTH = 32
const MAX_TEAM_NAME_LENGTH = 80

export async function registerForProblemStatement(
  _previous: RegistrationState,
  formData: FormData,
): Promise<RegistrationState> {
  const code = String(formData.get('code') ?? '').trim()
  const teamName = String(formData.get('teamName') ?? '').trim()

  if (!code || code.length > MAX_CODE_LENGTH) {
    return { status: 'error', message: 'This problem statement could not be found.' }
  }
  if (teamName.length > MAX_TEAM_NAME_LENGTH) {
    return { status: 'error', message: `Team name must be ${MAX_TEAM_NAME_LENGTH} characters or fewer.` }
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return { status: 'error', message: 'Sign in to register for this problem statement.' }
  }

  const { error } = await supabase.from('problem_registrations').insert({
    user_id: user.id,
    problem_statement_code: code,
    team_name: teamName || null,
  })

  if (error?.code === UNIQUE_VIOLATION) {
    return { status: 'already', message: 'You are already registered for this problem statement.' }
  }
  if (error) {
    return { status: 'error', message: 'Registration failed. Please try again.' }
  }

  revalidatePath(`/problem-statements/${code}`)
  return { status: 'registered', message: 'You are registered. Good luck!' }
}
