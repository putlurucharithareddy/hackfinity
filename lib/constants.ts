export const EVENT_TYPES = [
  'Hackathon',
  'Competition',
  'Challenge',
  'Workshop',
  'Quiz',
  'Opportunity',
  'Technical Event',
] as const

export const EVENT_MODES = ['Online', 'Offline', 'Hybrid'] as const

export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'] as const

export const TEAM_SIZE_LIMIT = 10

export type EventType = (typeof EVENT_TYPES)[number]
export type EventMode = (typeof EVENT_MODES)[number]
export type Difficulty = (typeof DIFFICULTIES)[number]

export type NavLink = { href: string; label: string }

export const PRIMARY_NAV_LINKS: NavLink[] = [
  { href: '/events', label: 'Events' },
  { href: '/events?type=Hackathon', label: 'Hackathons' },
  { href: '/events?type=Competition', label: 'Competitions' },
  { href: '/events?type=Workshop', label: 'Workshops' },
  { href: '/problem-statements', label: 'Problem statements' },
  { href: '/aptitude-test', label: 'Aptitude Test' },
]
