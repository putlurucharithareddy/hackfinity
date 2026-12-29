import type {
  CodeRunResponse,
  CodeRunTestResult,
  CodingChallenge,
  CodingLanguage,
  CodingLanguageKey,
} from '@/lib/coding-challenges'
import {
  RunnerTimeoutError,
  RunnerUnavailableError,
  isTimeoutError,
  normalizeOutput,
  runSuite,
  runtimeMsFromMilliseconds,
  testResultBase,
  truncate,
} from '@/lib/runner-utils'

const DEFAULT_ENDPOINT = 'https://emkc.org/api/v2/piston/execute'
const REQUEST_TIMEOUT_MS = 15_000
const AUTH_COOLDOWN_MS = 30 * 60_000
const TRANSIENT_COOLDOWN_MS = 2 * 60_000

type PistonStage = {
  stdout?: string | null
  stderr?: string | null
  output?: string | null
  code?: number | null
  signal?: string | null
  message?: string | null
  status?: string | null
  wall_time?: number | null
}

type PistonResponse = {
  message?: string
  run?: PistonStage
  compile?: PistonStage
}

type PistonLanguage = { language: string; version: string; fileName: string }

const PISTON_LANGUAGES: Record<CodingLanguageKey, PistonLanguage> = {
  javascript: { language: 'javascript', version: '*', fileName: 'main.js' },
  python: { language: 'python', version: '*', fileName: 'main.py' },
  cpp: { language: 'c++', version: '*', fileName: 'main.cpp' },
  java: { language: 'java', version: '*', fileName: 'Main.java' },
}

let unavailableUntil = 0

function markUnavailable(durationMs: number) {
  unavailableUntil = Math.max(unavailableUntil, Date.now() + durationMs)
}

export function getPistonEndpoint() {
  const raw = process.env.PISTON_API_URL?.trim()
  if (!raw) return DEFAULT_ENDPOINT

  const trimmed = raw.replace(/\/+$/, '')
  let candidate: string
  if (/\/execute$/.test(trimmed)) candidate = trimmed
  else if (/\/api\/v2(\/piston)?$/.test(trimmed)) candidate = `${trimmed}/execute`
  else candidate = `${trimmed}/api/v2/execute`

  try {
    const parsed = new URL(candidate)
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return DEFAULT_ENDPOINT
    return candidate
  } catch {
    return DEFAULT_ENDPOINT
  }
}

export function isPistonConfigured() {
  return getPistonEndpoint() !== null
}

function pistonHeaders() {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', Accept: 'application/json' }
  const apiKey = process.env.PISTON_API_KEY?.trim()
  if (apiKey) headers.Authorization = apiKey.startsWith('Bearer ') ? apiKey : `Bearer ${apiKey}`
  return headers
}

async function executePiston(language: CodingLanguage, sourceCode: string, stdin: string): Promise<PistonResponse> {
  const spec = PISTON_LANGUAGES[language.key]

  let response: Response
  try {
    response = await fetch(getPistonEndpoint(), {
      method: 'POST',
      headers: pistonHeaders(),
      body: JSON.stringify({
        language: spec.language,
        version: spec.version,
        files: [{ name: spec.fileName, content: sourceCode }],
        stdin,
        compile_timeout: 10_000,
        run_timeout: 3_000,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
  } catch (error) {
    if (isTimeoutError(error)) throw new RunnerTimeoutError('The code took too long to run.')
    markUnavailable(TRANSIENT_COOLDOWN_MS)
    throw new RunnerUnavailableError('Could not reach the Piston runner.')
  }

  let raw = ''
  try {
    raw = await response.text()
  } catch {
    markUnavailable(TRANSIENT_COOLDOWN_MS)
    throw new RunnerUnavailableError('Could not read the response from the Piston runner.')
  }

  let data: PistonResponse | null = null
  try {
    data = raw ? (JSON.parse(raw) as PistonResponse) : null
  } catch {
    data = null
  }

  if (!response.ok || !data || (!data.run && !data.compile)) {
    const detail = truncate(data?.message ?? raw, 240)
    markUnavailable(response.status === 401 || response.status === 403 ? AUTH_COOLDOWN_MS : TRANSIENT_COOLDOWN_MS)
    throw new RunnerUnavailableError(
      detail
        ? `The Piston runner rejected the request: ${detail}`
        : `The Piston runner returned HTTP ${response.status}.`,
    )
  }

  return data
}

function stageFailed(stage: PistonStage | undefined) {
  if (!stage) return false
  if (typeof stage.code === 'number' && stage.code !== 0) return true
  if (stage.signal) return true
  return stage.status === 'TO' || stage.status === 'SG' || stage.status === 'RE' || stage.status === 'XX'
}

async function evaluateTest(
  language: CodingLanguage,
  sourceCode: string,
  test: CodingChallenge['tests'][number],
  label: string,
): Promise<CodeRunTestResult> {
  const base = testResultBase(test, label)

  let submission: PistonResponse
  try {
    submission = await executePiston(language, sourceCode, test.input)
  } catch (error) {
    if (error instanceof RunnerTimeoutError) {
      return { ...base, status: 'timeout', message: 'Exceeded the time limit for this test.' }
    }
    throw error
  }

  const { compile, run } = submission

  if (compile && stageFailed(compile)) {
    const compilerText = compile.stderr || compile.output || compile.message || 'Compilation failed.'
    return { ...base, status: 'compile_error', message: truncate(compilerText) }
  }

  if (!run) {
    markUnavailable(TRANSIENT_COOLDOWN_MS)
    throw new RunnerUnavailableError('The Piston runner did not return a run result.')
  }

  const duration = runtimeMsFromMilliseconds(run.wall_time)

  if (run.status === 'TO') {
    return { ...base, runtimeMs: duration, status: 'timeout', message: 'Exceeded the 3 second run time limit.' }
  }

  if (run.status === 'OL' || run.status === 'EL') {
    return { ...base, runtimeMs: duration, status: 'runtime_error', message: 'Your program printed too much output.' }
  }

  if (run.status === 'XX') {
    return {
      ...base,
      runtimeMs: duration,
      status: 'error',
      message: truncate(run.message ?? 'The runner could not evaluate this test.'),
    }
  }

  if (run.status === 'RE' || run.status === 'SG' || run.signal || (typeof run.code === 'number' && run.code !== 0)) {
    const detail =
      run.stderr ||
      run.message ||
      (run.signal ? `Stopped by signal ${run.signal}.` : `The program exited with status ${run.code}.`)
    return {
      ...base,
      runtimeMs: duration,
      status: 'runtime_error',
      message: test.hidden ? 'The program exited with an error on this hidden test.' : truncate(detail),
    }
  }

  const actual = normalizeOutput(run.stdout)
  const expected = normalizeOutput(test.expectedOutput)
  const passed = actual === expected

  return {
    ...base,
    runtimeMs: duration,
    status: passed ? 'passed' : 'failed',
    actualOutput: test.hidden ? null : truncate(run.stdout),
    message: passed ? null : test.hidden ? 'Output did not match the expected result.' : null,
  }
}

export async function runPistonTests(
  challenge: CodingChallenge,
  language: CodingLanguage,
  sourceCode: string,
): Promise<CodeRunResponse> {
  if (Date.now() < unavailableUntil) {
    throw new RunnerUnavailableError('The Piston runner is unavailable right now.')
  }

  return runSuite(challenge, (test, label) => evaluateTest(language, sourceCode, test, label))
}
