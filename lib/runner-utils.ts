import type { CodeRunResponse, CodeRunTestResult, CodingChallenge } from '@/lib/coding-challenges'

export class RunnerUnavailableError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'RunnerUnavailableError'
  }
}

export class RunnerTimeoutError extends Error {
  constructor(message = 'The code took too long to run.') {
    super(message)
    this.name = 'RunnerTimeoutError'
  }
}

export function isTimeoutError(error: unknown) {
  return (
    error instanceof RunnerTimeoutError ||
    (error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError'))
  )
}

export function normalizeOutput(value: string | null | undefined) {
  return (value ?? '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/, ''))
    .join('\n')
    .trim()
}

export function truncate(value: string | null | undefined, max = 1200) {
  const text = (value ?? '').trim()
  if (!text) return null
  return text.length > max ? `${text.slice(0, max)}…` : text
}

export function runtimeMsFromSeconds(value: string | null | undefined) {
  const seconds = Number.parseFloat(value ?? '')
  return Number.isFinite(seconds) ? Math.round(seconds * 1000) : null
}

export function runtimeMsFromMilliseconds(value: number | null | undefined) {
  return typeof value === 'number' && Number.isFinite(value) ? Math.round(value) : null
}

type ChallengeTest = CodingChallenge['tests'][number]

export function testResultBase(test: ChallengeTest, label: string): Omit<CodeRunTestResult, 'status'> {
  return {
    id: test.id,
    label,
    hidden: test.hidden,
    runtimeMs: null,
    input: test.hidden ? null : test.input,
    expectedOutput: test.hidden ? null : test.expectedOutput,
    actualOutput: null,
    message: null,
  }
}

export function buildTestLabels(challenge: CodingChallenge) {
  let sampleNumber = 0
  let hiddenNumber = 0
  return challenge.tests.map((test) => {
    if (test.hidden) {
      hiddenNumber += 1
      return `Hidden test ${hiddenNumber}`
    }
    sampleNumber += 1
    return `Sample test ${sampleNumber}`
  })
}

async function mapWithConcurrency<T, R>(items: T[], limit: number, worker: (item: T, index: number) => Promise<R>) {
  const results = new Array<R>(items.length)
  let nextIndex = 0

  async function run() {
    while (nextIndex < items.length) {
      const index = nextIndex
      nextIndex += 1
      results[index] = await worker(items[index], index)
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => run()))
  return results
}

export async function runSuite(
  challenge: CodingChallenge,
  evaluate: (test: ChallengeTest, label: string) => Promise<CodeRunTestResult>,
): Promise<CodeRunResponse> {
  const labels = buildTestLabels(challenge)
  const state: { compileFailure: CodeRunTestResult | null } = { compileFailure: null }

  const tests = await mapWithConcurrency(challenge.tests, 2, async (test, index) => {
    const label = labels[index]
    if (state.compileFailure) {
      return { ...testResultBase(test, label), status: 'compile_error' as const, message: state.compileFailure.message }
    }
    const outcome = await evaluate(test, label)
    if (outcome.status === 'compile_error' && state.compileFailure === null) state.compileFailure = outcome
    return outcome
  })

  const compileError = tests.find((test) => test.status === 'compile_error')
  const passed = tests.filter((test) => test.status === 'passed').length
  const infrastructureFailure = tests.length > 0 && tests.every((test) => test.status === 'error')

  return {
    verdict: compileError || infrastructureFailure ? 'error' : passed === tests.length ? 'accepted' : 'failed',
    summary: { passed, total: tests.length },
    tests,
    compileOutput: compileError?.message ?? null,
    error: infrastructureFailure ? 'The runner could not evaluate the submission. Please try again.' : null,
  }
}
