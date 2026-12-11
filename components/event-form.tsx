'use client'

import { useActionState } from 'react'
import { createEvent } from '@/app/dashboard/events/actions'
import { Field, FormError, inputClass, textareaClass } from '@/components/form-controls'
import { SubmitButton } from '@/components/submit-button'
import { DIFFICULTIES, EVENT_MODES, EVENT_TYPES, TEAM_SIZE_LIMIT } from '@/lib/constants'
import type { Sector } from '@/lib/data'

export function EventForm({ sectors }: { sectors: Pick<Sector, 'slug' | 'name'>[] }) {
  const [state, formAction] = useActionState(createEvent, null)

  return (
    <form action={formAction} className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <FormError message={state?.error} />
      </div>
      <div className="sm:col-span-2">
        <Field id="title" label="Event title">
          <input id="title" name="title" required minLength={3} maxLength={160} className={inputClass} />
        </Field>
      </div>
      <Field id="organizerName" label="Organizer name">
        <input id="organizerName" name="organizerName" required maxLength={160} className={inputClass} />
      </Field>
      <Field id="sectorSlug" label="Sector">
        <select id="sectorSlug" name="sectorSlug" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Choose a sector
          </option>
          {sectors.map((sector) => (
            <option key={sector.slug} value={sector.slug}>
              {sector.name}
            </option>
          ))}
        </select>
      </Field>
      <Field id="eventType" label="Event type">
        <select id="eventType" name="eventType" required defaultValue="Hackathon" className={inputClass}>
          {EVENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </Field>
      <Field id="mode" label="Mode">
        <select id="mode" name="mode" required defaultValue="Online" className={inputClass}>
          {EVENT_MODES.map((mode) => (
            <option key={mode} value={mode}>
              {mode}
            </option>
          ))}
        </select>
      </Field>
      <Field id="difficulty" label="Difficulty">
        <select id="difficulty" name="difficulty" required defaultValue="Intermediate" className={inputClass}>
          {DIFFICULTIES.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </Field>
      <Field id="teamSizeMax" label="Maximum team size">
        <input
          id="teamSizeMax"
          name="teamSizeMax"
          type="number"
          required
          min={1}
          max={TEAM_SIZE_LIMIT}
          defaultValue={4}
          className={inputClass}
        />
      </Field>
      <Field id="registrationDeadline" label="Registration deadline">
        <input id="registrationDeadline" name="registrationDeadline" type="datetime-local" required className={inputClass} />
      </Field>
      <Field id="eventDate" label="Event date">
        <input id="eventDate" name="eventDate" type="datetime-local" required className={inputClass} />
      </Field>
      <Field id="prizePool" label="Prize pool (optional)">
        <input id="prizePool" name="prizePool" maxLength={120} className={inputClass} />
      </Field>
      <Field id="bannerUrl" label="Banner image link (optional)" hint="Must start with https://.">
        <input id="bannerUrl" name="bannerUrl" type="url" className={inputClass} />
      </Field>
      <div className="sm:col-span-2">
        <Field id="description" label="Description" hint="Up to 5000 characters.">
          <textarea id="description" name="description" required maxLength={5000} className={textareaClass} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id="eligibility" label="Eligibility (optional)">
          <textarea id="eligibility" name="eligibility" maxLength={1000} className={textareaClass} />
        </Field>
      </div>
      <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-md text-sm text-muted-foreground">
          Submitted events are reviewed by an admin before they appear publicly.
        </p>
        <SubmitButton pendingLabel="Submitting...">Submit for review</SubmitButton>
      </div>
    </form>
  )
}
