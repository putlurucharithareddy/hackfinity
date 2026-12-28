'use client'

import Link from 'next/link'
import { useActionState, useEffect, useState } from 'react'
import { signUp } from '@/app/auth/actions'
import { useLoadingScreen } from '@/components/loading-screen'
import { Field, FormError, inputClass, textareaClass } from '@/components/form-controls'
import { SubmitButton } from '@/components/submit-button'

type AccountType = 'student' | 'organizer'

const ACCOUNT_OPTIONS: { value: AccountType; title: string; hint: string }[] = [
  { value: 'student', title: 'Student', hint: 'Register for hackathons and submit solutions.' },
  { value: 'organizer', title: 'Organizer', hint: 'Host events after an admin approves your account.' },
]

export function SignUpForm({ initialType }: { initialType: AccountType }) {
  const [state, formAction] = useActionState(signUp, null)
  const [accountType, setAccountType] = useState<AccountType>(initialType)
  const isOrganizer = accountType === 'organizer'
  const { startPendingLoading, stopLoading } = useLoadingScreen()

  useEffect(() => {
    if (state?.error) stopLoading()
  }, [state, stopLoading])

  return (
    <form action={formAction} onSubmitCapture={startPendingLoading} className="flex flex-col gap-6">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 text-sm font-medium text-foreground">I am joining as</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {ACCOUNT_OPTIONS.map((option) => {
            const selected = option.value === accountType
            return (
              <label
                key={option.value}
                className={`flex cursor-pointer flex-col gap-1 rounded-xl border p-4 transition-colors ${
                  selected ? 'border-primary bg-primary/10' : 'border-border bg-card hover:border-muted-foreground/40'
                }`}
              >
                <span className="flex items-center gap-2 font-medium">
                  <input
                    type="radio"
                    name="accountType"
                    value={option.value}
                    checked={selected}
                    onChange={() => setAccountType(option.value)}
                    className="size-4 accent-primary"
                  />
                  {option.title}
                </span>
                <span className="text-sm text-muted-foreground">{option.hint}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <FormError message={state?.error} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field id="fullName" label="Full name">
            <input id="fullName" name="fullName" required maxLength={120} autoComplete="name" className={inputClass} />
          </Field>
        </div>
        <Field id="email" label="Email">
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        </Field>
        <Field id="mobile" label="Mobile number" hint="Digits only, with an optional leading +.">
          <input id="mobile" name="mobile" type="tel" required autoComplete="tel" className={inputClass} />
        </Field>
        <Field id="password" label="Password" hint="8 to 72 characters.">
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            className={inputClass}
          />
        </Field>
        <Field id="confirmPassword" label="Confirm password">
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            className={inputClass}
          />
        </Field>

        {isOrganizer ? (
          <>
            <Field id="organization" label="Organization">
              <input id="organization" name="organization" required maxLength={160} className={inputClass} />
            </Field>
            <div className="sm:col-span-2">
              <Field id="description" label="About your organization" hint="Up to 1000 characters.">
                <textarea id="description" name="description" required maxLength={1000} className={textareaClass} />
              </Field>
            </div>
          </>
        ) : (
          <>
            <Field id="college" label="College">
              <input id="college" name="college" required maxLength={160} className={inputClass} />
            </Field>
            <Field id="course" label="Course">
              <input id="course" name="course" required maxLength={120} className={inputClass} />
            </Field>
            <Field id="year" label="Year of study">
              <input id="year" name="year" required maxLength={20} className={inputClass} />
            </Field>
            <Field id="teamName" label="Team name (optional)">
              <input id="teamName" name="teamName" maxLength={80} className={inputClass} />
            </Field>
          </>
        )}
      </div>

      <label className="flex items-start gap-3 text-sm text-muted-foreground">
        <input name="terms" type="checkbox" required className="mt-1 size-4 accent-primary" />
        <span>I agree to the event rules and to HACKFINITY using my details to manage my registrations.</span>
      </label>

      <SubmitButton pendingLabel="Creating account...">Create account</SubmitButton>

      <p className="text-center text-sm text-muted-foreground">
        Already registered?{' '}
        <Link href="/login" className="font-medium text-foreground underline underline-offset-4">
          Log in
        </Link>
      </p>
      <p className="text-center text-sm text-muted-foreground">
        Stuck creating an account?{' '}
        <Link href="/contact" className="font-medium text-foreground underline underline-offset-4">
          Contact &amp; Support
        </Link>
      </p>
    </form>
  )
}
