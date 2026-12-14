import type { Metadata } from 'next'
import { AptitudeTestRunner } from '@/app/aptitude-test/aptitude-test-runner'
import { resumeAptitudeTest } from '@/app/aptitude-test/actions'
import { getCurrentUserProfile } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Aptitude Test',
  description: 'Take a complete 100-question aptitude assessment across four sections in 90 minutes, with saved progress and a detailed score review.',
}

export default async function AptitudeTestPage() {
  const session = await getCurrentUserProfile()
  const isStudent = Boolean(session && (session.profile?.role === 'student' || !session.profile?.role))
  const progress = isStudent ? await resumeAptitudeTest() : null

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6">
      <header className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-10">
        <div className="relative flex max-w-3xl flex-col gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">HACKFINITY · skills arena</p>
          <h1 className="text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">Think clearly. <span className="text-primary">Answer confidently.</span></h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">A single complete assessment across quantitative, logical, verbal, and technical aptitude. Your answers save as you go, so you can safely return if you leave before submitting.</p>
          <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono uppercase tracking-wider text-muted-foreground"><span>100 questions</span><span aria-hidden="true">/</span><span>90 minutes</span><span aria-hidden="true">/</span><span>4 sections</span><span aria-hidden="true">/</span><span>Server-scored</span></div>
        </div>
      </header>
      <AptitudeTestRunner isStudent={isStudent} initialTest={progress?.data ?? null} initialError={progress?.error} />
    </main>
  )
}
