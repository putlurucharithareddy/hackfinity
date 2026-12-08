'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type AuthFormState = { error: string } | null

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MOBILE_PATTERN = /^\+?\d{10,15}$/

function readField(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function readSecret(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

type SupabaseAuthError = { code?: string; status?: number }

function signInErrorMessage(error: SupabaseAuthError) {
  if (error.code === 'email_not_confirmed') {
    return 'Confirm your email first. Check your inbox for the confirmation link.'
  }
  if (error.status === 429 || error.code === 'over_request_rate_limit') {
    return 'Too many attempts. Wait a moment and try again.'
  }
  if (error.status && error.status >= 500) {
    return 'Sign in is unavailable right now. Try again shortly.'
  }
  return 'Invalid email or password.'
}

function signUpErrorMessage(error: SupabaseAuthError) {
  if (error.code === 'weak_password') {
    return 'Choose a stronger password with at least 8 characters.'
  }
  if (error.code === 'email_address_invalid') {
    return 'Enter an email address that can receive mail.'
  }
  if (error.status === 429 || error.code === 'over_email_send_rate_limit') {
    return 'Too many sign-up attempts. Wait a few minutes and try again.'
  }
  if (error.status && error.status >= 500) {
    return 'Sign up is unavailable right now. Try again shortly.'
  }
  return 'We could not create your account. Check the details and try again.'
}

export async function signIn(_previous: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = readField(formData, 'email').toLowerCase()
  const password = readSecret(formData, 'password')

  if (!EMAIL_PATTERN.test(email) || !password) {
    return { error: 'Enter your email and password.' }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) return { error: signInErrorMessage(error) }

  redirect('/dashboard')
}

export async function signUp(_previous: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const accountType = formData.get('accountType') === 'organizer' ? 'organizer' : 'student'
  const email = readField(formData, 'email').toLowerCase()
  const password = readSecret(formData, 'password')
  const confirmPassword = readSecret(formData, 'confirmPassword')
  const fullName = readField(formData, 'fullName')
  const mobile = readField(formData, 'mobile').replace(/[\s-]/g, '')
  const college = readField(formData, 'college')
  const course = readField(formData, 'course')
  const year = readField(formData, 'year')
  const teamName = readField(formData, 'teamName')
  const organization = readField(formData, 'organization')
  const description = readField(formData, 'description')

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return { error: 'Enter a valid email address.' }
  }
  if (password.length < 8 || password.length > 72) {
    return { error: 'Password must be 8 to 72 characters.' }
  }
  if (password !== confirmPassword) {
    return { error: 'Passwords do not match.' }
  }
  if (!fullName || fullName.length > 120) {
    return { error: 'Enter your full name (up to 120 characters).' }
  }
  if (!MOBILE_PATTERN.test(mobile)) {
    return { error: 'Enter a valid mobile number with 10 to 15 digits.' }
  }
  if (accountType === 'student') {
    if (!college || college.length > 160) return { error: 'Enter your college (up to 160 characters).' }
    if (!course || course.length > 120) return { error: 'Enter your course (up to 120 characters).' }
    if (!year || year.length > 20) return { error: 'Enter your year of study.' }
    if (teamName.length > 80) return { error: 'Team name must be 80 characters or fewer.' }
  } else {
    if (!organization || organization.length > 160) {
      return { error: 'Enter your organization (up to 160 characters).' }
    }
    if (!description || description.length > 1000) {
      return { error: 'Describe what you organize (up to 1000 characters).' }
    }
  }
  if (formData.get('terms') !== 'on') {
    return { error: 'Accept the terms to create your account.' }
  }

  const origin = (await headers()).get('origin')
  if (!origin) {
    return { error: 'Sign up is unavailable from this origin. Reload the page and try again.' }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${origin}/auth/callback`,
      data: {
        account_type: accountType,
        full_name: fullName,
        mobile,
        college: accountType === 'student' ? college : null,
        course: accountType === 'student' ? course : null,
        year: accountType === 'student' ? year : null,
        team_name: accountType === 'student' ? teamName : null,
        organization: accountType === 'organizer' ? organization : null,
        description: accountType === 'organizer' ? description : null,
      },
    },
  })

  if (error) return { error: signUpErrorMessage(error) }

  redirect(`/sign-up-success?type=${accountType}`)
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/')
}
