import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AptitudeTestRunner } from '@/app/aptitude-test/aptitude-test-runner'
import { startAptitudeTest, type AptitudeTestType } from '@/app/aptitude-test/actions'
import { getCurrentUserProfile } from '@/lib/data'

const testTypes = ['quantitative', 'logical', 'verbal', 'technical', 'full'] as const
const testTitles: Record<AptitudeTestType, string> = {
  quantitative: 'Quantitative Aptitude',
  logical: 'Logical Reasoning',
  verbal: 'Verbal Ability',
  technical: 'Technical Aptitude',
  full: 'Full 4-Section Aptitude Test',
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params
  if (!testTypes.includes(section as AptitudeTestType)) {
    return { title: 'Aptitude Test', robots: { index: false, follow: false } }
  }
  const testType = section as AptitudeTestType
  const pageUrl = `/aptitude-test/${testType}`
  const imageUrl = `https://www.hackfinity.infinitycoders-ai.cv/aptitude-test/${testType}/og`
  const description = testType === 'full'
    ? 'Take the complete 100-question, four-section aptitude assessment on HACKFINITY.'
    : `Practice 25 ${testTitles[testType].toLowerCase()} questions in a timed test on HACKFINITY.`
  return {
    title: testTitles[testType],
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: 'website',
      siteName: 'HACKFINITY',
      title: testTitles[testType],
      description,
      url: pageUrl,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: `${testTitles[testType]} on HACKFINITY` }],
    },
    twitter: { card: 'summary_large_image', title: testTitles[testType], description, images: [imageUrl] },
  }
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
        <h1 className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">{testTitles[testType]}</h1>
      </header>
      <AptitudeTestRunner testType={testType} isStudent={isStudent} initialTest={response?.data ?? null} initialError={response?.error} />
    </main>
  )
}
