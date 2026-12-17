'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export type AptitudeCategory = 'quantitative' | 'logical' | 'verbal' | 'technical'
export type AptitudeTestType = AptitudeCategory | 'full'
export type AptitudeDifficulty = 'easy' | 'medium' | 'hard'

export type AptitudeQuestion = {
  id: string
  questionNumber: number
  category: AptitudeCategory
  difficulty: AptitudeDifficulty
  prompt: string
  options: string[]
}

export type AptitudeReviewQuestion = AptitudeQuestion & {
  correctOption: number
  selectedOption: number | null
  isCorrect: boolean
  explanation: string
}

export type AptitudeTest = {
  attemptId: string
  testType: AptitudeTestType
  startedAt: string
  expiresAt: string
  timeLimitSeconds: number
  currentQuestionIndex: number
  answers: Record<string, number>
  questions: AptitudeQuestion[]
}

export type AptitudeResult = {
  attemptId: string
  testType: AptitudeTestType
  score: number
  total: number
  percentage: number
  timeTakenSeconds: number
  timeLimitSeconds: number
  review: AptitudeReviewQuestion[]
}

const isTestType = (value: unknown): value is AptitudeTestType =>
  value === 'full' || value === 'quantitative' || value === 'logical' || value === 'verbal' || value === 'technical'

const isValidAnswers = (answers: unknown): answers is Record<string, number> => {
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) return false
  const entries = Object.entries(answers)
  return entries.length <= 100 && entries.every(([id, answer]) =>
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id) &&
    Number.isInteger(answer) && answer >= 0 && answer <= 3,
  )
}

const getAptitudeError = (error: { code?: string; message?: string }, fallback: string) => {
  if (error.code === '28000') return 'Sign in with a student account to continue.'
  if (error.code === '42501') return 'A student account is required to take this test.'
  if (error.code === 'P0002') return 'This test attempt could not be found.'
  if (error.code === '22023') return error.message || fallback
  return fallback
}

export async function startAptitudeTest(testType: AptitudeTestType): Promise<{ data?: AptitudeTest; error?: string }> {
  if (!isTestType(testType)) return { error: 'Select a valid aptitude test.' }

  try {
    const supabase = await createClient()
    const isFullTest = testType === 'full'
    const { data, error } = await supabase.rpc('start_aptitude_test', {
      p_category: isFullTest ? 'combined' : testType,
      p_difficulty: 'any',
      p_question_count: isFullTest ? 100 : 25,
    })

    if (error) return { error: getAptitudeError(error, 'Could not start the test. Please try again.') }
    return { data: data as AptitudeTest }
  } catch {
    return { error: 'Could not start the test. Please try again.' }
  }
}

export async function resumeAptitudeTest(testType: AptitudeTestType): Promise<{ data?: AptitudeTest | null; error?: string }> {
  if (!isTestType(testType)) return { error: 'Select a valid aptitude test.' }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase.rpc('get_aptitude_test_progress', { p_test_type: testType })
    if (error) return { error: getAptitudeError(error, 'Could not restore your saved test.') }
    return { data: (data as AptitudeTest | null) ?? null }
  } catch {
    return { error: 'Could not restore your saved test.' }
  }
}

export async function saveAptitudeProgress(input: {
  attemptId: string
  answers: Record<string, number>
  currentQuestionIndex: number
}): Promise<{ error?: string }> {
  if (!input || !/^[0-9a-f-]{36}$/i.test(input.attemptId) || !isValidAnswers(input.answers) ||
      !Number.isInteger(input.currentQuestionIndex) || input.currentQuestionIndex < 0 || input.currentQuestionIndex > 99) {
    return { error: 'Your progress could not be saved.' }
  }

  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const supabase = await createClient()
      const { error } = await supabase.rpc('save_aptitude_progress', {
        p_attempt_id: input.attemptId,
        p_answers: input.answers,
        p_current_question_index: input.currentQuestionIndex,
      })

      if (!error) return {}

      const retryable = ['PGRST000', 'PGRST001', 'PGRST002'].includes(error.code ?? '')
      if (!retryable || attempt === 2) {
        return { error: getAptitudeError(error, 'Unable to save. Please try again.') }
      }
    } catch {
      if (attempt === 2) return { error: 'Unable to save. Please try again.' }
    }

    await new Promise((resolve) => setTimeout(resolve, 250 * (attempt + 1)))
  }

  return { error: 'Unable to save. Please try again.' }
}

export async function submitAptitudeTest(input: {
  attemptId: string
  answers: Record<string, number>
}): Promise<{ data?: AptitudeResult; error?: string }> {
  if (!input || typeof input.attemptId !== 'string' || !/^[0-9a-f-]{36}$/i.test(input.attemptId) || !isValidAnswers(input.answers)) {
    return { error: 'Your answers could not be submitted. Please try again.' }
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase.rpc('submit_aptitude_test', {
      p_attempt_id: input.attemptId,
      p_answers: input.answers,
    })

    if (error) return { error: getAptitudeError(error, 'Could not submit the test. Please try again.') }
    revalidatePath('/dashboard')
    revalidatePath('/aptitude-test')
    revalidatePath('/aptitude-test/[section]', 'page')
    return { data: data as AptitudeResult }
  } catch {
    return { error: 'Could not submit the test. Please try again.' }
  }
}
