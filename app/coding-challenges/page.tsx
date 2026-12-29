import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ProblemSet } from '@/components/coding/problem-set'
import { CODING_CHALLENGES, CODING_LANGUAGES, getCodingChallengeSummaries } from '@/lib/coding-challenges'
import { getCodeRunnerInfo } from '@/lib/code-runner'

const description =
  'Practice 60 interview-style coding problems across beginner, intermediate, and advanced levels, filter by topic, and test your solution in JavaScript, Python, C++, or Java against visible and hidden cases in a server-side code sandbox.'

export const metadata: Metadata = {
  title: 'Coding challenges',
  description,
  alternates: { canonical: '/coding-challenges' },
  openGraph: {
    type: 'website',
    title: 'Coding challenges on HACKFINITY',
    description,
    url: '/coding-challenges',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/og', width: 1200, height: 630, alt: 'Coding challenges on HACKFINITY' }],
  },
}

export default function CodingChallengesPage() {
  const runner = getCodeRunnerInfo()
  const challenges = getCodingChallengeSummaries()

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex max-w-2xl flex-col gap-2">
          <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">Practice room</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Coding problem set
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {CODING_CHALLENGES.length} interview-style problems across three difficulty levels. Pick a row to open a
            distraction-free workspace, write a solution in {CODING_LANGUAGES.length} languages, and check it against
            sample and hidden cases.
          </p>
        </div>
        <Link
          href="/problem-statements"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Browse project problem statements
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </header>

      <ProblemSet challenges={challenges} />

      <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
        Practice runs and submissions are evaluated by the server-side code runner, which uses Judge0 when API keys are
        configured and otherwise falls back to the free Piston sandbox with an automatic Wandbox backup.
        {runner.configured ? ' A runner is ready for this session.' : ' No runner is configured on this server.'} Runs
        are not saved to your HACKFINITY account, and solved checkmarks last for this browser session until you reload.
      </p>
    </div>
  )
}
