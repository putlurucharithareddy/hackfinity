import { NextResponse } from 'next/server'
import { getCodingLanguage, type CodeRunResponse } from '@/lib/coding-challenges'
import { getRunnableCodingChallenge } from '@/lib/coding-challenge-server'
import { isCodeRunnerConfigured, runChallengeTests } from '@/lib/code-runner'

export const runtime = 'nodejs'
export const maxDuration = 45

const MAX_SOURCE_LENGTH = 60_000

function errorResponse(error: string, status: number) {
  return NextResponse.json<CodeRunResponse>(
    { verdict: 'error', summary: null, tests: [], compileOutput: null, error },
    { status, headers: { 'Cache-Control': 'no-store' } },
  )
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > 100_000) {
    return errorResponse('The submission is too large. Keep your solution under 60,000 characters.', 413)
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return errorResponse('Send a valid JSON request.', 400)
  }

  if (!body || typeof body !== 'object') {
    return errorResponse('Send a valid JSON request.', 400)
  }

  const { challengeId, languageId, sourceCode } = body as Record<string, unknown>

  if (typeof challengeId !== 'string') {
    return errorResponse('Choose a valid challenge.', 400)
  }
  const challenge = getRunnableCodingChallenge(challengeId)
  if (!challenge) {
    return errorResponse('Choose a valid challenge.', 400)
  }

  const language = typeof languageId === 'number' ? getCodingLanguage(languageId) : undefined
  if (!language) {
    return errorResponse('Choose a supported programming language.', 400)
  }

  if (typeof sourceCode !== 'string' || sourceCode.trim().length === 0) {
    return errorResponse('Write a solution before running the tests.', 400)
  }
  if (sourceCode.length > MAX_SOURCE_LENGTH) {
    return errorResponse('The submission is too large. Keep your solution under 60,000 characters.', 413)
  }

  if (!isCodeRunnerConfigured()) {
    return errorResponse('The code runner is not configured on this server.', 503)
  }

  const result = await runChallengeTests(challenge, language, sourceCode)
  const status = result.verdict === 'error' && result.summary === null ? 502 : 200
  return NextResponse.json(result, { status, headers: { 'Cache-Control': 'no-store' } })
}
