'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { CircleCheck, Search, X } from 'lucide-react'
import { DifficultyPill } from '@/components/coding/challenge-badges'
import { useCodingProgress } from '@/components/coding/coding-progress'
import type { CodingChallengeSummary } from '@/lib/coding-challenges'

export function ProblemsDrawer({
  open,
  onClose,
  challenges,
  currentId,
}: {
  open: boolean
  onClose: () => void
  challenges: CodingChallengeSummary[]
  currentId: string
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { solvedIds } = useCodingProgress()
  const [query, setQuery] = useState('')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const normalizedQuery = query.trim().toLowerCase()
  const visibleChallenges =
    normalizedQuery.length === 0
      ? challenges
      : challenges.filter((challenge) =>
          `${challenge.number} ${challenge.title} ${challenge.topic} ${challenge.topicGroup}`
            .toLowerCase()
            .includes(normalizedQuery),
        )

  return (
    <dialog
      ref={dialogRef}
      id="problems-drawer"
      aria-labelledby="problems-drawer-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-full max-w-md border-l border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-background/80 backdrop:backdrop-blur-sm open:flex open:flex-col"
    >
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div className="flex flex-col gap-0.5">
          <h2 id="problems-drawer-title" className="font-display text-base font-semibold text-foreground">
            Problems
          </h2>
          <p className="font-mono text-xs text-muted-foreground">
            {challenges.length} challenges · {challenges.filter((challenge) => solvedIds.has(challenge.id)).length} solved
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close problems drawer"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </header>

      <div className="shrink-0 border-b border-border px-5 py-3">
        <div className="relative">
          <label htmlFor="drawer-problem-search" className="sr-only">
            Search problems
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            id="drawer-problem-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by title or topic"
            autoComplete="off"
            className="h-9 w-full rounded-lg border border-input bg-background pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
          />
        </div>
      </div>

      <nav aria-label="All coding problems" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3">
        {visibleChallenges.length === 0 ? (
          <p className="px-2 py-6 text-center text-sm text-muted-foreground">No problems match your search.</p>
        ) : (
          <ul className="flex flex-col gap-1">
            {visibleChallenges.map((challenge) => {
              const isCurrent = challenge.id === currentId
              const solved = solvedIds.has(challenge.id)
              return (
                <li key={challenge.id}>
                  <Link
                    href={`/coding-challenges/${challenge.id}`}
                    onClick={onClose}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isCurrent
                        ? 'border-primary/60 bg-primary/10'
                        : 'border-transparent hover:border-border hover:bg-secondary/60'
                    }`}
                  >
                    <span className="w-6 shrink-0 font-mono text-xs text-muted-foreground">{challenge.number}</span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm font-medium text-foreground">{challenge.title}</span>
                      <span className="truncate text-xs text-muted-foreground">{challenge.topic}</span>
                    </span>
                    {solved && (
                      <span className="inline-flex shrink-0 items-center text-success">
                        <CircleCheck aria-hidden="true" className="size-4" />
                        <span className="sr-only">Solved</span>
                      </span>
                    )}
                    <DifficultyPill difficulty={challenge.difficulty} />
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </nav>
    </dialog>
  )
}
