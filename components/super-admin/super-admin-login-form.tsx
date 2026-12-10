'use client'

import { useActionState, useEffect, useState } from 'react'
import { superAdminSignIn } from '@/app/super-admin/actions'
import { Field, FormError, inputClass } from '@/components/form-controls'
import { useLoadingScreen } from '@/components/loading-screen'
import { SubmitButton } from '@/components/submit-button'

export function SuperAdminLoginForm({ notice }: { notice?: string }) {
  const [state, formAction] = useActionState(superAdminSignIn, null)
  const [showPassword, setShowPassword] = useState(false)
  const { startLoading, stopLoading } = useLoadingScreen()

  useEffect(() => {
    if (state?.error) stopLoading()
  }, [state, stopLoading])

  const submitWithLoading = (formData: FormData) => {
    startLoading()
    formAction(formData)
  }

  return (
    <form action={submitWithLoading} className="flex flex-col gap-5">
      {notice && (
        <p role="status" className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-foreground">
          {notice}
        </p>
      )}
      <FormError message={state?.error} />
      <Field id="email" label="Admin email">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          placeholder="admin@hackfinity.dev"
          className={inputClass}
        />
      </Field>
      <Field id="password" label="Password">
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            className={`${inputClass} pr-20`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-controls="password"
            className="absolute inset-y-0 right-2 my-auto inline-flex h-8 items-center rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
      </Field>
      <SubmitButton pendingLabel="Signing in...">Sign in</SubmitButton>
    </form>
  )
}
