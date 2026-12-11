'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { DIFFICULTIES, EVENT_MODES, EVENT_TYPES, TEAM_SIZE_LIMIT, type Difficulty, type EventMode, type EventType } from '@/lib/constants'
import { slugify } from '@/lib/format'
import { createClient } from '@/lib/supabase/server'

export type EventFormState = { error: string } | null

function readField(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function isOneOf<T extends readonly string[]>(options: T, value: string): value is T[number] {
  return (options as readonly string[]).includes(value)
}

function toIsoDate(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

export async function createEvent(_previous: EventFormState, formData: FormData): Promise<EventFormState> {
  const title = readField(formData, 'title')
  const organizerName = readField(formData, 'organizerName')
  const sectorSlug = readField(formData, 'sectorSlug')
  const eventType = readField(formData, 'eventType')
  const mode = readField(formData, 'mode')
  const difficulty = readField(formData, 'difficulty')
  const bannerUrl = readField(formData, 'bannerUrl')
  const description = readField(formData, 'description')
  const eligibility = readField(formData, 'eligibility')
  const prizePool = readField(formData, 'prizePool')
  const teamSize = Number(readField(formData, 'teamSizeMax'))
  const deadline = toIsoDate(readField(formData, 'registrationDeadline'))
  const eventDate = toIsoDate(readField(formData, 'eventDate'))

  if (!sectorSlug) return { error: 'Choose a sector for this event.' }
  if (title.length < 3 || title.length > 160) return { error: 'Title must be 3 to 160 characters.' }
  if (!organizerName || organizerName.length > 160) return { error: 'Enter the organizer name (up to 160 characters).' }
  if (!isOneOf(EVENT_TYPES, eventType)) return { error: 'Choose a valid event type.' }
  if (!isOneOf(EVENT_MODES, mode)) return { error: 'Choose a valid mode.' }
  if (!isOneOf(DIFFICULTIES, difficulty)) return { error: 'Choose a valid difficulty.' }
  if (!description || description.length > 5000) return { error: 'Describe the event (up to 5000 characters).' }
  if (eligibility.length > 1000) return { error: 'Eligibility must be 1000 characters or fewer.' }
  if (prizePool.length > 120) return { error: 'Prize pool must be 120 characters or fewer.' }
  if (!Number.isInteger(teamSize) || teamSize < 1 || teamSize > TEAM_SIZE_LIMIT) {
    return { error: `Team size must be between 1 and ${TEAM_SIZE_LIMIT}.` }
  }
  if (!deadline || !eventDate) return { error: 'Enter a valid registration deadline and event date.' }
  if (new Date(deadline) >= new Date(eventDate)) {
    return { error: 'The registration deadline must be before the event date.' }
  }
  if (bannerUrl && !/^https:\/\/[^\s]+$/.test(bannerUrl)) {
    return { error: 'The banner link must start with https://.' }
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { error: 'Log in to create an event.' }

  const { data: sector } = await supabase.from('sectors').select('slug').eq('slug', sectorSlug).maybeSingle()
  if (!sector) return { error: 'Choose a valid sector.' }

  const slugBase = slugify(title) || 'event'
  const slug = `${slugBase}-${crypto.randomUUID().slice(0, 8)}`

  const { error } = await supabase.from('events').insert({
    organizer_id: user.id,
    slug,
    title,
    organizer_name: organizerName,
    sector_slug: sectorSlug,
    event_type: eventType as EventType,
    mode: mode as EventMode,
    difficulty: difficulty as Difficulty,
    banner_url: bannerUrl || null,
    description,
    eligibility: eligibility || null,
    team_size_max: teamSize,
    prize_pool: prizePool || null,
    registration_deadline: deadline,
    event_date: eventDate,
  })

  if (error) {
    if (error.code === '42501') return { error: 'Only approved organizers can submit events.' }
    return { error: 'The event could not be saved. Check the details and try again.' }
  }

  revalidatePath('/dashboard')
  redirect('/dashboard?submitted=1')
}
