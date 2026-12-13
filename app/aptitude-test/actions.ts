'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export type AptitudeCategory = 'quantitative' | 'logical' | 'verbal' | 'technical' | 'combined'
export type AptitudeDifficulty = 'any' | 'easy' | 'medium' | 'hard'

export type AptitudeQuestion = {
  id: string
  category: Exclude<AptitudeCategory, 'combined'>
  difficulty: Exclude<AptitudeDifficulty, 'any'>
  prompt: string
  options: string[]
  explanation: string
}

export type AptitudeReviewQuestion = AptitudeQuestion & {
  correctOption: number
  selectedOption: number | null
  isCorrect: boolean
}

export type AptitudeTest = {
  attemptId: string
  startedAt: string
  expiresAt: string
  timeLimitSeconds: number
  questions: AptitudeQuestion[]
}

export type AptitudeResult = {
  attemptId: string
  score: number
  total: number
  percentage: number
  timeTakenSeconds: number
  review: AptitudeReviewQuestion[]
}

const validCategories: AptitudeCategory[] = ['quantitative', 'logical', 'verbal', 'technical', 'combined']
const validDifficulties: AptitudeDifficulty[] = ['any', 'easy', 'medium', 'hard']

export async function startAptitudeTest(input: {
  category: AptitudeCategory
  difficulty: AptitudeDifficulty
  questionCount: number
}): Promise<{ data?: AptitudeTest; error?: string }> {
  if (!input || !validCategories.includes(input.category) || !validDifficulties.includes(input.difficulty) ||
      !Number.isInteger(input.questionCount) || input.questionCount < 1 || input.questionCount > 20) {
    return { error: 'Choose a valid test mode and between 1 and 20 questions.' }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.rpc('start_aptitude_test', {
    p_category: input.category,
    p_difficulty: input.difficulty,
    p_question_count: input.questionCount,
  })

  if (error) {
    if (error.code === '28000') return { error: 'Sign in to start an aptitude test.' }
    if (error.code === '42501') return { error: 'A student account is required to start an aptitude test.' }
    if (error.code === '22023') return { error: error.message }
    return { error: 'Could not start the test. Please try again.' }
  }

  return { data: data as AptitudeTest }
}

export async function submitAptitudeTest(input: {
  attemptId: string
  answers: Record<string, number>
}): Promise<{ data?: AptitudeResult; error?: string }> {
  if (!input || typeof input.attemptId !== 'string' || input.attemptId.length > 64 || !input.answers ||
      typeof input.answers !== 'object' || Array.isArray(input.answers) ||
      Object.keys(input.answers).length > 20 ||
      Object.values(input.answers).some((answer) => !Number.isInteger(answer) || answer < 0 || answer > 3)) {
    return { error: 'Your answers could not be submitted. Please review and try again.' }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.rpc('submit_aptitude_test', {
    p_attempt_id: input.attemptId,
    p_answers: input.answers,
  })

  if (error) {
    if (error.code === '28000') return { error: 'Sign in to submit your test.' }
    if (error.code === 'P0002') return { error: 'This test attempt could not be found.' }
    if (error.code === '22023') return { error: error.message }
    return { error: 'Could not submit the test. Please try again.' }
  }

  revalidatePath('/dashboard')
  revalidatePath('/aptitude-test')
  return { data: data as AptitudeResult }
}
