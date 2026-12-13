export type TeamMemberInput = {
  fullName: string
  email: string
  mobile: string
}

export type StudentRegistrationInput = {
  fullName: string
  mobile: string
  email: string
  teamName: string
  teamLeaderName: string
  teamMembers: TeamMemberInput[]
}

export type RegistrationFieldErrors = Record<string, string>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MOBILE_PATTERN = /^(?:\+91)?[6-9]\d{9}$/
const MAX_TEAM_MEMBERS = 11

function readText(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function normalizeMobile(value: string) {
  return value.replace(/[\s-]/g, '')
}

export function readStudentRegistration(formData: FormData): {
  data: StudentRegistrationInput | null
  errors: RegistrationFieldErrors
} {
  const fullName = readText(formData, 'fullName')
  const mobile = normalizeMobile(readText(formData, 'mobile'))
  const email = readText(formData, 'email').toLowerCase()
  const teamName = readText(formData, 'teamName')
  const teamLeaderName = readText(formData, 'teamLeaderName')
  const memberNames = formData.getAll('memberFullName[]')
  const memberEmails = formData.getAll('memberEmail[]')
  const memberMobiles = formData.getAll('memberMobile[]')
  const errors: RegistrationFieldErrors = {}

  if (!fullName) errors.fullName = 'Enter your full name.'
  else if (fullName.length > 120) errors.fullName = 'Name must be 120 characters or fewer.'
  if (!mobile || !MOBILE_PATTERN.test(mobile)) errors.mobile = 'Enter 10 digits or +91 followed by a valid 10-digit mobile number.'
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email address.'
  if (!teamName) errors.teamName = 'Enter a team name.'
  else if (teamName.length > 80) errors.teamName = 'Team name must be 80 characters or fewer.'
  if (!teamLeaderName) errors.teamLeaderName = 'Enter the team leader name.'
  else if (teamLeaderName.length > 120) errors.teamLeaderName = 'Team leader name must be 120 characters or fewer.'

  if (memberNames.length !== memberEmails.length || memberNames.length !== memberMobiles.length) {
    errors.teamMembers = 'Team member details could not be read. Please review the member fields.'
  }
  if (memberNames.length > MAX_TEAM_MEMBERS) {
    errors.teamMembers = `A team can have up to ${MAX_TEAM_MEMBERS} additional members.`
  }

  const teamMembers = memberNames.map((name, index) => {
    const fullNameValue = typeof name === 'string' ? name.trim() : ''
    const emailValue = typeof memberEmails[index] === 'string' ? String(memberEmails[index]).trim().toLowerCase() : ''
    const mobileValue = normalizeMobile(typeof memberMobiles[index] === 'string' ? String(memberMobiles[index]).trim() : '')

    if (!fullNameValue || fullNameValue.length > 120) errors.memberFullName = 'Enter each member name (up to 120 characters).'
    if (!emailValue || emailValue.length > 254 || !EMAIL_PATTERN.test(emailValue)) errors.memberEmail = 'Enter a valid email for every team member.'
    if (!mobileValue || !MOBILE_PATTERN.test(mobileValue)) errors.memberMobile = 'Enter 10 digits or +91 followed by a valid 10-digit mobile number for every member.'

    return { fullName: fullNameValue, email: emailValue, mobile: mobileValue }
  })

  if (Object.keys(errors).length > 0) return { data: null, errors }
  return {
    data: { fullName, mobile, email, teamName, teamLeaderName, teamMembers },
    errors,
  }
}
