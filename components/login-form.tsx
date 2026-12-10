'use client'

import Link from 'next/link'
import { useActionState, useEffect } from 'react'
import { signIn } from '@/app/auth/actions'
import { useLoadingScreen } from '@/components/loading-screen'
import { Field, FormError, inputClass } from '@/components/form-controls'
import { SubmitButton } from '@/components/submit-button'

export function LoginForm({ notice }: { notice?: string }) {
  const [state, formAction] = useActionState(signIn, null)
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
      <Field id="email" label="Email">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@college.edu"
          className={inputClass}
        />
      </Field>
      <Field id="password" label="Password">
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClass}
        />
      </Field>
      <SubmitButton pendingLabel="Signing in...">Sign in</SubmitButton>
      <p className="text-center text-sm text-muted-foreground">
        New to HACKFINITY?{' '}
        <Link href="/sign-up" className="font-medium text-foreground underline underline-offset-4">
          Create an account
        </Link>
      </p>
      <p className="text-center text-sm text-muted-foreground">
        Admin or organizer reviewer?{' '}
        <Link href="/super-admin/login" className="font-medium text-foreground underline underline-offset-4">
          Super admin sign in
        </Link>
      </p>
    </form>
  )
}
