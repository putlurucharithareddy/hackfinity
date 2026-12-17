import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { AptitudeResult, AptitudeTestType } from '@/app/aptitude-test/actions'
import { AptitudeResultView } from '@/app/aptitude-test/[section]/results/[attemptId]/result-view'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Aptitude Test Results',
  description: 'Review your saved aptitude test score, timing, and answers.',
}

const testTypes = ['quantitative', 'logical', 'verbal', 'technical', 'full'] as const

export default async function AptitudeTestResultPage({ params }: { params: Promise<{ section: string; attemptId: string }> }) {
  const { section, attemptId } = await params
  if (!testTypes.includes(section as AptitudeTestType) || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(attemptId)) notFound()

  const supabase = await createClient()
  const { data, error } = await supabase.rpc('get_aptitude_test_result', { p_attempt_id: attemptId })
  if (error || !data || data.testType !== section) notFound()

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
      <AptitudeResultView result={data as AptitudeResult} />
    </main>
  )
}
