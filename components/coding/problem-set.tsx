'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowRight, ChevronDown, Circle, CircleCheck, Search } from 'lucide-react'
import { DifficultyPill, TopicChip } from '@/components/coding/challenge-badges'
import { useCodingProgress } from '@/components/coding/coding-progress'
import {
  CODING_DIFFICULTIES,
  CODING_TOPIC_GROUPS,
  type CodingChallengeSummary,
  type CodingDifficulty,
  type CodingTopicGroup,
} from '@/lib/coding-challenges'

type DifficultyFilter = 'All' | CodingDifficulty
type TopicFilter = 'All' | CodingTopicGroup

const DIFFICULTY_FILTERS: DifficultyFilter[] = ['All', ...CODING_DIFFICULTIES]

export function ProblemSet({ challenges }: { challenges: CodingChallengeSummary[] }) {
  const router = useRouter()
  const { solvedIds } = useCodingProgress()
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('All')
  const [topic, setTopic] = useState<TopicFilter>('All')
  const [query, setQuery] = useState('')

  const availableTopics = CODING_TOPIC_GROUPS.filter((group) =>
    challenges.some((challenge) => challenge.topicGroup === group),
  )

  const totals: Record<DifficultyFilter, number> = { All: challenges.length, Beginner: 0, Intermediate: 0, Advanced: 0 }
  for (const challenge of challenges) totals[challenge.difficulty] += 1

  const normalizedQuery = query.trim().toLowerCase()
  const filteredChallenges = challenges.filter((challenge) => {
    const matchesDifficulty = difficulty === 'All' || challenge.difficulty === difficulty
    const matchesTopic = topic === 'All' || challenge.topicGroup === topic
    const matchesQuery =
      normalizedQuery.length === 0 ||
      `${challenge.title} ${challenge.topic} ${challenge.topicGroup}`.toLowerCase().includes(normalizedQuery)
    return matchesDifficulty && matchesTopic && matchesQuery
  })

  const solvedCount = challenges.filter((challenge) => solvedIds.has(challenge.id)).length
  const progressPercent = challenges.length > 0 ? Math.round((solvedCount / challenges.length) * 100) : 0
  const filtersActive = difficulty !== 'All' || topic !== 'All' || normalizedQuery.length > 0

  function clearFilters() {
    setDifficulty('All')
    setTopic('All')
    setQuery('')
  }

  return (
    <section
      aria-labelledby="problem-set-heading"
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-background/50"
    >
      <h2 id="problem-set-heading" className="sr-only">
        Coding challenge problem set
      </h2>

      <div className="flex flex-col gap-3 border-b border-border bg-card p-4 sm:p-5 xl:flex-row xl:items-center">
        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1 sm:max-w-xs">
            <label htmlFor="problem-search" className="sr-only">
              Search by title or topic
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
              aria-controls="problem-table"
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
              aria-controls="problem-table"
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

        <div role="group" aria-label="Filter by difficulty" className="flex flex-wrap items-center gap-1.5">
          {DIFFICULTY_FILTERS.map((option) => {
            const isActive = difficulty === option
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isActive}
                onClick={() => setDifficulty(option)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? 'border-primary/70 bg-primary/15 text-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {option} <span className="font-mono text-[11px] opacity-75">({totals[option]})</span>
              </button>
            )
          })}
        </div>

        <div className="flex min-w-[9rem] flex-col gap-1.5 border-t border-border/70 pt-3 xl:border-t-0 xl:border-l xl:border-border/70 xl:pt-0 xl:pl-4">
          <p className="font-mono text-xs text-muted-foreground">
            Solved: <span className="font-semibold text-foreground">{solvedCount}</span> / {challenges.length}
          </p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary" aria-hidden="true">
            <div className="h-full rounded-full bg-success transition-[width] duration-500" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </div>

      <div id="problem-table" className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            {challenges.length} coding challenges with number, solved status, title, topic, difficulty, and a solve link
          </caption>
          <thead>
            <tr className="border-b border-border bg-background/40 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              <th scope="col" className="hidden w-14 px-4 py-3 font-medium sm:table-cell">
                #
              </th>
              <th scope="col" className="hidden w-16 px-2 py-3 font-medium sm:table-cell">
                Status
              </th>
              <th scope="col" className="px-3 py-3 font-medium">
                Title
              </th>
              <th scope="col" className="hidden px-3 py-3 font-medium md:table-cell">
                Topic
              </th>
              <th scope="col" className="px-2 py-3 font-medium sm:px-3">
                Difficulty
              </th>
              <th scope="col" className="w-12 px-3 py-3 text-right font-medium sm:w-24 sm:px-4">
                <span aria-hidden="true" className="hidden sm:inline">
                  Solve
                </span>
                <span className="sr-only">Solve</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredChallenges.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12">
                  <div className="mx-auto flex max-w-sm flex-col items-center gap-3 text-center">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      No problems match your search, topic, and difficulty filters.
                    </p>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="inline-flex h-9 items-center rounded-full border border-border bg-background px-4 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Clear filters
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              filteredChallenges.map((challenge) => {
                const solved = solvedIds.has(challenge.id)
                const href = `/coding-challenges/${challenge.id}`
                return (
                  <tr
                    key={challenge.id}
                    onClick={(event) => {
                      if ((event.target as HTMLElement).closest('a, button')) return
                      router.push(href)
                    }}
                    className="group cursor-pointer border-b border-border/60 transition-colors last:border-b-0 hover:bg-secondary/45 focus-within:bg-secondary/45"
                  >
                    <td className="hidden px-4 py-3.5 font-mono text-xs text-muted-foreground sm:table-cell">
                      {challenge.number}
                    </td>
                    <td className="hidden px-2 py-3.5 sm:table-cell">
                      {solved ? (
                        <span className="inline-flex items-center text-success">
                          <CircleCheck aria-hidden="true" className="size-4" />
                          <span className="sr-only">Solved</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center text-muted-foreground/40">
                          <Circle aria-hidden="true" className="size-4" />
                          <span className="sr-only">Unsolved</span>
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3.5">
                      <span className="flex items-start gap-2 sm:inline">
                        {solved && (
                          <>
                            <CircleCheck
                              aria-hidden="true"
                              className="mt-0.5 size-4 shrink-0 text-success sm:hidden"
                            />
                            <span className="sr-only sm:hidden">Solved: </span>
                          </>
                        )}
                        <Link
                          href={href}
                          className="font-medium text-foreground transition-colors group-hover:text-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          {challenge.title}
                        </Link>
                      </span>
                      <span className="mt-1.5 hidden sm:flex md:hidden">
                        <TopicChip>{challenge.topic}</TopicChip>
                      </span>
                    </td>
                    <td className="hidden px-3 py-3.5 md:table-cell">
                      <TopicChip>{challenge.topic}</TopicChip>
                    </td>
                    <td className="px-2 py-3.5 sm:px-3">
                      <DifficultyPill difficulty={challenge.difficulty} />
                    </td>
                    <td className="px-3 py-3.5 text-right sm:px-4">
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-background/70 px-2 py-1.5 text-xs font-medium text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:px-2.5"
                      >
                        <span className="hidden sm:inline">Solve</span>
                        <ArrowRight className="size-3.5" />
                      </span>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background/30 px-4 py-3 text-xs text-muted-foreground sm:px-5">
        <p aria-live="polite">
          Showing <span className="font-mono text-foreground">{filteredChallenges.length}</span> of{' '}
          <span className="font-mono text-foreground">{challenges.length}</span> problems
        </p>
        {filtersActive && (
          <button
            type="button"
            onClick={clearFilters}
            className="font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Clear filters
          </button>
        )}
      </div>
    </section>
  )
}
