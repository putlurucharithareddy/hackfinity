import type { Difficulty, EventMode, EventType } from '@/lib/constants'
import { cleanSearch } from '@/lib/format'
import { hasSupabaseEnv } from '@/lib/supabase/env'
import { createClient } from '@/lib/supabase/server'

export type Sector = {
  slug: string
  name: string
  description: string
  icon: string
  position: number
}

export type SectorWithCount = Sector & { count: number }

export type SectorWithEventCount = Sector & { eventCount: number; statementCount: number }

export type ProblemStatement = {
  code: string
  sector_slug: string
  title: string
  description: string
  objectives: string | null
  expected_solution: string | null
  technical_requirements: string | null
  evaluation_criteria: string | null
  key_features: string[]
  required_skills: string[]
  suggested_technologies: string[]
  difficulty: Difficulty
  expected_outcome: string | null
  deliverables: string[]
  submission_guidelines: string | null
}

export type ManagedProblemStatement = ProblemStatement & { is_published: boolean }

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
  | 'team_size_max'
>

function normalizeSectorLabel(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, '')
    .replace(/[^a-z0-9]/g, '')
}

const SECTOR_ALIASES: Record<string, string> = {
  ai: 'ai',
  artificialintelligence: 'ai',
  ml: 'ml',
  machinelearning: 'ml',
  genai: 'gen-ai',
  generativeai: 'gen-ai',
  agenticai: 'agentic-ai',
  cyber: 'cybersecurity',
  cybersecurity: 'cybersecurity',
  computervision: 'computer-vision',
  nlp: 'nlp',
  naturallanguageprocessing: 'nlp',
  iot: 'iot',
  internetofthings: 'iot',
  robotics: 'robotics',
  roboticsandautomation: 'robotics',
  fintech: 'fintech',
  healthtech: 'healthtech',
  agritech: 'agritech',
  edtech: 'edtech',
  smartcity: 'smart-city',
  bigdata: 'big-data',
  bigdataanddatascience: 'big-data',
  cloudcomputing: 'cloud-devops',
  cloudcomputinganddevops: 'cloud-devops',
  devops: 'cloud-devops',
  disastermanagement: 'disaster-management',
}

export function resolveSectorSlug(value: string | null | undefined, sectors: Sector[]) {
  const normalized = normalizeSectorLabel(value ?? '')
  const alias = SECTOR_ALIASES[normalized]
  if (alias && sectors.some((sector) => sector.slug === alias)) return alias

  const match = sectors.find((sector) => {
    const aliases = [sector.slug, sector.name, sector.name.replace(/\([^)]*\)/g, '')]
    return aliases.some((candidate) => normalizeSectorLabel(candidate) === normalized)
  })
  return match?.slug
}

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
  avatar_url: string | null
  email_notifications: boolean
  event_notifications: boolean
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
    const sectorSlug = resolveSectorSlug(row.sector_slug, sectors)
    if (sectorSlug) counts.set(sectorSlug, (counts.get(sectorSlug) ?? 0) + 1)
  }

  return sectors.map((sector) => ({ ...sector, count: counts.get(sector.slug) ?? 0 }))
}

export async function getSectorsWithEventCounts(): Promise<SectorWithEventCount[]> {
  const supabase = await createClient()
  const [sectors, events, statements] = await Promise.all([
    getSectors(),
    supabase.from('events').select('sector_slug').eq('status', 'published'),
    supabase.from('problem_statements').select('sector_slug').eq('is_published', true),
  ])

  if (events.error) throw new Error('Could not load events.')
  if (statements.error) throw new Error('Could not load problem statements.')

  const eventCounts = new Map<string, number>()
  for (const row of events.data ?? []) {
    const sectorSlug = row.sector_slug ? resolveSectorSlug(row.sector_slug, sectors) : undefined
    if (sectorSlug) eventCounts.set(sectorSlug, (eventCounts.get(sectorSlug) ?? 0) + 1)
  }

  const statementCounts = new Map<string, number>()
  for (const row of statements.data ?? []) {
    const sectorSlug = resolveSectorSlug(row.sector_slug, sectors)
    if (sectorSlug) statementCounts.set(sectorSlug, (statementCounts.get(sectorSlug) ?? 0) + 1)
  }

  return sectors.map((sector) => ({
    ...sector,
    eventCount: eventCounts.get(sector.slug) ?? 0,
    statementCount: statementCounts.get(sector.slug) ?? 0,
  }))
}

export async function getManageableProblemStatements(): Promise<ManagedProblemStatement[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('problem_statements')
    .select(
      'code, sector_slug, title, description, objectives, expected_solution, technical_requirements, evaluation_criteria, key_features, required_skills, suggested_technologies, difficulty, expected_outcome, deliverables, submission_guidelines, is_published',
    )
    .order('code')

  if (error) throw new Error('Could not load problem statements.')
  return (data ?? []) as ManagedProblemStatement[]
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
      'code, sector_slug, title, description, objectives, expected_solution, technical_requirements, evaluation_criteria, key_features, required_skills, suggested_technologies, difficulty, expected_outcome, deliverables, submission_guidelines',
    )
    .eq('is_published', true)
    .order('code')

  if (filters.difficulty) request = request.eq('difficulty', filters.difficulty)

  const [sectors, { data, error }] = await Promise.all([
    filters.sector ? getSectors() : Promise.resolve([] as Sector[]),
    request,
  ])
  if (error) throw new Error('Could not load problem statements.')

  const needle = cleanSearch(filters.query).toLowerCase()
  const problemId = cleanSearch(filters.code).toLowerCase()
  const technology = cleanSearch(filters.technology).toLowerCase()
  const sectorSlug = filters.sector ? resolveSectorSlug(filters.sector, sectors) : undefined
  const rows = (data ?? []) as ProblemStatement[]

  return rows.filter(
    (row) =>
      (!filters.sector || (sectorSlug !== undefined && resolveSectorSlug(row.sector_slug, sectors) === sectorSlug)) &&
      (!problemId || row.code.toLowerCase().includes(problemId)) &&
      (!technology || row.suggested_technologies.some((item) => item.toLowerCase() === technology)) &&
      (!needle ||
        [
          row.code,
          row.title,
          row.description,
          row.objectives ?? '',
          row.expected_solution ?? '',
          row.technical_requirements ?? '',
          row.evaluation_criteria ?? '',
          row.expected_outcome ?? '',
          row.submission_guidelines ?? '',
          ...row.key_features,
          ...row.required_skills,
          ...row.suggested_technologies,
          ...row.deliverables,
        ].some((text) => text.toLowerCase().includes(needle))),
  )
}

export async function getProblemStatement(code: string): Promise<ProblemStatement | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('problem_statements')
    .select(
      'code, sector_slug, title, description, objectives, expected_solution, technical_requirements, evaluation_criteria, key_features, required_skills, suggested_technologies, difficulty, expected_outcome, deliverables, submission_guidelines',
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
  difficulty?: string
}): Promise<EventListItem[]> {
  const supabase = await createClient()
  let request = supabase
    .from('events')
    .select(
      'id, slug, title, organizer_name, sector_slug, event_type, mode, difficulty, description, prize_pool, registration_deadline, event_date, team_size_max',
    )
    .eq('status', 'published')
    .order('event_date', { ascending: true })

  if (filters.type) request = request.eq('event_type', filters.type)
  if (filters.mode) request = request.eq('mode', filters.mode)
  if (filters.difficulty) request = request.eq('difficulty', filters.difficulty)

  const needle = cleanSearch(filters.query)
  if (needle) request = request.or(`title.ilike.%${needle}%,organizer_name.ilike.%${needle}%`)

  const [sectors, { data, error }] = await Promise.all([
    filters.sector ? getSectors() : Promise.resolve([] as Sector[]),
    request,
  ])
  if (error) throw new Error('Could not load events.')

  const sectorSlug = filters.sector ? resolveSectorSlug(filters.sector, sectors) : undefined
  const rows = (data ?? []) as EventListItem[]
  return filters.sector
    ? rows.filter((event) => sectorSlug !== undefined && resolveSectorSlug(event.sector_slug, sectors) === sectorSlug)
    : rows
}

export async function getEventBySlug(slug: string): Promise<EventRecord | null> {
  const supabase = await createClient()
  const { data, error } = await supabase.from('events').select('*').eq('slug', slug).maybeSingle()
  if (error) throw new Error('Could not load this event.')
  return (data as EventRecord | null) ?? null
}

export async function getCurrentUserProfile() {
  if (!hasSupabaseEnv()) return null

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle()
  return { user, profile: (profile as Profile | null) ?? null }
}

export type RegistrationTeamMember = { fullName: string; email: string; mobile: string }

export type StudentEventRegistration = {
  id: string
  full_name: string | null
  mobile: string | null
  email: string | null
  team_name: string | null
  team_leader_name: string | null
  team_members: RegistrationTeamMember[]
  registration_status: string
  problem_statement_code: string | null
  created_at: string
  events: { slug: string; title: string; event_date: string } | null
}

export async function getUserRegistrations(userId: string): Promise<StudentEventRegistration[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('registrations')
    .select('id, full_name, mobile, email, team_name, team_leader_name, team_members, registration_status, problem_statement_code, created_at, events(slug, title, event_date)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw new Error('Could not load your registrations.')
  return (data ?? []) as unknown as StudentEventRegistration[]
}

export type StudentProblemRegistration = Omit<StudentEventRegistration, 'events'> & {
  event_id: string | null
  problem_statement: { code: string; title: string; sector_slug: string } | null
  sector_name: string | null
}

export async function getUserProblemRegistrations(userId: string): Promise<StudentProblemRegistration[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('problem_registrations')
    .select('id, event_id, full_name, mobile, email, team_name, team_leader_name, team_members, registration_status, problem_statement_code, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw new Error('Could not load your problem statement registrations.')
  const rows = (data ?? []) as unknown as Omit<StudentProblemRegistration, 'problem_statement' | 'sector_name'>[]
  const codes = [...new Set(rows.map((row) => row.problem_statement_code).filter((code): code is string => Boolean(code)))]
  if (codes.length === 0) return rows.map((row) => ({ ...row, problem_statement: null, sector_name: null }))

  const [{ data: statements, error: statementError }, sectors] = await Promise.all([
    supabase.from('problem_statements').select('code, title, sector_slug').in('code', codes),
    getSectors(),
  ])
  if (statementError) throw new Error('Could not load problem statement details.')

  const statementByCode = new Map((statements ?? []).map((statement) => [statement.code, statement]))
  const sectorBySlug = new Map(sectors.map((sector) => [sector.slug, sector.name]))
  return rows.map((row) => {
    const statement = row.problem_statement_code ? statementByCode.get(row.problem_statement_code) ?? null : null
    return {
      ...row,
      problem_statement: statement,
      sector_name: statement ? sectorBySlug.get(statement.sector_slug) ?? statement.sector_slug : null,
    }
  })
}

export type AptitudeAttemptSummary = {
  id: string
  category: 'quantitative' | 'logical' | 'verbal' | 'technical' | 'combined'
  test_type: 'quantitative' | 'logical' | 'verbal' | 'technical' | 'full'
  difficulty: 'any' | 'easy' | 'medium' | 'hard'
  question_count: number
  total_questions: number
  score: number | null
  accuracy: number | null
  percentage: number | null
  time_used: number | null
  duration_seconds: number | null
  status: 'in_progress' | 'submitted'
  submitted_at: string | null
  created_at: string
}

export async function getUserAptitudeAttempts(userId: string): Promise<AptitudeAttemptSummary[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('aptitude_attempts')
    .select('id, category, test_type, difficulty, question_count, total_questions, score, accuracy, percentage, time_used, duration_seconds, status, submitted_at, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw new Error('Could not load your aptitude test scores.')
  return (data ?? []) as AptitudeAttemptSummary[]
}

export type AptitudeSectionSummary = {
  attempt_id: string
  category: 'quantitative' | 'logical' | 'verbal' | 'technical'
  section_score: number
  section_total: number
}

export async function getUserAptitudeSectionSummaries(): Promise<AptitudeSectionSummary[]> {
  const supabase = await createClient()
  const { data, error } = await supabase.rpc('get_my_aptitude_section_summaries')

  if (error) throw new Error('Could not load your aptitude section scores.')
  return (data ?? []) as AptitudeSectionSummary[]
}

export async function getUserAptitudeAttemptCount(userId: string): Promise<number> {
  const supabase = await createClient()
  const { count, error } = await supabase
    .from('aptitude_attempts')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('status', 'submitted')

  if (error) throw new Error('Could not load your aptitude test score count.')
  return count ?? 0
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
