import {
  CODING_LANGUAGES,
  HIDDEN_TESTS_PER_CHALLENGE,
  type CodingChallenge,
  type CodingChallengeSummary,
} from '@/lib/coding-challenge-types'
import { ADVANCED_CHALLENGES_1 } from '@/lib/coding-challenge-catalog/advanced-1'
import { ADVANCED_CHALLENGES_2 } from '@/lib/coding-challenge-catalog/advanced-2'
import { ADVANCED_CHALLENGES_3 } from '@/lib/coding-challenge-catalog/advanced-3'
import { BEGINNER_CHALLENGES_1 } from '@/lib/coding-challenge-catalog/beginner-1'
import { BEGINNER_CHALLENGES_2 } from '@/lib/coding-challenge-catalog/beginner-2'
import { BEGINNER_CHALLENGES_3 } from '@/lib/coding-challenge-catalog/beginner-3'
import { INTERMEDIATE_CHALLENGES_1 } from '@/lib/coding-challenge-catalog/intermediate-1'
import { INTERMEDIATE_CHALLENGES_2 } from '@/lib/coding-challenge-catalog/intermediate-2'
import { INTERMEDIATE_CHALLENGES_3 } from '@/lib/coding-challenge-catalog/intermediate-3'

export * from '@/lib/coding-challenge-types'

export const CODING_CHALLENGES: CodingChallenge[] = [
  ...BEGINNER_CHALLENGES_1,
  ...BEGINNER_CHALLENGES_2,
  ...BEGINNER_CHALLENGES_3,
  ...INTERMEDIATE_CHALLENGES_1,
  ...INTERMEDIATE_CHALLENGES_2,
  ...INTERMEDIATE_CHALLENGES_3,
  ...ADVANCED_CHALLENGES_1,
  ...ADVANCED_CHALLENGES_2,
  ...ADVANCED_CHALLENGES_3,
]

export function getCodingChallenge(id: string) {
  return CODING_CHALLENGES.find((challenge) => challenge.id === id)
}

export function getCodingLanguage(judge0Id: number) {
  return CODING_LANGUAGES.find((language) => language.judge0Id === judge0Id)
}

export function getCodingChallengeSummaries(): CodingChallengeSummary[] {
  return CODING_CHALLENGES.map((challenge, index) => ({
    id: challenge.id,
    number: index + 1,
    title: challenge.title,
    topic: challenge.topic,
    topicGroup: challenge.topicGroup,
    difficulty: challenge.difficulty,
    summary: challenge.summary,
  }))
}

export function getChallengeTestCount(challenge: CodingChallenge) {
  return challenge.tests.length + HIDDEN_TESTS_PER_CHALLENGE
}
