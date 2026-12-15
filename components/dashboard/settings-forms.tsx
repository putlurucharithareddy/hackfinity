'use client'

import { useActionState } from 'react'
import { signOut } from '@/app/auth/actions'
import {
  updateNotificationPreferences,
  updatePassword,
  type DashboardActionState,
} from '@/app/dashboard/settings/actions'

function Feedback({ state }: { state: DashboardActionState }) {
  if (!state) return null
  return (
    <p role={state.status === 'error' ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm ${state.status === 'error' ? 'border-destructive/40 bg-destructive/10 text-foreground' : 'border-primary/30 bg-primary/10 text-foreground'}`}>
      {state.message}
    </p>
  )
}

const inputClass = 'h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring'

export function NotificationPreferences({ emailNotifications, eventNotifications }: { emailNotifications: boolean; eventNotifications: boolean }) {
  const [state, formAction, isPending] = useActionState(updateNotificationPreferences, null)

  return (
    <form action={formAction} className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5 sm:p-7">
      <Feedback state={state} />
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-xl font-semibold">Notifications</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">Choose which account and event updates you want to receive.</p>
      </div>
      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-4">
        <input type="checkbox" name="emailNotifications" defaultChecked={emailNotifications} className="mt-1 size-4 accent-primary" />
        <span className="flex flex-col gap-1">
          <span className="text-sm font-medium">Email alerts</span>
          <span className="text-sm leading-relaxed text-muted-foreground">Receive important updates about your account.</span>
        </span>
      </label>
      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-4">
        <input type="checkbox" name="eventNotifications" defaultChecked={eventNotifications} className="mt-1 size-4 accent-primary" />
        <span className="flex flex-col gap-1">
          <span className="text-sm font-medium">Event alerts</span>
          <span className="text-sm leading-relaxed text-muted-foreground">Receive updates related to registrations and events.</span>
        </span>
      </label>
      <div>
        <button type="submit" disabled={isPending} className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-semibold text-foreground transition hover:bg-secondary disabled:cursor-wait disabled:opacity-60">
          {isPending ? 'Saving…' : 'Save preferences'}
        </button>
      </div>
    </form>
  )
}

export function PasswordForm() {
  const [state, formAction, isPending] = useActionState(updatePassword, null)

  return (
    <form action={formAction} className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5 sm:p-7">
      <Feedback state={state} />
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-xl font-semibold">Change password</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">Your password is updated securely through Supabase Authentication.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label htmlFor="password" className="flex flex-col gap-2 text-sm font-medium">
          New password
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} maxLength={72} required className={inputClass} />
        </label>
        <label htmlFor="confirmPassword" className="flex flex-col gap-2 text-sm font-medium">
          Confirm new password
          <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} maxLength={72} required className={inputClass} />
        </label>
      </div>
      <div>
        <button type="submit" disabled={isPending} className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-wait disabled:opacity-60">
          {isPending ? 'Updating…' : 'Change password'}
        </button>
      </div>
    </form>
  )
}

export function SignOutForm() {
  return (
    <form action={signOut} className="rounded-2xl border border-border bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-xl font-semibold">Sign out</h2>
          <p className="text-sm text-muted-foreground">Sign out of your HACKFINITY account on this device.</p>
        </div>
        <button type="submit" className="inline-flex h-11 items-center justify-center rounded-full border border-destructive/40 px-5 text-sm font-semibold text-foreground transition hover:bg-destructive/10">
          Sign out
        </button>
      </div>
    </form>
  )
}
