'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

function readValue(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

export async function updateOrganizerStatus(formData: FormData) {
  const targetId = readValue(formData, 'profileId')
  const status = readValue(formData, 'status')
  if (!UUID_PATTERN.test(targetId) || !['approved', 'rejected'].includes(status)) return

  const supabase = await createClient()
  const { error } = await supabase.rpc('set_organizer_status', { target_id: targetId, new_status: status })
  if (error) throw new Error('Could not update this organizer.')

  revalidatePath('/admin')
}

export async function updateEventStatus(formData: FormData) {
  const eventId = readValue(formData, 'eventId')
  const status = readValue(formData, 'status')
  if (!UUID_PATTERN.test(eventId) || !['published', 'rejected'].includes(status)) return

  const supabase = await createClient()
  const { error } = await supabase.rpc('set_event_status', { target_id: eventId, new_status: status })
  if (error) throw new Error('Could not update this event.')

  revalidatePath('/admin')
  revalidatePath('/events')
}
