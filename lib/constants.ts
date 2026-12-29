export const EVENT_TYPES = [
  'Hackathon',
  'Competition',
  'Challenge',
  'Workshop',
  'Quiz',
  'Opportunity',
  'Technical Event',
] as const

export const HOME_QUICK_FILTERS = [
  { label: 'Hackathon', href: '/events?type=Hackathon' },
  { label: 'Competition', href: '/events?type=Competition' },
  { label: 'Workshop', href: '/events?type=Workshop' },
  { label: 'Online', href: '/events?mode=Online' },
] as const

export const EVENT_MODES = ['Online', 'Offline', 'Hybrid'] as const

export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'] as const

export const TEAM_SIZE_LIMIT = 10

export type EventType = (typeof EVENT_TYPES)[number]
export type EventMode = (typeof EVENT_MODES)[number]
export type Difficulty = (typeof DIFFICULTIES)[number]

export type NavLink = { href: string; label: string }

export const PRIMARY_NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/events', label: 'Events' },
  { href: '/hackathons', label: 'Hackathons' },
  { href: '/aptitude-test', label: 'Aptitude Test' },
  { href: '/coding-challenges', label: 'Code Practice' },
]
