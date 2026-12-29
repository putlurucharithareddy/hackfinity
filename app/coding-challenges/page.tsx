import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CodingWorkspace } from '@/components/coding/coding-workspace'
import { CODING_CHALLENGES, CODING_LANGUAGES, getChallengeTestCount } from '@/lib/coding-challenges'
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
  const testCount = getChallengeTestCount(CODING_CHALLENGES[0])

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 sm:py-16">
      <header className="flex flex-col gap-5 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-3xl flex-col gap-3">
          <p className="text-sm font-semibold tracking-[0.16em] text-accent uppercase">Practice room</p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Sharpen the algorithm before the interview.
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {CODING_CHALLENGES.length} interview-style problems across three difficulty levels. Read the brief, write
            a solution in {CODING_LANGUAGES.length} languages, and test it against sample and hidden cases. Each run
            checks {testCount} cases, and hidden inputs never leave the server.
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

      <CodingWorkspace runnerConfigured={runner.configured} runnerLabel={runner.label} />

      <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
        Practice runs and submissions are evaluated by the server-side code runner, which uses Judge0 when API keys are
        configured and otherwise falls back to the free Piston sandbox with an automatic Wandbox backup. Runs are not
        saved to your HACKFINITY account, your code draft stays in this browser tab until you reload or close it, and
        solved checkmarks reset when the page reloads.
      </p>
    </div>
  )
}
