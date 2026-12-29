import { HIDDEN_TESTS } from '@/lib/coding-challenge-hidden-tests'
import { HIDDEN_TESTS_PER_CHALLENGE, type CodingChallenge } from '@/lib/coding-challenge-types'
import { getCodingChallenge } from '@/lib/coding-challenges'

export function getRunnableCodingChallenge(id: string): CodingChallenge | undefined {
  const challenge = getCodingChallenge(id)
  if (!challenge) return undefined

  const hiddenTests = HIDDEN_TESTS[id] ?? []
  if (hiddenTests.length !== HIDDEN_TESTS_PER_CHALLENGE) return undefined

  return { ...challenge, tests: [...challenge.tests, ...hiddenTests] }
}
