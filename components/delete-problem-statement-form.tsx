'use client'

import { deleteProblemStatement } from '@/app/dashboard/problem-statements/actions'

export function DeleteProblemStatementForm({ code }: { code: string }) {
  return (
    <form
      action={deleteProblemStatement}
      onSubmit={(event) => {
        if (!window.confirm(`Permanently delete ${code}?`)) event.preventDefault()
      }}
    >
      <input type="hidden" name="code" value={code} />
      <button type="submit" className="inline-flex h-10 items-center rounded-full border border-destructive/40 px-4 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        Delete
      </button>
    </form>
  )
}
