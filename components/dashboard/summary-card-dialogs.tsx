'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import type { AptitudeAttemptSummary, AptitudeSectionSummary, StudentEventRegistration, StudentProblemRegistration } from '@/lib/data'
import { formatDateTime } from '@/lib/format'

type StatusUpdate = { id: string; title: string; team: string; status: string; date: string; href: string }
type SummaryCard = 'events' | 'problems' | 'aptitude' | 'notifications'

const cardContent: Record<SummaryCard, { title: string; description: string }> = {
  events: { title: 'Event registrations', description: 'Teams and events you joined' },
  problems: { title: 'Problem statements', description: 'Statements registered to your account' },
  aptitude: { title: 'Aptitude test scores', description: 'Your completed and in-progress attempts' },
  notifications: { title: 'Notifications', description: 'Account or registration status updates' },
}

const statusClass = 'inline-flex w-fit rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary'

export function SummaryCardDialogs({
  registrations,
  problemRegistrations,
  aptitudeAttempts,
  aptitudeSectionSummaries,
  notifications,
}: {
  registrations: StudentEventRegistration[]
  problemRegistrations: StudentProblemRegistration[]
  aptitudeAttempts: AptitudeAttemptSummary[]
  aptitudeSectionSummaries: AptitudeSectionSummary[]
  notifications: StatusUpdate[]
}) {
  const [active, setActive] = useState<SummaryCard | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!active) return
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      triggerRef.current?.focus()
    }
  }, [active])

  const trapDialogFocus = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab' || !dialogRef.current) return
    const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
    if (focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const cardItems: { id: SummaryCard; count: number; detail: string }[] = [
    { id: 'events', count: registrations.length, detail: cardContent.events.description },
    { id: 'problems', count: problemRegistrations.length, detail: cardContent.problems.description },
    { id: 'aptitude', count: aptitudeAttempts.filter((attempt) => attempt.status === 'submitted').length, detail: aptitudeAttempts.length ? `${aptitudeAttempts.length} saved attempts` : 'No completed tests yet' },
    { id: 'notifications', count: notifications.length, detail: notifications.length ? 'Registration status updates to review' : 'No new status updates' },
  ]

  return (
    <>
      <section aria-label="Account overview" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cardItems.map(({ id, count, detail }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            aria-haspopup="dialog"
            aria-label={`${cardContent[id].title}: ${count}. ${detail}. Open details`}
            className="group flex min-h-36 flex-col gap-2 rounded-2xl border border-border bg-card p-5 text-left transition duration-200 hover:border-primary/60 hover:shadow-[0_0_24px_color-mix(in_srgb,var(--primary)_22%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span className="text-sm text-muted-foreground group-hover:text-foreground">{cardContent[id].title}</span>
            <span className="font-display text-3xl font-bold">{count}</span>
            <span className="text-xs text-muted-foreground">{detail}</span>
          </button>
        ))}
      </section>

      {active && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-background/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActive(null)
          }}
        >
          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="summary-dialog-title"
            onKeyDown={trapDialogFocus}
            className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-border bg-card shadow-2xl sm:rounded-2xl"
          >
            <header className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
              <div className="flex flex-col gap-1">
                <h2 id="summary-dialog-title" className="font-display text-xl font-semibold">{cardContent[active].title}</h2>
                <p className="text-sm text-muted-foreground">Your account activity, loaded from your registrations and test history.</p>
              </div>
              <button ref={closeRef} type="button" onClick={() => setActive(null)} aria-label="Close dialog" className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-2xl leading-none text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                ×
              </button>
            </header>

            <div className="min-h-0 overflow-y-auto p-5 sm:p-6">
              {active === 'events' && (registrations.length ? (
                <ul className="flex flex-col gap-3">
                  {registrations.map((registration) => (
                    <li key={registration.id} className="flex flex-col gap-3 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex min-w-0 flex-col gap-1">
                        {registration.events ? <Link href={`/events/${registration.events.slug}`} onClick={() => setActive(null)} className="font-display font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline">{registration.events.title}</Link> : <p className="font-display font-semibold">Event registration</p>}
                        <p className="text-sm text-muted-foreground">{registration.events ? formatDateTime(registration.events.event_date) : formatDateTime(registration.created_at)}</p>
                        <p className="text-sm">Team: <span className="text-muted-foreground">{registration.team_name || 'No team name provided'}</span></p>
                      </div>
                      <span className={statusClass}>{registration.registration_status}</span>
                    </li>
                  ))}
                </ul>
              ) : <EmptyDialog title="No event registrations yet" description="Find an event and register with your team to see it here." actionHref="/events" actionLabel="Browse events" onNavigate={() => setActive(null)} />)}

              {active === 'problems' && (problemRegistrations.length ? (
                <ul className="flex flex-col gap-4">
                  {problemRegistrations.map((registration) => (
                    <li key={registration.id} className="flex flex-col gap-4 rounded-xl border border-border bg-background p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex flex-col gap-1">
                          <p className="font-mono text-sm text-primary">{registration.problem_statement_code || 'Problem ID unavailable'}</p>
                          {registration.problem_statement ? <h3 className="font-display font-semibold">{registration.problem_statement.title}</h3> : <h3 className="font-display font-semibold">Problem statement details unavailable</h3>}
                          <p className="text-sm text-muted-foreground">Sector: {registration.sector_name || 'Not available'}</p>
                        </div>
                        <span className={statusClass}>{registration.registration_status}</span>
                      </div>
                      <dl className="grid gap-x-5 gap-y-3 text-sm sm:grid-cols-2">
                        <Detail label="Team Name" value={registration.team_name} />
                        <Detail label="Team Leader" value={registration.team_leader_name} />
                        <Detail label="Full Name" value={registration.full_name} />
                        <Detail label="Mobile" value={registration.mobile} />
                        <Detail label="Email" value={registration.email} />
                        <div className="flex flex-col gap-1 sm:col-span-2"><dt className="text-muted-foreground">Team Members</dt><dd>{registration.team_members.length ? registration.team_members.map((member) => `${member.fullName} (${member.email}, ${member.mobile})`).join(' · ') : 'No additional members listed'}</dd></div>
                      </dl>
                      {registration.problem_statement && <Link href={`/problem-statements/${registration.problem_statement.code}`} onClick={() => setActive(null)} className="w-fit text-sm font-medium text-primary underline-offset-4 hover:underline">View Details <span aria-hidden="true">→</span></Link>}
                    </li>
                  ))}
                </ul>
              ) : <EmptyDialog title="No problem statements registered" description="Your registered problem statements will appear here." actionHref="/problem-statements" actionLabel="Browse problem statements" onNavigate={() => setActive(null)} />)}

              {active === 'aptitude' && (aptitudeAttempts.length ? (
                <ul className="flex flex-col gap-3">
                  {aptitudeAttempts.map((attempt) => (
                    <li key={attempt.id} className="flex flex-col gap-3 rounded-xl border border-border bg-background p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex flex-col gap-1"><h3 className="font-display font-semibold">{{ quantitative: 'Quantitative aptitude', logical: 'Logical reasoning', verbal: 'Verbal ability', technical: 'Technical / CS fundamentals', full: 'Full aptitude assessment' }[attempt.test_type]}</h3><p className="text-sm text-muted-foreground">{formatDateTime(attempt.submitted_at ?? attempt.created_at)}</p></div>
                        <span className={statusClass}>{attempt.status === 'submitted' ? 'Completed' : 'In progress'}</span>
                      </div>
                      {attempt.status === 'submitted' ? <p className="font-mono text-sm"><strong className="text-xl text-primary">{attempt.score ?? 0}/{attempt.total_questions}</strong><span className="ml-2 text-muted-foreground">· {Number(attempt.accuracy ?? 0).toFixed(0)}%</span></p> : <p className="text-sm text-muted-foreground">This attempt is in progress.</p>}
                      {attempt.test_type === 'full' ? (() => {
                        const sections = aptitudeSectionSummaries.filter((summary) => summary.attempt_id === attempt.id)
                        return sections.length > 0 ? (
                          <dl aria-label="Section scores" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {sections.map((section) => (
                              <div key={`${attempt.id}-${section.category}`} className="flex flex-col gap-1 rounded-lg border border-border px-3 py-2">
                                <dt className="text-xs capitalize text-muted-foreground">{section.category}</dt>
                                <dd className="font-mono text-sm font-semibold">{section.section_score}<span className="text-muted-foreground">/{section.section_total}</span></dd>
                              </div>
                            ))}
                          </dl>
                        ) : <p className="text-sm text-muted-foreground">Section breakdown unavailable.</p>
                      })() : <p className="text-sm text-muted-foreground">Section score: {attempt.score ?? 0} / {attempt.total_questions} correct</p>}
                      <div className="flex flex-wrap gap-3">
                        {attempt.status === 'in_progress' ? <Link href={`/aptitude-test/${attempt.test_type}`} onClick={() => setActive(null)} className="inline-flex h-10 items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Resume test</Link> : <div className="flex flex-wrap gap-2"><Link href={`/aptitude-test/${attempt.test_type}/results/${attempt.id}`} onClick={() => setActive(null)} className="inline-flex h-10 items-center rounded-full border border-border px-4 text-sm font-medium hover:border-primary/50">View results</Link><Link href={`/aptitude-test/${attempt.test_type}`} onClick={() => setActive(null)} className="inline-flex h-10 items-center rounded-full border border-border px-4 text-sm font-medium hover:border-primary/50">Retake test</Link></div>}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : <EmptyDialog title="No aptitude attempts yet" description="Start an assessment to see your scores and progress here." actionHref="/aptitude-test" actionLabel="Choose a test" onNavigate={() => setActive(null)} />)}

              {active === 'notifications' && (notifications.length ? (
                <ul className="flex flex-col gap-3">
                  {notifications.map((notification) => (
                    <li key={notification.id} className="flex flex-col gap-2 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-col gap-1"><Link href={notification.href} onClick={() => setActive(null)} className="font-medium underline-offset-4 hover:text-primary hover:underline">{notification.title}</Link><p className="text-sm text-muted-foreground">Team: {notification.team} · {formatDateTime(notification.date)}</p></div>
                      <span className={statusClass}>{notification.status}</span>
                    </li>
                  ))}
                </ul>
              ) : <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">No new status updates</p>)}
            </div>
          </section>
        </div>
      )}
    </>
  )
}

function Detail({ label, value }: { label: string; value: string | null }) {
  return <div className="flex min-w-0 flex-col gap-1"><dt className="text-muted-foreground">{label}</dt><dd className="break-words">{value || 'Not provided'}</dd></div>
}

function EmptyDialog({ title, description, actionHref, actionLabel, onNavigate }: { title: string; description: string; actionHref: string; actionLabel: string; onNavigate: () => void }) {
  return <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed border-border p-6"><h3 className="font-display font-semibold">{title}</h3><p className="text-sm text-muted-foreground">{description}</p><Link href={actionHref} onClick={onNavigate} className="inline-flex h-10 items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">{actionLabel}</Link></div>
}
