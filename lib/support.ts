export const SUPPORT_EMAIL = 'infinitycoders1@gmail.com'
export const SUPPORT_RESPONSE_TIME = '2 business days'

export type SupportDraftInput = {
  name: string
  email: string
  category: string
  subject: string
  message: string
}

export function buildSupportDraft({ name, email, category, subject, message }: SupportDraftInput) {
  const emailSubject = `[HACKFINITY] ${subject}`
  const body = [`From: ${name}`, `Reply to: ${email}`, `Category: ${category}`, '', message].join('\n')

  return {
    href: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(body)}`,
    copyText: [`To: ${SUPPORT_EMAIL}`, `Subject: ${emailSubject}`, '', body].join('\n'),
  }
}
