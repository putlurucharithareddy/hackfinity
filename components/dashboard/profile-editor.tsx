'use client'

import { useActionState } from 'react'
import { updateDashboardProfile, type DashboardActionState } from '@/app/dashboard/settings/actions'
import type { Profile } from '@/lib/data'

const inputClass = 'h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring'
const labelClass = 'flex flex-col gap-2 text-sm font-medium text-foreground'

function Feedback({ state }: { state: DashboardActionState }) {
  if (!state) return null
  return (
    <p role={state.status === 'error' ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm ${state.status === 'error' ? 'border-destructive/40 bg-destructive/10 text-foreground' : 'border-primary/30 bg-primary/10 text-foreground'}`}>
      {state.message}
    </p>
  )
}

export function ProfileEditor({ profile, email }: { profile: Profile | null; email: string }) {
  const [state, formAction, isPending] = useActionState(updateDashboardProfile, null)

  return (
    <form action={formAction} className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 sm:p-7">
      <Feedback state={state} />
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-xl font-semibold">Personal details</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">Keep your account details current. Email changes are managed through verified authentication.</p>
      </div>

      {profile?.avatar_url && (
        <div className="flex items-center gap-4">
          <img src={profile.avatar_url} alt="Current profile photo" className="size-16 rounded-full border border-border object-cover" />
          <p className="text-sm text-muted-foreground">Current profile photo</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass} htmlFor="fullName">
          Full name
          <input id="fullName" name="fullName" autoComplete="name" maxLength={120} required defaultValue={profile?.full_name ?? ''} className={inputClass} />
        </label>
        <label className={labelClass} htmlFor="email">
          Email
          <input id="email" name="email" type="email" readOnly value={email} aria-describedby="email-help" className={`${inputClass} cursor-not-allowed opacity-70`} />
          <span id="email-help" className="text-xs font-normal text-muted-foreground">Email is read-only for account security.</span>
        </label>
        <label className={labelClass} htmlFor="mobile">
          Mobile number
          <input id="mobile" name="mobile" type="tel" autoComplete="tel" maxLength={20} defaultValue={profile?.mobile ?? ''} className={inputClass} />
        </label>
        <label className={labelClass} htmlFor="college">
          College
          <input id="college" name="college" autoComplete="organization" maxLength={160} defaultValue={profile?.college ?? ''} className={inputClass} />
        </label>
        <label className={labelClass} htmlFor="course">
          Course / Branch
          <input id="course" name="course" maxLength={120} defaultValue={profile?.course ?? ''} className={inputClass} />
        </label>
        <label className={labelClass} htmlFor="year">
          Year of study
          <input id="year" name="year" maxLength={20} defaultValue={profile?.year ?? ''} className={inputClass} />
        </label>
        <label className={labelClass} htmlFor="teamName">
          Team name
          <input id="teamName" name="teamName" maxLength={80} defaultValue={profile?.team_name ?? ''} className={inputClass} />
        </label>
        <label className={labelClass} htmlFor="avatarUrl">
          Profile photo URL
          <input id="avatarUrl" name="avatarUrl" type="url" inputMode="url" maxLength={2048} placeholder="https://example.com/photo.jpg" defaultValue={profile?.avatar_url ?? ''} className={inputClass} />
          <span className="text-xs font-normal text-muted-foreground">Use an HTTPS image link.</span>
        </label>
      </div>

      <details className="rounded-xl border border-border px-4 py-3">
        <summary className="cursor-pointer text-sm font-medium">Organization details</summary>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <label className={labelClass} htmlFor="organization">
            Organization
            <input id="organization" name="organization" maxLength={160} defaultValue={profile?.organization ?? ''} className={inputClass} />
          </label>
          <label className={labelClass} htmlFor="description">
            About your organization
            <textarea id="description" name="description" maxLength={1000} rows={3} defaultValue={profile?.description ?? ''} className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring" />
          </label>
        </div>
      </details>

      <div>
        <button type="submit" disabled={isPending} className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-wait disabled:opacity-60">
          {isPending ? 'Saving…' : 'Save profile'}
        </button>
      </div>
    </form>
  )
}
