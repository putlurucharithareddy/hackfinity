import type { CodeRunProvider, CodeRunResponse, CodingChallenge, CodingLanguage } from '@/lib/coding-challenges'
import { isJudge0Configured, runJudge0Tests } from '@/lib/judge0'
import { isPistonConfigured, runPistonTests } from '@/lib/piston'
import { RunnerUnavailableError } from '@/lib/runner-utils'
import { runWandboxTests } from '@/lib/wandbox'

type RunnerProvider = {
  id: CodeRunProvider
  label: string
  run: (challenge: CodingChallenge, language: CodingLanguage, sourceCode: string) => Promise<CodeRunResponse>
}

const PROVIDER_LABELS: Record<CodeRunProvider, string> = {
  judge0: 'Judge0',
  piston: 'Piston',
  wandbox: 'Wandbox',
}

function resolveProviderChain(): RunnerProvider[] {
  const chain: RunnerProvider[] = []

  if (isJudge0Configured()) {
    chain.push({ id: 'judge0', label: PROVIDER_LABELS.judge0, run: runJudge0Tests })
  }
  if (isPistonConfigured()) {
    chain.push({ id: 'piston', label: PROVIDER_LABELS.piston, run: runPistonTests })
  }
  chain.push({ id: 'wandbox', label: PROVIDER_LABELS.wandbox, run: runWandboxTests })

  return chain
}

export type CodeRunnerInfo = {
  configured: boolean
  provider: CodeRunProvider | null
  label: string | null
}

export function getCodeRunnerInfo(): CodeRunnerInfo {
  const [primary] = resolveProviderChain()
  if (!primary) return { configured: false, provider: null, label: null }
  return { configured: true, provider: primary.id, label: primary.label }
}

export function isCodeRunnerConfigured() {
  return resolveProviderChain().length > 0
}

export async function runChallengeTests(
  challenge: CodingChallenge,
  language: CodingLanguage,
  sourceCode: string,
): Promise<CodeRunResponse> {
  const chain = resolveProviderChain()
  const failures: string[] = []

  for (const provider of chain) {
    try {
      const result = await provider.run(challenge, language, sourceCode)
      if (result.verdict === 'error' && result.summary === null) {
        failures.push(`${provider.id}: ${result.error ?? 'provider failed'}`)
        continue
      }
      return { ...result, provider: provider.id }
    } catch (error) {
      const message = error instanceof RunnerUnavailableError ? error.message : 'unexpected failure'
      failures.push(`${provider.id}: ${message}`)
      console.log('[v0] Code runner provider unavailable', {
        provider: provider.id,
        challenge: challenge.id,
        language: language.key,
        message: error instanceof Error ? error.message : String(error),
      })
    }
  }

  if (failures.length > 0) {
    console.log('[v0] All code runner providers failed', { challenge: challenge.id, failures })
  }

  return {
    verdict: 'error',
    summary: null,
    tests: [],
    compileOutput: null,
    error: 'The code runner is temporarily unavailable. Please try again in a moment.',
  }
}
