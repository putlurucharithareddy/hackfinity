import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AptitudeTestRunner } from '@/app/aptitude-test/aptitude-test-runner'
import { startAptitudeTest, type AptitudeTestType } from '@/app/aptitude-test/actions'
import { getCurrentUserProfile } from '@/lib/data'

const testTypes = ['quantitative', 'logical', 'verbal', 'technical', 'full'] as const

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params
  if (!testTypes.includes(section as AptitudeTestType)) return { title: 'Aptitude Test' }
  return { title: `${section.charAt(0).toUpperCase()}${section.slice(1)} Aptitude Test` }
}

export default async function AptitudeSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  if (!testTypes.includes(section as AptitudeTestType)) notFound()
  const testType = section as AptitudeTestType
  const session = await getCurrentUserProfile()
  const isStudent = Boolean(session && (session.profile?.role === 'student' || !session.profile?.role))
  const response = isStudent ? await startAptitudeTest(testType) : null

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="flex flex-col gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">Hackfinity · skills arena</p>
        <h1 className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">{section === 'full' ? 'Full aptitude assessment' : `${section.charAt(0).toUpperCase()}${section.slice(1)} test`}</h1>
      </header>
      <AptitudeTestRunner testType={testType} isStudent={isStudent} initialTest={response?.data ?? null} initialError={response?.error} />
    </main>
  )
}
