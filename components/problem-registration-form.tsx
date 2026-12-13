'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { registerForProblemStatement, type RegistrationState } from '@/app/problem-statements/actions'
import { FormError, primarySubmitClass } from '@/components/form-controls'
import { RegistrationDetailsFields, type RegistrationPrefill } from '@/components/registration-details-fields'

const initialState: RegistrationState = { status: 'idle', message: '' }

export function ProblemRegistrationForm({ code, prefill }: { code: string; prefill?: RegistrationPrefill }) {
  const [state, formAction, isPending] = useActionState(registerForProblemStatement, initialState)
  const prefix = `problem-registration-${code.toLowerCase().replace(/[^a-z0-9-]/g, '-')}`

  if (state.status === 'registered') {
    return (
      <div role="status" className="flex flex-col gap-3 rounded-xl border border-accent/40 bg-accent/10 px-5 py-4 text-sm">
        <p>{state.message}</p>
        <Link href="/dashboard" className="w-fit font-medium text-primary underline underline-offset-4">Go to Student Dashboard</Link>
      </div>
    )
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="code" value={code} />
      <FormError message={state.message || undefined} />
      <RegistrationDetailsFields prefix={prefix} prefill={prefill} errors={state.fieldErrors} />
      <button type="submit" disabled={isPending} className={`${primarySubmitClass} w-full sm:w-fit`}>
        {isPending ? 'Registering…' : 'Register for this problem'}
      </button>
    </form>
  )
}
