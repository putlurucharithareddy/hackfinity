'use client'

import { useActionState } from 'react'
import { Field, inputClass, primarySubmitClass, textareaClass } from '@/components/form-controls'
import { DIFFICULTIES } from '@/lib/constants'
import type { ManagedProblemStatement, Sector } from '@/lib/data'
import { saveProblemStatement, type StatementActionState } from '@/app/dashboard/problem-statements/actions'

export function ProblemStatementEditor({
  statement,
  sectors,
}: {
  statement: ManagedProblemStatement | null
  sectors: Sector[]
}) {
  const [state, formAction, pending] = useActionState<StatementActionState, FormData>(saveProblemStatement, null)

  return (
    <form action={formAction} className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 sm:p-7">
      <header className="flex flex-col gap-2">
        <h2 className="font-display text-2xl font-semibold">{statement ? 'Edit problem statement' : 'Add problem statement'}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Detailed content is optional. Leave it blank until the organizer has approved the wording.
        </p>
      </header>

      {state?.error && <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">{state.error}</p>}
      {statement && <input type="hidden" name="code" value={statement.code} />}

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="code" label="Problem statement ID" hint="Unique ID, for example PS-AI-01.">
          <input
            id="code"
            name={statement ? 'code_display' : 'code'}
            defaultValue={statement?.code ?? ''}
            placeholder="PS-AI-01"
            className={inputClass}
            required
            minLength={5}
            maxLength={24}
            readOnly={Boolean(statement)}
          />
        </Field>
        <Field id="sector_slug" label="Existing sector">
          <select id="sector_slug" name="sector_slug" defaultValue={statement?.sector_slug ?? ''} className={inputClass} required>
            <option value="" disabled>Choose a sector</option>
            {sectors.map((sector) => <option key={sector.slug} value={sector.slug}>{sector.name}</option>)}
          </select>
        </Field>
        <div className="md:col-span-2">
          <Field id="title" label="Title">
            <input id="title" name="title" defaultValue={statement?.title ?? ''} className={inputClass} required minLength={3} maxLength={200} />
          </Field>
        </div>
        <Field id="difficulty" label="Difficulty">
          <select id="difficulty" name="difficulty" defaultValue={statement?.difficulty ?? 'Beginner'} className={inputClass}>
            {DIFFICULTIES.map((difficulty) => <option key={difficulty} value={difficulty}>{difficulty}</option>)}
          </select>
        </Field>
        <Field id="description" label="Problem description" hint="Optional; no content is generated for you.">
          <textarea id="description" name="description" defaultValue={statement?.description ?? ''} maxLength={10000} className={textareaClass} />
        </Field>
        <Field id="objectives" label="Problem objectives">
          <textarea id="objectives" name="objectives" defaultValue={statement?.objectives ?? ''} maxLength={5000} className={textareaClass} />
        </Field>
        <Field id="expected_solution" label="Expected solution">
          <textarea id="expected_solution" name="expected_solution" defaultValue={statement?.expected_solution ?? ''} maxLength={5000} className={textareaClass} />
        </Field>
        <Field id="technical_requirements" label="Technical requirements">
          <textarea id="technical_requirements" name="technical_requirements" defaultValue={statement?.technical_requirements ?? ''} maxLength={5000} className={textareaClass} />
        </Field>
        <Field id="deliverables" label="Expected deliverables" hint="One deliverable per line.">
          <textarea id="deliverables" name="deliverables" defaultValue={statement?.deliverables.join('\n') ?? ''} className={textareaClass} />
        </Field>
        <Field id="evaluation_criteria" label="Evaluation criteria">
          <textarea id="evaluation_criteria" name="evaluation_criteria" defaultValue={statement?.evaluation_criteria ?? ''} maxLength={5000} className={textareaClass} />
        </Field>
        <Field id="submission_guidelines" label="Submission guidelines">
          <textarea id="submission_guidelines" name="submission_guidelines" defaultValue={statement?.submission_guidelines ?? ''} maxLength={5000} className={textareaClass} />
        </Field>
        <Field id="expected_outcome" label="Expected outcome">
          <textarea id="expected_outcome" name="expected_outcome" defaultValue={statement?.expected_outcome ?? ''} maxLength={2000} className={textareaClass} />
        </Field>
        <Field id="key_features" label="Key features" hint="One feature per line.">
          <textarea id="key_features" name="key_features" defaultValue={statement?.key_features.join('\n') ?? ''} className={textareaClass} />
        </Field>
        <Field id="required_skills" label="Required skills" hint="One skill per line.">
          <textarea id="required_skills" name="required_skills" defaultValue={statement?.required_skills.join('\n') ?? ''} className={textareaClass} />
        </Field>
        <Field id="suggested_technologies" label="Suggested technologies" hint="One technology per line.">
          <textarea id="suggested_technologies" name="suggested_technologies" defaultValue={statement?.suggested_technologies.join('\n') ?? ''} className={textareaClass} />
        </Field>
      </div>

      <label className="flex items-center gap-3 text-sm font-medium">
        <input type="checkbox" name="is_published" defaultChecked={statement?.is_published ?? true} className="size-4 accent-primary" />
        Publish this problem statement
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className={primarySubmitClass}>
          {pending ? 'Saving…' : statement ? 'Save changes' : 'Add statement'}
        </button>
        <a href="/dashboard/problem-statements" className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-medium hover:bg-secondary">Cancel</a>
      </div>
    </form>
  )
}
