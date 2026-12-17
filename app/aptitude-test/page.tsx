import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, BrainCircuit, Calculator, Code2, Clock3, MessageSquareText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Aptitude Practice',
  description: 'Choose a timed 25-question aptitude test in quantitative, logical, verbal, or technical reasoning.',
}

const tests = [
  {
    id: 'quantitative',
    title: 'Quantitative aptitude',
    description: 'Build confidence with numbers, arithmetic, ratios, and practical problem solving.',
    icon: Calculator,
    index: '01',
  },
  {
    id: 'logical',
    title: 'Logical reasoning',
    description: 'Work through patterns, sequences, deduction, and relationships.',
    icon: BrainCircuit,
    index: '02',
  },
  {
    id: 'verbal',
    title: 'Verbal ability',
    description: 'Practice vocabulary, grammar, comprehension, and precise language.',
    icon: MessageSquareText,
    index: '03',
  },
  {
    id: 'technical',
    title: 'Technical / CS fundamentals',
    description: 'Review programming concepts, data structures, and computing fundamentals.',
    icon: Code2,
    index: '04',
  },
] as const

export default function AptitudeTestPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 sm:py-14">
      <header className="flex flex-col gap-5 border-b border-border pb-9 sm:pb-12">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">Hackfinity · skills arena</p>
        <h1 className="max-w-3xl text-balance font-display text-4xl font-bold tracking-tight sm:text-6xl">Practice one skill at a time.</h1>
        <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Four focused aptitude tests. Each one has its own timer, saved progress, and result page, so you can take them independently and return whenever you are ready.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2"><Clock3 className="size-4 text-primary" aria-hidden="true" />25 minutes each</span>
          <span>25 questions per test</span>
          <span>Beginner to advanced</span>
        </div>
      </header>

      <section aria-labelledby="choose-test-heading" className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-2">
            <h2 id="choose-test-heading" className="font-display text-2xl font-semibold">Choose a test</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">Your answers are saved automatically and scored when you submit.</p>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">4 independent tests</span>
        </div>

        <ul className="grid gap-4 md:grid-cols-2">
          {tests.map((test) => {
            const Icon = test.icon
            return (
              <li key={test.id}>
                <Link href={`/aptitude-test/${test.id}`} className="group flex h-full flex-col gap-6 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex size-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/5 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">{test.index}</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2">
                    <h3 className="font-display text-xl font-semibold">{test.title}</h3>
                    <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">{test.description}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-4 text-sm">
                    <span className="font-mono text-muted-foreground">25 questions · 25 min</span>
                    <span className="inline-flex items-center gap-2 font-medium text-primary">Start test <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></span>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}
