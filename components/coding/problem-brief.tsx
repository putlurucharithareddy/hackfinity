'use client'

import { useState } from 'react'
import { ChevronDown, CircleCheck, Search } from 'lucide-react'
import {
  CODING_DIFFICULTIES,
  CODING_TOPIC_GROUPS,
  type CodingChallenge,
  type CodingDifficulty,
  type CodingTopicGroup,
} from '@/lib/coding-challenges'

type DifficultyFilter = 'All' | CodingDifficulty
type TopicFilter = 'All' | CodingTopicGroup

const FILTER_OPTIONS: DifficultyFilter[] = ['All', ...CODING_DIFFICULTIES]

const difficultyDotClass: Record<CodingChallenge['difficulty'], string> = {
  Beginner: 'bg-accent',
  Intermediate: 'bg-primary',
  Advanced: 'bg-foreground',
}

function SolvedBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent">
      <CircleCheck aria-hidden="true" className="size-3.5" />
      Solved
    </span>
  )
}

export function ProblemBrief({
  challenges,
  activeChallenge,
  onSelect,
  disabled,
  solvedIds,
}: {
  challenges: CodingChallenge[]
  activeChallenge: CodingChallenge
  onSelect: (id: string) => void
  disabled: boolean
  solvedIds: ReadonlySet<string>
}) {
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('All')
  const [topic, setTopic] = useState<TopicFilter>('All')
  const [query, setQuery] = useState('')

  const availableTopics = CODING_TOPIC_GROUPS.filter((group) =>
    challenges.some((challenge) => challenge.topicGroup === group),
  )

  const normalizedQuery = query.trim().toLowerCase()
  const searchedChallenges = challenges.filter((challenge) => {
    const matchesTopic = topic === 'All' || challenge.topicGroup === topic
    const matchesQuery =
      normalizedQuery.length === 0 ||
      `${challenge.title} ${challenge.topic} ${challenge.topicGroup}`.toLowerCase().includes(normalizedQuery)
    return matchesTopic && matchesQuery
  })

  const counts: Record<DifficultyFilter, number> = {
    All: searchedChallenges.length,
    Beginner: 0,
    Intermediate: 0,
    Advanced: 0,
  }
  for (const challenge of searchedChallenges) counts[challenge.difficulty] += 1

  const filteredChallenges = searchedChallenges.filter(
    (challenge) => difficulty === 'All' || challenge.difficulty === difficulty,
  )

  const filtersActive = difficulty !== 'All' || topic !== 'All' || normalizedQuery.length > 0
  const activeSolved = solvedIds.has(activeChallenge.id)

  function clearFilters() {
    setDifficulty('All')
    setTopic('All')
    setQuery('')
  }

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <section
        aria-labelledby="problem-list-heading"
        className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-4 sm:p-5"
      >
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="problem-list-heading" className="font-display text-lg font-semibold tracking-tight text-foreground">
            Problem set
          </h2>
          <p aria-live="polite" className="font-mono text-xs text-muted-foreground">
            {filteredChallenges.length} of {challenges.length} problems
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative min-w-0 flex-1">
            <label htmlFor="problem-search" className="sr-only">
              Search problems
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="problem-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title or topic"
              autoComplete="off"
              aria-controls="problem-list"
              className="h-10 w-full rounded-xl border border-input bg-background pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
            />
          </div>
          <div className="relative sm:w-44">
            <label htmlFor="topic-filter" className="sr-only">
              Filter by topic
            </label>
            <select
              id="topic-filter"
              value={topic}
              onChange={(event) => setTopic(event.target.value as TopicFilter)}
              aria-controls="problem-list"
              className="h-10 w-full appearance-none rounded-xl border border-input bg-background pr-9 pl-3 text-sm text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
            >
              <option value="All">All Topics</option>
              {availableTopics.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>

        <div role="group" aria-label="Filter by difficulty" className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((option) => {
            const isActive = difficulty === option
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isActive}
                onClick={() => setDifficulty(option)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? 'border-primary/70 bg-primary/15 text-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {option}
                <span className="font-mono text-[11px] opacity-80">({counts[option]})</span>
              </button>
            )
          })}
        </div>

        <div
          id="problem-list"
          role="group"
          aria-label="Choose a coding challenge"
          className="flex max-h-80 flex-col gap-2 overflow-y-auto overscroll-contain pr-1 [scrollbar-width:thin]"
        >
          {filteredChallenges.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border px-4 py-7 text-center">
              <p className="text-sm leading-relaxed text-muted-foreground">
                No problems match your search, topic, and difficulty filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex h-8 items-center rounded-full border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Clear filters
              </button>
            </div>
          ) : (
            filteredChallenges.map((challenge) => {
              const isActive = challenge.id === activeChallenge.id
              return (
                <button
                  key={challenge.id}
                  type="button"
                  aria-pressed={isActive}
                  disabled={disabled}
                  onClick={() => onSelect(challenge.id)}
                  className={`flex items-start justify-between gap-3 rounded-2xl border px-3.5 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60 ${
                    isActive
                      ? 'border-primary/60 bg-primary/10'
                      : 'border-border bg-background/60 hover:border-primary/40 hover:bg-secondary/60'
                  }`}
                >
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="font-display text-sm font-semibold tracking-tight text-foreground">
                      {challenge.title}
                    </span>
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className={`size-1.5 rounded-full ${difficultyDotClass[challenge.difficulty]}`}
                        />
                        {challenge.difficulty}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{challenge.topic}</span>
                    </span>
                  </span>
                  {solvedIds.has(challenge.id) && <SolvedBadge />}
                </button>
              )
            })
          )}
        </div>
      </section>

      <article
        aria-labelledby="active-challenge-title"
        className="flex min-w-0 flex-col gap-6 rounded-3xl border border-border bg-card p-5 sm:p-6"
      >
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent uppercase">
              {activeChallenge.difficulty} / {activeChallenge.topic}
            </p>
            {activeSolved && <SolvedBadge />}
          </div>
          <h2
            id="active-challenge-title"
            className="font-display text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
          >
            {activeChallenge.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{activeChallenge.description}</p>
        </header>

        <dl className="grid gap-4 border-y border-border py-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <dt className="text-xs font-semibold tracking-[0.12em] text-foreground uppercase">Input</dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">{activeChallenge.inputFormat}</dd>
          </div>
          <div className="flex flex-col gap-1.5">
            <dt className="text-xs font-semibold tracking-[0.12em] text-foreground uppercase">Output</dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">{activeChallenge.outputFormat}</dd>
          </div>
        </dl>

        <section aria-labelledby="examples-heading" className="flex flex-col gap-3">
          <h3 id="examples-heading" className="font-display text-lg font-semibold">
            Examples
          </h3>
          <div className="flex flex-col gap-3">
            {activeChallenge.examples.map((example, index) => (
              <div key={example.input} className="rounded-2xl border border-border bg-background/60 p-4">
                <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                  Example {index + 1}
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="text-xs font-medium text-muted-foreground">Input</span>
                    <pre className="overflow-x-auto rounded-lg border border-border bg-card px-3 py-2 font-mono text-xs leading-relaxed text-foreground">
                      {example.input}
                    </pre>
                  </div>
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="text-xs font-medium text-muted-foreground">Output</span>
                    <pre className="overflow-x-auto rounded-lg border border-border bg-card px-3 py-2 font-mono text-xs leading-relaxed text-foreground">
                      {example.output}
                    </pre>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{example.explanation}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="constraints-heading" className="flex flex-col gap-2.5">
          <h3 id="constraints-heading" className="font-display text-lg font-semibold">
            Constraints
          </h3>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-accent">
            {activeChallenge.constraints.map((constraint) => (
              <li key={constraint}>{constraint}</li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  )
}
