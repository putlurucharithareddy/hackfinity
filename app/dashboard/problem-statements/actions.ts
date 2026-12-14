'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { DIFFICULTIES, type Difficulty } from '@/lib/constants'
import { getCurrentUserProfile } from '@/lib/data'
import { createClient } from '@/lib/supabase/server'

export type StatementActionState = { error: string } | null

function readText(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function readList(formData: FormData, key: string) {
  return readText(formData, key)
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)
}

async function isProblemStatementManager() {
  const session = await getCurrentUserProfile()
  return Boolean(
    session?.profile &&
      (session.profile.role === 'super_admin' ||
        (session.profile.role === 'organizer' && session.profile.organizer_status === 'approved')),
  )
}

function refreshStatementPages(code?: string) {
  revalidatePath('/events')
  revalidatePath('/problem-statements')
  revalidatePath('/dashboard/problem-statements')
  if (code) revalidatePath(`/problem-statements/${code}`)
}

export async function saveProblemStatement(
  _previous: StatementActionState,
  formData: FormData,
): Promise<StatementActionState> {
  if (!(await isProblemStatementManager())) return { error: 'Only approved organizers and admins can manage problem statements.' }

  const code = readText(formData, 'code').toUpperCase()
  const sectorSlug = readText(formData, 'sector_slug')
  const title = readText(formData, 'title')
  const description = readText(formData, 'description')
  const objectives = readText(formData, 'objectives')
  const expectedSolution = readText(formData, 'expected_solution')
  const technicalRequirements = readText(formData, 'technical_requirements')
  const evaluationCriteria = readText(formData, 'evaluation_criteria')
  const expectedOutcome = readText(formData, 'expected_outcome')
  const submissionGuidelines = readText(formData, 'submission_guidelines')
  const difficulty = readText(formData, 'difficulty')
  const keyFeatures = readList(formData, 'key_features')
  const requiredSkills = readList(formData, 'required_skills')
  const suggestedTechnologies = readList(formData, 'suggested_technologies')
  const deliverables = readList(formData, 'deliverables')

  if (!/^PS-[A-Z0-9-]{2,20}$/.test(code)) return { error: 'Use a unique ID like PS-AI-01.' }
  if (title.length < 3 || title.length > 200) return { error: 'Title must be 3 to 200 characters.' }
  if (!sectorSlug) return { error: 'Choose an existing sector.' }
  if (!(DIFFICULTIES as readonly string[]).includes(difficulty)) return { error: 'Choose a valid difficulty.' }
  if (description.length > 10000 || objectives.length > 5000 || expectedSolution.length > 5000) {
    return { error: 'Descriptions and objectives must each be 5,000 characters or fewer.' }
  }
  if (technicalRequirements.length > 5000 || evaluationCriteria.length > 5000 || submissionGuidelines.length > 5000) {
    return { error: 'Technical requirements, evaluation criteria, and guidelines must each be 5,000 characters or fewer.' }
  }
  if (expectedOutcome.length > 2000) return { error: 'Expected outcome must be 2,000 characters or fewer.' }
  for (const items of [keyFeatures, requiredSkills, suggestedTechnologies, deliverables]) {
    if (items.length > 30 || items.some((item) => item.length > 240)) {
      return { error: 'List fields support up to 30 entries, each 240 characters or fewer.' }
    }
  }

  const supabase = await createClient()
  const { data: sector } = await supabase.from('sectors').select('slug').eq('slug', sectorSlug).maybeSingle()
  if (!sector) return { error: 'Choose one of the existing sectors.' }

  const values = {
    code,
    sector_slug: sectorSlug,
    title,
    description,
    objectives: objectives || null,
    expected_solution: expectedSolution || null,
    technical_requirements: technicalRequirements || null,
    evaluation_criteria: evaluationCriteria || null,
    key_features: keyFeatures,
    required_skills: requiredSkills,
    suggested_technologies: suggestedTechnologies,
    difficulty: difficulty as Difficulty,
    expected_outcome: expectedOutcome || null,
    deliverables,
    submission_guidelines: submissionGuidelines || null,
    is_published: formData.get('is_published') === 'on',
  }

  const { data: existing } = await supabase.from('problem_statements').select('code').eq('code', code).maybeSingle()
  const result = existing
    ? await supabase.from('problem_statements').update(values).eq('code', code)
    : await supabase.from('problem_statements').insert(values)

  if (result.error) {
    if (result.error.code === '23505') return { error: 'That problem statement ID is already in use.' }
    if (result.error.code === '42501') return { error: 'You are not authorized to make this change.' }
    return { error: 'The problem statement could not be saved. Please try again.' }
  }

  refreshStatementPages(code)
  redirect(`/dashboard/problem-statements?edit=${encodeURIComponent(code)}&saved=1`)
}

export async function setProblemStatementPublished(formData: FormData) {
  if (!(await isProblemStatementManager())) redirect('/dashboard/problem-statements?error=forbidden')

  const code = readText(formData, 'code').toUpperCase()
  if (!/^PS-[A-Z0-9-]{2,20}$/.test(code)) redirect('/dashboard/problem-statements?error=invalid')

  const published = readText(formData, 'published') === 'true'
  const supabase = await createClient()
  const { error } = await supabase.from('problem_statements').update({ is_published: published }).eq('code', code)
  if (error) redirect('/dashboard/problem-statements?error=update')

  refreshStatementPages(code)
  redirect('/dashboard/problem-statements?saved=1')
}

export async function deleteProblemStatement(formData: FormData) {
  if (!(await isProblemStatementManager())) redirect('/dashboard/problem-statements?error=forbidden')

  const code = readText(formData, 'code').toUpperCase()
  if (!/^PS-[A-Z0-9-]{2,20}$/.test(code)) redirect('/dashboard/problem-statements?error=invalid')

  const supabase = await createClient()
  const { error } = await supabase.from('problem_statements').delete().eq('code', code)
  if (error?.code === '23503') redirect('/dashboard/problem-statements?error=registered')
  if (error) redirect('/dashboard/problem-statements?error=delete')

  refreshStatementPages(code)
  redirect('/dashboard/problem-statements?deleted=1')
}
