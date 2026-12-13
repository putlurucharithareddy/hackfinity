'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { registerForEvent } from '@/app/events/actions'
import { Field, FormError, inputClass, primarySubmitClass } from '@/components/form-controls'
import { RegistrationDetailsFields, type RegistrationPrefill } from '@/components/registration-details-fields'
import type { ProblemStatement } from '@/lib/data'

export function RegisterForm({
  eventId,
  eventSlug,
  teamSizeMax,
  problemStatements,
  preselectedProblemCode,
  prefill,
}: {
  eventId: string
  eventSlug: string
  teamSizeMax: number
  problemStatements: Pick<ProblemStatement, 'code' | 'title'>[]
  preselectedProblemCode?: string
  prefill?: RegistrationPrefill
}) {
  const [state, formAction, isPending] = useActionState(registerForEvent, null)
  const prefix = `event-registration-${eventId}`
  const problemCodeId = `${prefix}-problem-code`

  if (state?.success) {
    return (
      <div role="status" className="flex flex-col gap-3 rounded-xl border border-accent/40 bg-accent/10 px-5 py-4 text-sm text-foreground">
        <p>{state.success}</p>
        <Link href="/dashboard" className="w-fit font-medium text-primary underline underline-offset-4">Go to Student Dashboard</Link>
      </div>
    )
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="eventId" value={eventId} />
      <input type="hidden" name="eventSlug" value={eventSlug} />
      <FormError message={state?.error} />
      <RegistrationDetailsFields prefix={prefix} prefill={prefill} errors={state?.fieldErrors} maxTeamMembers={Math.max(0, teamSizeMax - 1)} />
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
      <button type="submit" disabled={isPending} className={`${primarySubmitClass} w-full sm:w-fit`}>
        {isPending ? 'Submitting registration…' : 'Submit Registration'}
      </button>
    </form>
  )
}
