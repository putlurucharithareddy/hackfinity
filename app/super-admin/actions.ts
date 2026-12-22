'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { AuthFormState } from '@/app/auth/actions'
import { requireSuperAdmin } from '@/lib/super-admin'
import { createClient } from '@/lib/supabase/server'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SUPER_ADMIN_EMAIL = 'infinitycoders1@gmail.com'
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

function readValue(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

export async function superAdminSignIn(_previous: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = readValue(formData, 'email').trim().toLowerCase()
  const password = readValue(formData, 'password')

  if (!EMAIL_PATTERN.test(email) || !password) {
    return { error: 'Enter your email and password.' }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) return { error: error.message }

  if (data.user.email?.toLowerCase() !== SUPER_ADMIN_EMAIL) {
    await supabase.auth.signOut()
    return { error: 'Role mismatch: this account does not have super admin access.' }
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', data.user.id)
    .maybeSingle()

  if (profileError) {
    await supabase.auth.signOut()
    return { error: profileError.message }
  }

  if (profile?.role !== 'super_admin') {
    await supabase.auth.signOut()
    return { error: 'Role mismatch: this account does not have super admin access.' }
  }

  redirect('/super-admin/dashboard')
}

export async function updateOrganizerStatus(formData: FormData) {
  await requireSuperAdmin()

  const targetId = readValue(formData, 'profileId')
  const status = readValue(formData, 'status')
  if (!UUID_PATTERN.test(targetId) || !['approved', 'rejected'].includes(status)) return

  const supabase = await createClient()
  const { error } = await supabase.rpc('set_organizer_status', { target_id: targetId, new_status: status })
  if (error) throw new Error('Could not update this organizer.')

  revalidatePath('/super-admin/dashboard')
}

export async function updateEventStatus(formData: FormData) {
  await requireSuperAdmin()

  const eventId = readValue(formData, 'eventId')
  const status = readValue(formData, 'status')
  if (!UUID_PATTERN.test(eventId) || !['published', 'rejected'].includes(status)) return

  const supabase = await createClient()
  const { error } = await supabase.rpc('set_event_status', { target_id: eventId, new_status: status })
  if (error) throw new Error('Could not update this event.')

  revalidatePath('/super-admin/dashboard')
  revalidatePath('/events')
}
