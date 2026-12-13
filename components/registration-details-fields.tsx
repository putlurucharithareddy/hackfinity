'use client'

import { useRef, useState } from 'react'
import { Field, inputClass } from '@/components/form-controls'

export type RegistrationPrefill = {
  fullName?: string
  mobile?: string
  email?: string
  teamName?: string
}

export function RegistrationDetailsFields({
  prefix,
  prefill,
  errors = {},
  maxTeamMembers = 11,
}: {
  prefix: string
  prefill?: RegistrationPrefill
  errors?: Record<string, string>
  maxTeamMembers?: number
}) {
  const [members, setMembers] = useState<number[]>([])
  const nextMemberId = useRef(0)

  function fieldError(name: string) {
    return errors[name] ? <p id={`${prefix}-${name}-error`} className="text-sm text-destructive">{errors[name]}</p> : null
  }

  function describedBy(name: string) {
    return errors[name] ? `${prefix}-${name}-error` : undefined
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${prefix}-full-name`} label="Full Name">
          <input id={`${prefix}-full-name`} name="fullName" autoComplete="name" required maxLength={120} defaultValue={prefill?.fullName ?? ''} aria-invalid={Boolean(errors.fullName)} aria-describedby={describedBy('fullName')} className={inputClass} />
          {fieldError('fullName')}
        </Field>
        <Field id={`${prefix}-mobile`} label="Mobile Number" hint="Enter 10 digits or an Indian number beginning with +91.">
          <input id={`${prefix}-mobile`} name="mobile" type="tel" inputMode="tel" autoComplete="tel-national" required pattern="(?:\+91[ -]?)?[6-9][0-9]{9}" title="Enter 10 digits or +91 followed by 10 digits." maxLength={16} defaultValue={prefill?.mobile ?? ''} aria-invalid={Boolean(errors.mobile)} aria-describedby={describedBy('mobile')} className={inputClass} />
          {fieldError('mobile')}
        </Field>
        <Field id={`${prefix}-email`} label="Email Address">
          <input id={`${prefix}-email`} name="email" type="email" autoComplete="email" required maxLength={254} defaultValue={prefill?.email ?? ''} aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('email')} className={inputClass} />
          {fieldError('email')}
        </Field>
        <Field id={`${prefix}-team-name`} label="Team Name">
          <input id={`${prefix}-team-name`} name="teamName" required maxLength={80} autoComplete="organization" defaultValue={prefill?.teamName ?? ''} aria-invalid={Boolean(errors.teamName)} aria-describedby={describedBy('teamName')} className={inputClass} />
          {fieldError('teamName')}
        </Field>
        <Field id={`${prefix}-team-leader`} label="Team Leader Name">
          <input id={`${prefix}-team-leader`} name="teamLeaderName" autoComplete="name" required maxLength={120} defaultValue={prefill?.fullName ?? ''} aria-invalid={Boolean(errors.teamLeaderName)} aria-describedby={describedBy('teamLeaderName')} className={inputClass} />
          {fieldError('teamLeaderName')}
        </Field>
      </div>

      <section aria-labelledby={`${prefix}-members-heading`} className="flex flex-col gap-4 rounded-xl border border-border bg-background/60 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h3 id={`${prefix}-members-heading`} className="font-semibold">Team Members</h3>
            <p className="text-sm text-muted-foreground">Add each member separately. The team leader is listed above.</p>
          </div>
          <button
            type="button"
            disabled={members.length >= maxTeamMembers}
            onClick={() => {
              const id = nextMemberId.current++
              setMembers((current) => [...current, id])
            }}
            className="inline-flex h-10 items-center justify-center rounded-full border border-primary/50 px-4 text-sm font-medium text-primary transition-colors hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            + Add Team Member
          </button>
        </div>
        {errors.teamMembers && <p role="alert" className="text-sm text-destructive">{errors.teamMembers}</p>}
        {members.map((memberId, index) => {
          const rowPrefix = `${prefix}-member-${memberId}`
          return (
            <fieldset key={memberId} className="flex flex-col gap-4 rounded-lg border border-border p-4">
              <legend className="px-1 text-sm font-medium">Member {index + 1}</legend>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field id={`${rowPrefix}-name`} label="Member Full Name">
                  <input id={`${rowPrefix}-name`} name="memberFullName[]" autoComplete="name" required maxLength={120} aria-invalid={Boolean(errors.memberFullName)} aria-describedby={describedBy('memberFullName')} className={inputClass} />
                  {fieldError('memberFullName')}
                </Field>
                <Field id={`${rowPrefix}-email`} label="Member Email">
                  <input id={`${rowPrefix}-email`} name="memberEmail[]" type="email" autoComplete="email" required maxLength={254} aria-invalid={Boolean(errors.memberEmail)} aria-describedby={describedBy('memberEmail')} className={inputClass} />
                  {fieldError('memberEmail')}
                </Field>
                <Field id={`${rowPrefix}-mobile`} label="Member Mobile Number">
                  <input id={`${rowPrefix}-mobile`} name="memberMobile[]" type="tel" inputMode="tel" autoComplete="tel-national" required pattern="(?:\+91[ -]?)?[6-9][0-9]{9}" title="Enter 10 digits or +91 followed by 10 digits." maxLength={16} aria-invalid={Boolean(errors.memberMobile)} aria-describedby={describedBy('memberMobile')} className={inputClass} />
                  {fieldError('memberMobile')}
                </Field>
              </div>
              <button
                type="button"
                onClick={() => setMembers((current) => current.filter((id) => id !== memberId))}
                aria-label={`Remove member ${index + 1}`}
                className="h-9 w-fit rounded-full px-3 text-sm font-medium text-destructive hover:bg-destructive/10"
              >
                Remove
              </button>
            </fieldset>
          )
        })}
      </section>
    </div>
  )
}
