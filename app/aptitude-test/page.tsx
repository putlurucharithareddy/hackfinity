import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, BrainCircuit, Calculator, ClipboardList, Code2, Clock3, MessageSquareText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Aptitude Practice',
  description: 'Choose one of four independent section tests or take the complete 100-question aptitude assessment.',
  alternates: { canonical: '/aptitude-test' },
  openGraph: {
    type: 'website',
    siteName: 'HACKFINITY',
    title: 'Aptitude Practice',
    description: 'Choose a 25-question section test or take the complete 100-question HACKFINITY aptitude assessment.',
    url: '/aptitude-test',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/aptitude-test/og', width: 1200, height: 630, alt: 'HACKFINITY Aptitude Practice' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aptitude Practice',
    description: 'Choose from five timed aptitude tests on HACKFINITY.',
    images: ['https://www.hackfinity.infinitycoders-ai.cv/aptitude-test/og'],
  },
}

const sectionTests = [
  {
    id: 'quantitative',
    title: 'Quantitative Aptitude',
    description: 'Build confidence with numbers, arithmetic, ratios, and practical problem solving.',
    icon: Calculator,
    detail: '25 Questions',
    duration: '25 Minutes',
  },
  {
    id: 'logical',
    title: 'Logical Reasoning',
    description: 'Work through patterns, sequences, deduction, and relationships.',
    icon: BrainCircuit,
    detail: '25 Questions',
    duration: '25 Minutes',
  },
  {
    id: 'verbal',
    title: 'Verbal Ability',
    description: 'Practice vocabulary, grammar, comprehension, and precise language.',
    icon: MessageSquareText,
    detail: '25 Questions',
    duration: '25 Minutes',
  },
  {
    id: 'technical',
    title: 'Technical Aptitude',
    description: 'Review programming concepts, data structures, and computing fundamentals.',
    icon: Code2,
    detail: '25 Questions',
    duration: '25 Minutes',
  },
] as const

const fullTest = {
  id: 'full',
  title: 'Full 4-Section Aptitude Test',
  description: 'Take all four sections in one complete assessment, with a section-by-section score breakdown.',
  icon: ClipboardList,
  detail: '100 Questions',
  duration: '90 Minutes',
} as const

function TestCard({
  test,
  featured = false,
}: {
  test: (typeof sectionTests)[number] | typeof fullTest
  featured?: boolean
}) {
  const Icon = test.icon
  return (
    <article
      className={`flex h-full flex-col gap-4 rounded-2xl border p-5 transition-colors sm:p-6 ${
        featured ? 'border-primary/30 bg-primary/5 hover:border-primary/60' : 'border-border bg-card hover:border-primary/50'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/5 text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h3 className="font-display text-lg font-semibold sm:text-xl">{test.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{test.description}</p>
        </div>
      </div>
      <div className="mt-auto flex flex-col gap-4 border-t border-border pt-4 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-muted-foreground">
          <span>{test.detail}</span>
          <span>{test.duration}</span>
        </div>
        <Link
          href={`/aptitude-test/${test.id}`}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Start Test <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

export default function AptitudeTestPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8">
      <header className="flex flex-col gap-3 border-b border-border pb-5 sm:pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">Hackfinity · skills arena</p>
        <h1 className="max-w-3xl text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">Practice one skill at a time.</h1>
        <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Choose one of four focused section tests or take the full assessment. Every option keeps its own timer, saved progress, and result page.
        </p>
        <div className="hidden flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-sm text-muted-foreground md:flex">
          <span className="inline-flex items-center gap-2"><Clock3 className="size-4 text-primary" aria-hidden="true" />25 minutes per section test</span>
          <span>100 questions in the full test</span>
          <span>Progress saved independently</span>
        </div>
      </header>

      <section aria-labelledby="choose-test-heading" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-2">
            <h2 id="choose-test-heading" className="font-display text-2xl font-semibold">Choose a test</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">Your answers are saved automatically and scored when you submit.</p>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">5 independent test options</span>
        </div>

        <ul className="grid gap-4 md:grid-cols-2">
          {sectionTests.map((test) => (
            <li key={test.id}>
              <TestCard test={test} />
            </li>
          ))}
          <li className="md:col-span-2">
            <TestCard test={fullTest} featured />
          </li>
        </ul>
      </section>
    </main>
  )
}
