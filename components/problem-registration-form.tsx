'use client'

import { useActionState } from 'react'
import { registerForProblemStatement, type RegistrationState } from '@/app/problem-statements/actions'

const initialState: RegistrationState = { status: 'idle', message: '' }

export function ProblemRegistrationForm({ code }: { code: string }) {
  const [state, formAction, isPending] = useActionState(registerForProblemStatement, initialState)
  const statusClass = state.status === 'error' ? 'text-destructive' : 'text-muted-foreground'

  return (
    <form action={formAction} className="flex flex-col gap-4 sm:flex-row sm:items-end">
      <input type="hidden" name="code" value={code} />
      <div className="flex flex-1 flex-col gap-2">
        <label htmlFor="team-name" className="text-sm font-medium">
          Team name (optional)
        </label>
        <input
          id="team-name"
          name="teamName"
          maxLength={80}
          autoComplete="off"
          className="h-11 rounded-md border border-border bg-background px-3 text-foreground"
        />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="h-11 rounded-md bg-primary px-5 font-medium text-primary-foreground disabled:opacity-60"
      >
        {isPending ? 'Registering...' : 'Register for this problem'}
      </button>
      {state.message && (
        <p role="status" aria-live="polite" className={`text-sm sm:basis-full ${statusClass}`}>
          {state.message}
        </p>
      )}
    </form>
  )
}
