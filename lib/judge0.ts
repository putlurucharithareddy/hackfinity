import type {
  CodeRunResponse,
  CodeRunTestResult,
  CodingChallenge,
  CodingLanguage,
} from '@/lib/coding-challenges'
import {
  RunnerUnavailableError,
  isTimeoutError,
  normalizeOutput,
  runSuite,
  runtimeMsFromSeconds,
  testResultBase,
  truncate,
} from '@/lib/runner-utils'

const REQUEST_TIMEOUT_MS = 20_000
const POLL_ATTEMPTS = 10
const POLL_INTERVAL_MS = 600
const RAPIDAPI_HOST = 'judge0-ce.p.rapidapi.com'

type Judge0Status = { id: number; description?: string }

type Judge0Submission = {
  token?: string
  stdout?: string | null
  stderr?: string | null
  compile_output?: string | null
  message?: string | null
  time?: string | null
  status?: Judge0Status
}

type Judge0Config = {
  baseUrl: string
  apiKey: string
  host: string
}

function getConfig(): Judge0Config | null {
  const baseUrl = process.env.JUDGE0_API_URL?.trim().replace(/\/+$/, '')
  const apiKey = process.env.JUDGE0_API_KEY?.trim()
  if (!baseUrl || !apiKey) return null

  try {
    const parsed = new URL(baseUrl)
    if (parsed.protocol !== 'https:') return null
    return { baseUrl, apiKey, host: parsed.hostname }
  } catch {
    return null
  }
}

export function isJudge0Configured() {
  return getConfig() !== null
}

function authHeaders(config: Judge0Config) {
  if (config.host.endsWith('rapidapi.com')) {
    return { 'X-RapidAPI-Key': config.apiKey, 'X-RapidAPI-Host': RAPIDAPI_HOST }
  }
  return { 'X-Auth-Token': config.apiKey }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function requestJson<T>(config: Judge0Config, path: string, init?: RequestInit): Promise<T> {
  let lastError: unknown

  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const headers = new Headers(init?.headers)
      headers.set('Accept', 'application/json')
      if (init?.body) headers.set('Content-Type', 'application/json')
      for (const [name, value] of Object.entries(authHeaders(config))) headers.set(name, value)

      const response = await fetch(`${config.baseUrl}${path}`, {
        ...init,
        headers,
        cache: 'no-store',
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      })

      if (response.status === 429 && attempt === 0) {
        await sleep(1200)
        continue
      }

      if (!response.ok) {
        throw new RunnerUnavailableError(`Judge0 returned HTTP ${response.status}.`)
      }

      return (await response.json()) as T
    } catch (error) {
      lastError = error
      if (isTimeoutError(error)) throw new RunnerUnavailableError('The Judge0 runner took too long to respond.')
      if (error instanceof RunnerUnavailableError || attempt === 1) break
      await sleep(500)
    }
  }

  if (lastError instanceof RunnerUnavailableError) throw lastError
  throw new RunnerUnavailableError('Could not reach the Judge0 runner.')
}

async function runSubmission(config: Judge0Config, payload: Record<string, unknown>, language: CodingLanguage) {
  const created = await requestJson<Judge0Submission>(config, '/submissions?base64_encoded=false&wait=true', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

  const isPending = created.status?.id === 1 || created.status?.id === 2
  if (!created.token || !isPending) return created

  for (let attempt = 0; attempt < POLL_ATTEMPTS; attempt += 1) {
    await sleep(POLL_INTERVAL_MS)
    const polled = await requestJson<Judge0Submission>(
      config,
      `/submissions/${encodeURIComponent(created.token)}?base64_encoded=false`,
    )
    if (polled.status && polled.status.id !== 1 && polled.status.id !== 2) return polled
  }

  console.log('[v0] Judge0 submission did not finish in time', { language: language.key, token: created.token })
  throw new RunnerUnavailableError('The Judge0 runner is busy and did not finish in time.')
}

async function evaluateTest(
  config: Judge0Config,
  language: CodingLanguage,
  sourceCode: string,
  test: CodingChallenge['tests'][number],
  label: string,
): Promise<CodeRunTestResult> {
  const submission = await runSubmission(
    config,
    {
      source_code: sourceCode,
      language_id: language.judge0Id,
      stdin: test.input,
      cpu_time_limit: 2,
      wall_time_limit: 5,
      memory_limit: 128000,
    },
    language,
  )

  const statusId = submission.status?.id
  const hidden = test.hidden
  const base = { ...testResultBase(test, label), runtimeMs: runtimeMsFromSeconds(submission.time) }

  if (statusId === 6) {
    return {
      ...base,
      status: 'compile_error',
      message: truncate(submission.compile_output || submission.stderr || 'Compilation failed.'),
    }
  }

  if (statusId === 5) {
    return { ...base, status: 'timeout', message: 'Exceeded the 2 second CPU time limit.' }
  }

  if (statusId !== 3 && statusId !== 4) {
    if (statusId !== undefined && statusId >= 7 && statusId <= 12) {
      return {
        ...base,
        status: 'runtime_error',
        message: hidden
          ? 'The program exited with an error on this hidden test.'
          : truncate(submission.stderr || submission.message || submission.status?.description || 'Runtime error.'),
      }
    }
    return {
      ...base,
      status: 'error',
      message: hidden
        ? 'The runner could not evaluate this hidden test.'
        : truncate(submission.message || submission.status?.description || 'The runner could not evaluate this test.'),
    }
  }

  const actual = normalizeOutput(submission.stdout)
  const expected = normalizeOutput(test.expectedOutput)
  const passed = actual === expected

  return {
    ...base,
    status: passed ? 'passed' : 'failed',
    actualOutput: hidden ? null : truncate(submission.stdout),
    message: passed ? null : hidden ? 'Output did not match the expected result.' : null,
  }
}

export async function runJudge0Tests(
  challenge: CodingChallenge,
  language: CodingLanguage,
  sourceCode: string,
): Promise<CodeRunResponse> {
  const config = getConfig()
  if (!config) {
    throw new RunnerUnavailableError('Judge0 is not configured on this server.')
  }

  return runSuite(challenge, (test, label) => evaluateTest(config, language, sourceCode, test, label))
}
