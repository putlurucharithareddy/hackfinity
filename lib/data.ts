import type { Difficulty, EventMode, EventType } from '@/lib/constants'
import { cleanSearch } from '@/lib/format'
import { createClient } from '@/lib/supabase/server'

export type Sector = {
  slug: string
  name: string
  description: string
  icon: string
  position: number
}

export type SectorWithCount = Sector & { count: number }

export type SectorWithEventCount = Sector & { eventCount: number }

export type ProblemStatement = {
  code: string
  sector_slug: string
  title: string
  description: string
  objectives: string | null
  expected_solution: string | null
  key_features: string[]
  required_skills: string[]
  suggested_technologies: string[]
  difficulty: Difficulty
  expected_outcome: string | null
  deliverables: string[]
  submission_guidelines: string | null
}

export type EventRecord = {
  id: string
  organizer_id: string
  slug: string
  title: string
  organizer_name: string
  sector_slug: string | null
  event_type: EventType
  mode: EventMode
  difficulty: Difficulty
  banner_url: string | null
  description: string
  eligibility: string | null
  team_size_max: number
  prize_pool: string | null
  registration_deadline: string
  event_date: string
  status: 'pending' | 'published' | 'rejected'
}

export type EventListItem = Pick<
  EventRecord,
  | 'id'
  | 'slug'
  | 'title'
  | 'organizer_name'
  | 'sector_slug'
  | 'event_type'
  | 'mode'
  | 'difficulty'
  | 'description'
  | 'prize_pool'
  | 'registration_deadline'
  | 'event_date'
>

export type Profile = {
  id: string
  role: 'student' | 'organizer' | 'super_admin'
  organizer_status: 'pending' | 'approved' | 'rejected' | null
  full_name: string
  mobile: string | null
  college: string | null
  course: string | null
  year: string | null
  team_name: string | null
  organization: string | null
  description: string | null
}

export async function getSectors(): Promise<Sector[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('sectors')
    .select('slug, name, description, icon, position')
    .order('position')

  if (error) throw new Error('Could not load sectors.')
  return (data ?? []) as Sector[]
}

export async function getSectorsWithCounts(): Promise<SectorWithCount[]> {
  const supabase = await createClient()
  const [sectors, statements] = await Promise.all([
    getSectors(),
    supabase.from('problem_statements').select('sector_slug').eq('is_published', true),
  ])

  if (statements.error) throw new Error('Could not load problem statements.')

  const counts = new Map<string, number>()
  for (const row of statements.data ?? []) {
    counts.set(row.sector_slug, (counts.get(row.sector_slug) ?? 0) + 1)
  }

  return sectors.map((sector) => ({ ...sector, count: counts.get(sector.slug) ?? 0 }))
}

export async function getSectorsWithEventCounts(): Promise<SectorWithEventCount[]> {
  const supabase = await createClient()
  const [sectors, events] = await Promise.all([
    getSectors(),
    supabase.from('events').select('sector_slug').eq('status', 'published'),
  ])

  if (events.error) throw new Error('Could not load events.')

  const counts = new Map<string, number>()
  for (const row of events.data ?? []) {
    if (row.sector_slug) counts.set(row.sector_slug, (counts.get(row.sector_slug) ?? 0) + 1)
  }

  return sectors.map((sector) => ({ ...sector, eventCount: counts.get(sector.slug) ?? 0 }))
}

export async function getProblemStatements(filters: {
  sector?: string
  difficulty?: string
  query?: string
  code?: string
  technology?: string
}): Promise<ProblemStatement[]> {
  const supabase = await createClient()
  let request = supabase
    .from('problem_statements')
    .select(
      'code, sector_slug, title, description, objectives, expected_solution, key_features, required_skills, suggested_technologies, difficulty, expected_outcome, deliverables, submission_guidelines',
    )
    .eq('is_published', true)
    .order('code')

  if (filters.sector) request = request.eq('sector_slug', filters.sector)
  if (filters.difficulty) request = request.eq('difficulty', filters.difficulty)

  const { data, error } = await request
  if (error) throw new Error('Could not load problem statements.')

  const needle = cleanSearch(filters.query).toLowerCase()
  const problemId = cleanSearch(filters.code).toLowerCase()
  const technology = cleanSearch(filters.technology).toLowerCase()
  const rows = (data ?? []) as ProblemStatement[]

  return rows.filter(
    (row) =>
      (!problemId || row.code.toLowerCase().includes(problemId)) &&
      (!technology || row.suggested_technologies.some((item) => item.toLowerCase() === technology)) &&
      (!needle ||
        [row.code, row.title, row.description, ...row.suggested_technologies, ...row.required_skills].some((text) =>
          text.toLowerCase().includes(needle),
        )),
  )
}

export async function getProblemStatement(code: string): Promise<ProblemStatement | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('problem_statements')
    .select(
      'code, sector_slug, title, description, objectives, expected_solution, key_features, required_skills, suggested_technologies, difficulty, expected_outcome, deliverables, submission_guidelines',
    )
    .eq('code', code)
    .eq('is_published', true)
    .maybeSingle()

  if (error) throw new Error('Could not load this problem statement.')
  return (data as ProblemStatement | null) ?? null
}

export async function getPublishedEvents(filters: {
  query?: string
  type?: string
  mode?: string
  sector?: string
}): Promise<EventListItem[]> {
  const supabase = await createClient()
  let request = supabase
    .from('events')
    .select(
      'id, slug, title, organizer_name, sector_slug, event_type, mode, difficulty, description, prize_pool, registration_deadline, event_date',
    )
    .eq('status', 'published')
    .order('event_date', { ascending: true })

  if (filters.type) request = request.eq('event_type', filters.type)
  if (filters.mode) request = request.eq('mode', filters.mode)
  if (filters.sector) request = request.eq('sector_slug', filters.sector)

  const needle = cleanSearch(filters.query)
  if (needle) request = request.or(`title.ilike.%${needle}%,organizer_name.ilike.%${needle}%`)

  const { data, error } = await request
  if (error) throw new Error('Could not load events.')
  return (data ?? []) as EventListItem[]
}

export async function getEventBySlug(slug: string): Promise<EventRecord | null> {
  const supabase = await createClient()
  const { data, error } = await supabase.from('events').select('*').eq('slug', slug).maybeSingle()
  if (error) throw new Error('Could not load this event.')
  return (data as EventRecord | null) ?? null
}

export async function getCurrentUserProfile() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle()
  return { user, profile: (profile as Profile | null) ?? null }
}

export async function getUserRegistrations(userId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('registrations')
    .select('id, team_name, problem_statement_code, created_at, events(slug, title, event_date)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw new Error('Could not load your registrations.')
  return (data ?? []) as unknown as {
    id: string
    team_name: string | null
    problem_statement_code: string | null
    created_at: string
    events: { slug: string; title: string; event_date: string } | null
  }[]
}

export async function getOrganizerEvents(organizerId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('events')
    .select('id, slug, title, status, event_date, registration_deadline')
    .eq('organizer_id', organizerId)
    .order('created_at', { ascending: false })

  if (error) throw new Error('Could not load your events.')
  return (data ?? []) as {
    id: string
    slug: string
    title: string
    status: 'pending' | 'published' | 'rejected'
    event_date: string
    registration_deadline: string
  }[]
}

export async function getMyRegistrationForEvent(eventId: string, userId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('registrations')
    .select('id, team_name, problem_statement_code')
    .eq('event_id', eventId)
    .eq('user_id', userId)
    .maybeSingle()

  if (error) throw new Error('Could not load your registration.')
  return data as { id: string; team_name: string | null; problem_statement_code: string | null } | null
}

export async function getAdminQueues() {
  const supabase = await createClient()
  const [organizers, events] = await Promise.all([
    supabase
      .from('profiles')
      .select('id, full_name, organization, description, college, mobile')
      .eq('role', 'organizer')
      .eq('organizer_status', 'pending')
      .order('created_at', { ascending: true }),
    supabase
      .from('events')
      .select('id, slug, title, organizer_name, event_type, event_date')
      .eq('status', 'pending')
      .order('created_at', { ascending: true }),
  ])

  if (organizers.error || events.error) throw new Error('Could not load the review queue.')

  return {
    organizers: (organizers.data ?? []) as {
      id: string
      full_name: string
      organization: string | null
      description: string | null
      college: string | null
      mobile: string | null
    }[],
    events: (events.data ?? []) as {
      id: string
      slug: string
      title: string
      organizer_name: string
      event_type: EventType
      event_date: string
    }[],
  }
}
