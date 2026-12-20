'use client'

import { useMemo, useState } from 'react'

const faqGroups = [
  {
    title: 'General & Account',
    items: [
      { question: 'How do I create an account?', answer: 'Choose Sign up, provide your email and the requested profile details, then follow the confirmation steps shown on screen. Students can register with a student account; organizers apply through the organizer sign-up path.' },
      { question: 'How do I log in or reset my password?', answer: 'Use the Log in page with the email address and password associated with your account. If you have forgotten your password, use the reset option on the sign-in page and follow the instructions sent to your email.' },
      { question: 'Can I use my mobile number instead of email to sign in?', answer: 'Your email is used for account sign-in. A mobile number may be collected as part of your profile or event registration, but it does not replace your sign-in email.' },
      { question: 'What should I do if I cannot access my account?', answer: 'Try the password reset flow first. If you still cannot sign in, contact support with the email address on your account. Never send us your password.' },
    ],
  },
  {
    title: 'Events & Problem Statements',
    items: [
      { question: 'What are the 17 sectors and 51 problem statements?', answer: 'HACKFINITY organizes problem statements across 17 technology and impact sectors, with a curated set of 51 statements to help participants find a challenge that fits their interests.' },
      { question: 'How do I register for an event or problem statement?', answer: 'Open a published event or problem statement and follow its registration flow. Review its eligibility, dates, team-size limit, and any event-specific requirements before submitting.' },
      { question: 'Can I register as a team?', answer: 'Where team registration is enabled, enter the team name, team lead, and requested member details in the registration form. The event page shows the permitted team size.' },
      { question: 'How can I correct team details after registering?', answer: 'If the dashboard does not offer an edit option for your registration, contact support with the event name and the email used to register. Avoid submitting a duplicate registration.' },
    ],
  },
  {
    title: 'Aptitude Test & Coding Challenges',
    items: [
      { question: 'Which aptitude tests are available?', answer: 'Practice the four individual sections—Quantitative, Logical, Verbal, and Technical—or choose the full test, which contains 100 questions.' },
      { question: 'Are tests timed, and how is scoring handled?', answer: 'Test instructions show the time limit before you begin. Your score is calculated from the answers submitted for that attempt; review the on-screen instructions for the specific test before starting.' },
      { question: 'Can I pause or retake an aptitude test?', answer: 'Availability depends on the test and your account. The test screen explains the timer and submission rules; assume the timer continues while an attempt is open unless the page explicitly says otherwise.' },
      { question: 'How do coding challenge submissions work?', answer: 'Follow the challenge instructions for the supported language, input/output format, and submission deadline. Your code is evaluated against the challenge criteria; do not include secrets or unrelated personal information in a submission.' },
    ],
  },
  {
    title: 'Organizers & Super Admin',
    items: [
      { question: 'How do I become an organizer?', answer: 'Create an organizer account and submit the requested organization details. Organizer access is subject to review and approval by HACKFINITY administrators.' },
      { question: 'Why can’t I publish an event yet?', answer: 'Organizer accounts must be approved before event publishing is available. Submitted events may also need Super Admin review before they appear publicly.' },
      { question: 'How long does organizer approval take?', answer: 'Review timing can vary. If your application has been pending for a while, contact support with the organization name and account email.' },
      { question: 'What does the Super Admin do?', answer: 'Super Admins review organizer applications and event submissions, and help maintain the safety and quality of the platform.' },
    ],
  },
]

export function FaqSearch() {
  const [query, setQuery] = useState('')
  const filteredGroups = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return faqGroups
    return faqGroups
      .map((group) => ({
        ...group,
        items: group.items.filter(({ question, answer }) => `${question} ${answer} ${group.title}`.toLowerCase().includes(needle)),
      }))
      .filter((group) => group.items.length > 0)
  }, [query])

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <label htmlFor="faq-search" className="text-sm font-medium">Search the help center</label>
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try “team registration” or “password”"
          className="h-12 w-full rounded-xl border border-input bg-card px-4 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
        />
      </div>
      {filteredGroups.length ? (
        filteredGroups.map((group) => (
          <section key={group.title} aria-labelledby={`faq-${group.title.replaceAll(' ', '-').toLowerCase()}`} className="flex flex-col gap-3">
            <h2 id={`faq-${group.title.replaceAll(' ', '-').toLowerCase()}`} className="font-display text-xl font-semibold">{group.title}</h2>
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              {group.items.map(({ question, answer }) => (
                <details key={question} className="group border-b border-border px-5 last:border-b-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-medium marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    <span>{question}</span>
                    <span aria-hidden="true" className="text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-3xl pb-5 pr-6 text-sm leading-relaxed text-muted-foreground">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))
      ) : (
        <p role="status" className="rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
          No matching questions. Try another search, or contact our support team.
        </p>
      )}
    </div>
  )
}
