'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export type DashboardActionState = { status: 'success' | 'error'; message: string } | null

function readField(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

export async function updateDashboardProfile(
  _previousState: DashboardActionState,
  formData: FormData,
): Promise<DashboardActionState> {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) return { status: 'error', message: 'Your session has expired. Sign in again to update your profile.' }

  const fullName = readField(formData, 'fullName')
  const mobile = readField(formData, 'mobile').replace(/[\s-]/g, '')
  const college = readField(formData, 'college')
  const course = readField(formData, 'course')
  const year = readField(formData, 'year')
  const teamName = readField(formData, 'teamName')
  const organization = readField(formData, 'organization')
  const description = readField(formData, 'description')
  const avatarUrl = readField(formData, 'avatarUrl')

  if (!fullName || fullName.length > 120) return { status: 'error', message: 'Enter a full name of 1 to 120 characters.' }
  if (mobile && !/^\+?\d{10,15}$/.test(mobile)) return { status: 'error', message: 'Enter a valid mobile number with 10 to 15 digits.' }
  if (college.length > 160 || course.length > 120 || year.length > 20 || teamName.length > 80) {
    return { status: 'error', message: 'One or more student profile fields exceed their allowed length.' }
  }
  if (organization.length > 160 || description.length > 1000) {
    return { status: 'error', message: 'Organization details exceed their allowed length.' }
  }
  if (avatarUrl) {
    try {
      const parsed = new URL(avatarUrl)
      if (parsed.protocol !== 'https:' || avatarUrl.length > 2048) throw new Error('invalid url')
    } catch {
      return { status: 'error', message: 'Use a valid HTTPS image URL for your profile photo.' }
    }
  }

  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: fullName,
      mobile: mobile || null,
      college: college || null,
      course: course || null,
      year: year || null,
      team_name: teamName || null,
      organization: organization || null,
      description: description || null,
      avatar_url: avatarUrl || null,
    })
    .eq('id', user.id)

  if (error) return { status: 'error', message: 'We could not save your profile. Please try again.' }

  revalidatePath('/', 'layout')
  revalidatePath('/dashboard')
  revalidatePath('/dashboard/profile')
  return { status: 'success', message: 'Your profile has been updated.' }
}

export async function updateNotificationPreferences(
  _previousState: DashboardActionState,
  formData: FormData,
): Promise<DashboardActionState> {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) return { status: 'error', message: 'Your session has expired. Sign in again to update settings.' }

  const { error } = await supabase
    .from('profiles')
    .update({
      email_notifications: formData.get('emailNotifications') === 'on',
      event_notifications: formData.get('eventNotifications') === 'on',
    })
    .eq('id', user.id)

  if (error) return { status: 'error', message: 'We could not save your notification preferences. Please try again.' }

  revalidatePath('/dashboard/settings')
  return { status: 'success', message: 'Notification preferences saved.' }
}

export async function updatePassword(
  _previousState: DashboardActionState,
  formData: FormData,
): Promise<DashboardActionState> {
  const passwordValue = formData.get('password')
  const confirmPasswordValue = formData.get('confirmPassword')
  const password = typeof passwordValue === 'string' ? passwordValue : ''
  const confirmPassword = typeof confirmPasswordValue === 'string' ? confirmPasswordValue : ''
  if (password.length < 8 || password.length > 72) {
    return { status: 'error', message: 'Choose a password between 8 and 72 characters.' }
  }
  if (password !== confirmPassword) return { status: 'error', message: 'The passwords do not match.' }

  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) return { status: 'error', message: 'Your session has expired. Sign in again to change your password.' }

  const { error } = await supabase.auth.updateUser({ password })
  if (error) {
    const message = error.code === 'weak_password'
      ? 'Choose a stronger password and try again.'
      : 'We could not change your password. Please try again.'
    return { status: 'error', message }
  }

  revalidatePath('/dashboard/settings')
  return { status: 'success', message: 'Your password has been changed.' }
}
