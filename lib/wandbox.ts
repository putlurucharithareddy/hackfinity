import { randomUUID } from 'node:crypto'
import { gzipSync } from 'node:zlib'
import type {
  CodeRunResponse,
  CodeRunTestResult,
  CodingChallenge,
  CodingLanguage,
  CodingLanguageKey,
} from '@/lib/coding-challenges'
import {
  RunnerUnavailableError,
  buildTestLabels,
  isTimeoutError,
  normalizeOutput,
  testResultBase,
  truncate,
} from '@/lib/runner-utils'

const WANDBOX_EXECUTE_ENDPOINT = 'https://wandbox.org/api/compile.json'
const WANDBOX_LIST_ENDPOINT = 'https://wandbox.org/api/list.json'
const REQUEST_TIMEOUT_MS = 35_000
const COMPILER_CACHE_TTL_MS = 30 * 60_000
const COMPILER_FALLBACK_TTL_MS = 60_000
const COMPILE_TIMEOUT_SECONDS = 15
const PER_TEST_TIMEOUT_SECONDS = 3

// Wandbox compiles and runs everything inside one Bash request, so a whole suite
// costs a single API call instead of one per test case.
const WANDBOX_TOOLCHAINS: Record<
  CodingLanguageKey,
  { fileName: string; compile?: (dir: string) => string; run: (dir: string) => string; warmup?: (dir: string) => string }
> = {
  javascript: {
    fileName: 'main.js',
    warmup: (dir) => `${dir}/bin/node -e ''`,
    run: (dir) => `${dir}/bin/node main.js`,
  },
  python: {
    fileName: 'main.py',
    warmup: (dir) => `${dir}/bin/python3 -c ''`,
    run: (dir) => `${dir}/bin/python3 main.py`,
  },
  cpp: {
    fileName: 'main.cpp',
    compile: (dir) => `${dir}/bin/g++ -std=c++17 -O2 -o main main.cpp`,
    run: () => './main',
  },
  java: {
    fileName: 'Main.java',
    compile: (dir) => `${dir}/bin/javac Main.java`,
    warmup: (dir) => `${dir}/bin/java -version`,
    run: (dir) => `${dir}/bin/java Main`,
  },
}

const DEFAULT_COMPILERS: Record<CodingLanguageKey, string> = {
  javascript: 'nodejs-20.17.0',
  python: 'cpython-3.12.16',
  cpp: 'gcc-13.2.0',
  java: 'openjdk-jdk-22+36',
}

const COMPILER_PATTERNS: Record<CodingLanguageKey, RegExp> = {
  javascript: /^nodejs-(\d+)\.(\d+)\.(\d+)$/,
  python: /^cpython-3\.(\d+)\.(\d+)$/,
  cpp: /^gcc-(\d+)\.(\d+)\.(\d+)$/,
  java: /^openjdk-jdk-(\d+)(?:\+(\d+))?$/,
}

type WandboxResponse = {
  status?: string
  signal?: string
  compiler_error?: string
  compiler_message?: string
  compiler_output?: string
  program_output?: string
  program_error?: string
  program_message?: string
}

type ParsedTest = {
  status: number | null
  runtimeMs: number | null
  stdout: string
  stderr: string
}

let compilerCache: { expiresAt: number; value: Record<CodingLanguageKey, string> } | null = null
let compilerInflight: Promise<Record<CodingLanguageKey, string>> | null = null

function selectCompilers(payload: unknown) {
  if (!Array.isArray(payload)) return null

  const names = new Set<string>()
  for (const item of payload) {
    if (item && typeof item === 'object' && typeof (item as { name?: unknown }).name === 'string') {
      names.add((item as { name: string }).name)
    }
  }
  if (names.size === 0) return null

  const selected: Record<CodingLanguageKey, string> = { ...DEFAULT_COMPILERS }

  for (const key of Object.keys(COMPILER_PATTERNS) as CodingLanguageKey[]) {
    const pattern = COMPILER_PATTERNS[key]
    let bestName: string | null = null
    let bestScore: number[] = []

    for (const name of names) {
      const match = pattern.exec(name)
      if (!match) continue
      const score = [Number(match[1] ?? 0), Number(match[2] ?? 0), Number(match[3] ?? 0)]
      const isNewer =
        bestName === null ||
        score[0] > bestScore[0] ||
        (score[0] === bestScore[0] && score[1] > bestScore[1]) ||
        (score[0] === bestScore[0] && score[1] === bestScore[1] && score[2] > bestScore[2])
      if (isNewer) {
        bestName = name
        bestScore = score
      }
    }

    if (bestName) selected[key] = bestName
  }

  return selected
}

async function fetchCompilers(): Promise<Record<CodingLanguageKey, string>> {
  try {
    const response = await fetch(WANDBOX_LIST_ENDPOINT, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) throw new RunnerUnavailableError(`Wandbox returned HTTP ${response.status}.`)

    const selected = selectCompilers(await response.json())
    if (!selected) throw new RunnerUnavailableError('Wandbox returned an unexpected compiler list.')

    compilerCache = { expiresAt: Date.now() + COMPILER_CACHE_TTL_MS, value: selected }
    return selected
  } catch {
    compilerCache = { expiresAt: Date.now() + COMPILER_FALLBACK_TTL_MS, value: DEFAULT_COMPILERS }
    return DEFAULT_COMPILERS
  }
}

async function getCompilers(): Promise<Record<CodingLanguageKey, string>> {
  if (compilerCache && compilerCache.expiresAt > Date.now()) return compilerCache.value
  if (!compilerInflight) {
    compilerInflight = fetchCompilers().finally(() => {
      compilerInflight = null
    })
  }
  return compilerInflight
}

function encodePayload(value: string) {
  return gzipSync(Buffer.from(value, 'utf8')).toString('base64')
}

function buildBatchScript({
  token,
  language,
  compiler,
  sourceCode,
  tests,
}: {
  token: string
  language: CodingLanguageKey
  compiler: string
  sourceCode: string
  tests: CodingChallenge['tests']
}) {
  const toolchain = WANDBOX_TOOLCHAINS[language]
  const dir = `/opt/wandbox/${compiler}`
  const lines: string[] = [
    'set -u',
    `TOKEN='${token}'`,
    'WORK=$(mktemp -d)',
    'cd "$WORK" || exit 1',
    `echo '${encodePayload(sourceCode)}' | base64 -d | gzip -dc > ${toolchain.fileName}`,
  ]

  if (toolchain.compile) {
    lines.push(`timeout ${COMPILE_TIMEOUT_SECONDS}s ${toolchain.compile(dir)} > compile_out.txt 2>&1`)
    lines.push('COMP_STATUS=$?')
    lines.push('if [ "$COMP_STATUS" -ne 0 ]; then')
    lines.push("  printf '%s\\n' \"$TOKEN COMPILE_FAIL $COMP_STATUS\"")
    lines.push('  head -c 6000 compile_out.txt')
    lines.push('  echo ""')
    lines.push("  printf '%s\\n' \"$TOKEN COMPILE_END\"")
    lines.push('  exit 0')
    lines.push('fi')
  }

  const runCommand = toolchain.run(dir)

  if (toolchain.warmup) {
    // The sandbox filesystem is cold on first use, so load the runtime before timing tests.
    lines.push(`timeout 10s ${toolchain.warmup(dir)} > /dev/null 2>&1`)
  }

  tests.forEach((test, index) => {
    const n = index + 1
    lines.push(`echo '${encodePayload(test.input)}' | base64 -d | gzip -dc > in_${n}.txt`)
    lines.push(`START_${n}=$(date +%s%N)`)
    lines.push(
      `timeout -k 1s ${PER_TEST_TIMEOUT_SECONDS}s ${runCommand} < in_${n}.txt > out_${n}.txt 2> err_${n}.txt`,
    )
    lines.push(`STATUS_${n}=$?`)
    lines.push(`END_${n}=$(date +%s%N)`)
    lines.push(`MS_${n}=$(( (END_${n} - START_${n}) / 1000000 ))`)
    lines.push(`printf '%s\\n' "$TOKEN TEST ${n} $STATUS_${n} $MS_${n}"`)
    lines.push(`printf '%s\\n' "$TOKEN OUT ${n}"`)
    lines.push(`head -c 2000 out_${n}.txt`)
    lines.push('echo ""')
    lines.push(`printf '%s\\n' "$TOKEN OUT_END ${n}"`)
    lines.push(`printf '%s\\n' "$TOKEN ERR ${n}"`)
    lines.push(`head -c 1200 err_${n}.txt`)
    lines.push('echo ""')
    lines.push(`printf '%s\\n' "$TOKEN ERR_END ${n}"`)
  })

  return lines.join('\n')
}

function parseSuiteOutput(output: string, token: string, testCount: number) {
  const prefix = `${token} `
  const tests: ParsedTest[] = Array.from({ length: testCount }, () => ({
    status: null,
    runtimeMs: null,
    stdout: '',
    stderr: '',
  }))
  const stdoutLines: string[][] = tests.map(() => [])
  const stderrLines: string[][] = tests.map(() => [])
  const compileLines: string[] = []
  let compileFailed = false
  let section: 'idle' | 'compile' | 'stdout' | 'stderr' = 'idle'
  let currentIndex = -1

  for (const line of output.replace(/\r\n/g, '\n').split('\n')) {
    if (line.startsWith(prefix)) {
      const [kind, ...rest] = line.slice(prefix.length).split(' ')
      if (kind === 'COMPILE_FAIL') {
        compileFailed = true
        section = 'compile'
        currentIndex = -1
      } else if (kind === 'COMPILE_END') {
        section = 'idle'
      } else if (kind === 'TEST') {
        const index = Number(rest[0]) - 1
        if (index >= 0 && index < testCount) {
          const exitCode = Number(rest[1])
          const ms = Number(rest[2])
          tests[index].status = Number.isFinite(exitCode) ? exitCode : null
          tests[index].runtimeMs = Number.isFinite(ms) ? ms : null
        }
      } else if (kind === 'OUT' || kind === 'ERR') {
        const index = Number(rest[0]) - 1
        currentIndex = index >= 0 && index < testCount ? index : -1
        section = kind === 'OUT' ? 'stdout' : 'stderr'
      } else if (kind === 'OUT_END' || kind === 'ERR_END') {
        section = 'idle'
        currentIndex = -1
      }
      continue
    }

    if (section === 'compile') compileLines.push(line)
    else if (section === 'stdout' && currentIndex >= 0) stdoutLines[currentIndex].push(line)
    else if (section === 'stderr' && currentIndex >= 0) stderrLines[currentIndex].push(line)
  }

  tests.forEach((test, index) => {
    test.stdout = stdoutLines[index].join('\n')
    test.stderr = stderrLines[index].join('\n')
  })

  return { compileFailed, compileOutput: compileLines.join('\n').trim(), tests }
}

async function executeBatch(script: string): Promise<WandboxResponse> {
  let response: Response
  try {
    response = await fetch(WANDBOX_EXECUTE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ compiler: 'bash', code: script, stdin: '', save: false }),
      cache: 'no-store',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
  } catch (error) {
    if (isTimeoutError(error)) throw new RunnerUnavailableError('The Wandbox runner took too long to respond.')
    throw new RunnerUnavailableError('Could not reach the Wandbox runner.')
  }

  if (!response.ok) {
    if (response.status === 429) {
      throw new RunnerUnavailableError('The Wandbox runner is rate limiting requests.')
    }
    throw new RunnerUnavailableError(`Wandbox returned HTTP ${response.status}.`)
  }

  let data: WandboxResponse | null = null
  try {
    data = (await response.json()) as WandboxResponse
  } catch {
    data = null
  }
  if (!data || typeof data !== 'object') {
    throw new RunnerUnavailableError('Wandbox returned an unreadable response.')
  }

  return data
}

export async function runWandboxTests(
  challenge: CodingChallenge,
  language: CodingLanguage,
  sourceCode: string,
): Promise<CodeRunResponse> {
  const languageKey = language.key
  const compilers = await getCompilers()
  const compiler = compilers[languageKey]
  if (!compiler) {
    throw new RunnerUnavailableError('The Wandbox runner does not support this language.')
  }

  const token = randomUUID().replace(/-/g, '')
  const script = buildBatchScript({ token, language: languageKey, compiler, sourceCode, tests: challenge.tests })
  const data = await executeBatch(script)
  const parsed = parseSuiteOutput(data.program_output ?? '', token, challenge.tests.length)
  const hasResults = parsed.compileFailed || parsed.tests.some((test) => test.status !== null)

  if (!hasResults) {
    console.log('[v0] Wandbox batch returned no results', {
      challenge: challenge.id,
      language: languageKey,
      status: data.status,
      signal: data.signal,
      compilerError: (data.compiler_error ?? '').slice(0, 200),
      programError: (data.program_error ?? '').slice(0, 200),
    })
    throw new RunnerUnavailableError('The Wandbox runner did not return any test results.')
  }

  const labels = buildTestLabels(challenge)

  if (parsed.compileFailed) {
    const compileOutput = truncate(parsed.compileOutput || 'Compilation failed.', 6000) ?? 'Compilation failed.'
    const tests: CodeRunTestResult[] = challenge.tests.map((test, index) => ({
      ...testResultBase(test, labels[index]),
      status: 'compile_error',
      message: compileOutput,
    }))
    return {
      verdict: 'error',
      summary: { passed: 0, total: tests.length },
      tests,
      compileOutput,
      error: null,
    }
  }

  const tests: CodeRunTestResult[] = challenge.tests.map((test, index) => {
    const parsedTest = parsed.tests[index]
    const base = { ...testResultBase(test, labels[index]), runtimeMs: parsedTest.runtimeMs }
    const exitCode = parsedTest.status

    if (exitCode === null) {
      return { ...base, status: 'error', message: 'The runner did not return a result for this test.' }
    }
    if (exitCode === 124) {
      return { ...base, status: 'timeout', message: 'Exceeded the 3 second time limit.' }
    }
    if (exitCode !== 0) {
      const detail = parsedTest.stderr.trim()
      return {
        ...base,
        status: 'runtime_error',
        message: test.hidden
          ? 'The program exited with an error on this hidden test.'
          : truncate(detail || `The program exited with status ${exitCode}.`),
      }
    }

    const actual = normalizeOutput(parsedTest.stdout)
    const expected = normalizeOutput(test.expectedOutput)
    const passed = actual === expected

    return {
      ...base,
      status: passed ? 'passed' : 'failed',
      actualOutput: test.hidden ? null : truncate(parsedTest.stdout),
      message: passed ? null : test.hidden ? 'Output did not match the expected result.' : null,
    }
  })

  const passed = tests.filter((test) => test.status === 'passed').length
  const infrastructureFailure = tests.every((test) => test.status === 'error')

  return {
    verdict: infrastructureFailure ? 'error' : passed === tests.length ? 'accepted' : 'failed',
    summary: { passed, total: tests.length },
    tests,
    compileOutput: null,
    error: infrastructureFailure ? 'The runner could not evaluate the submission. Please try again.' : null,
  }
}
