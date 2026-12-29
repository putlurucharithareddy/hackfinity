import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ChallengeWorkbench } from '@/components/coding/challenge-workbench'
import {
  CODING_CHALLENGES,
  getCodingChallenge,
  getCodingChallengeSummaries,
} from '@/lib/coding-challenges'
import { getCodeRunnerInfo } from '@/lib/code-runner'

type ChallengePageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return CODING_CHALLENGES.map((challenge) => ({ slug: challenge.id }))
}

export async function generateMetadata({ params }: ChallengePageProps): Promise<Metadata> {
  const { slug } = await params
  const challenge = getCodingChallenge(slug)

  if (!challenge) {
    return { title: 'Problem not found' }
  }

  const description = `${challenge.summary} Solve ${challenge.title} in JavaScript, Python, C++, or Java and check your solution against sample and hidden tests.`
  const path = `/coding-challenges/${challenge.id}`

  return {
    title: `${challenge.title} — Coding challenge`,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      title: `${challenge.title} — Coding challenge on HACKFINITY`,
      description,
      url: path,
      images: [
        {
          url: 'https://www.hackfinity.infinitycoders-ai.cv/og',
          width: 1200,
          height: 630,
          alt: `${challenge.title} coding challenge on HACKFINITY`,
        },
      ],
    },
  }
}

export default async function CodingChallengePage({ params }: ChallengePageProps) {
  const { slug } = await params
  const challenge = getCodingChallenge(slug)

  if (!challenge) notFound()

  const index = CODING_CHALLENGES.findIndex((candidate) => candidate.id === challenge.id)
  const previousChallenge = index > 0 ? CODING_CHALLENGES[index - 1] : null
  const nextChallenge = index < CODING_CHALLENGES.length - 1 ? CODING_CHALLENGES[index + 1] : null
  const runner = getCodeRunnerInfo()

  return (
    <ChallengeWorkbench
      key={challenge.id}
      challenge={challenge}
      number={index + 1}
      prev={previousChallenge ? { id: previousChallenge.id, title: previousChallenge.title } : null}
      next={nextChallenge ? { id: nextChallenge.id, title: nextChallenge.title } : null}
      allChallenges={getCodingChallengeSummaries()}
      runnerConfigured={runner.configured}
      runnerLabel={runner.label}
    />
  )
}
