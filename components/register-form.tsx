'use client'

import { useActionState } from 'react'
import { registerForEvent } from '@/app/events/actions'
import { Field, FormError, inputClass, primarySubmitClass } from '@/components/form-controls'
import { SubmitButton } from '@/components/submit-button'
import type { ProblemStatement } from '@/lib/data'

export function RegisterForm({
  eventId,
  eventSlug,
  teamSizeMax,
  problemStatements,
  preselectedProblemCode,
}: {
  eventId: string
  eventSlug: string
  teamSizeMax: number
  problemStatements: Pick<ProblemStatement, 'code' | 'title'>[]
  preselectedProblemCode?: string
}) {
  const [state, formAction] = useActionState(registerForEvent, null)
  const teamNameId = `teamName-${eventId}`
  const problemCodeId = `problemCode-${eventId}`

  if (state?.success) {
    return (
      <p role="status" className="rounded-xl border border-accent/40 bg-accent/10 px-5 py-4 text-sm text-foreground">
        {state.success}
      </p>
    )
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="eventId" value={eventId} />
      <input type="hidden" name="eventSlug" value={eventSlug} />
      <FormError message={state?.error} />
      <Field id={teamNameId} label="Team name" hint={`Teams can have up to ${teamSizeMax} members. Leave empty to register solo.`}>
        <input id={teamNameId} name="teamName" maxLength={80} className={inputClass} />
      </Field>
      {problemStatements.length > 0 && (
        <Field id={problemCodeId} label="Problem statement (optional)">
          <select id={problemCodeId} name="problemCode" defaultValue={preselectedProblemCode ?? ''} className={inputClass}>
            <option value="">Decide later</option>
            {problemStatements.map((statement) => (
              <option key={statement.code} value={statement.code}>
                {statement.code}: {statement.title}
              </option>
            ))}
          </select>
        </Field>
      )}
      <SubmitButton pendingLabel="Registering..." className={primarySubmitClass}>
        Register for this event
      </SubmitButton>
    </form>
  )
}
