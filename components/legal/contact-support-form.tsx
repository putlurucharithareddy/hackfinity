'use client'

import { useState, type FormEvent } from 'react'
import { Field, inputClass, primarySubmitClass, textareaClass } from '@/components/form-controls'

const categories = [
  'General Query',
  'Technical Issue',
  'Event / Organizer Support',
  'Account / Login Help',
  'Bug Report',
]

export function ContactSupportForm() {
  const [emailDraft, setEmailDraft] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const category = String(formData.get('category') ?? '')
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const body = [`From: ${name}`, `Reply to: ${email}`, `Category: ${category}`, '', message].join('\n')
    setEmailDraft(`mailto:infinitycoders1@gmail.com?subject=${encodeURIComponent(`[HACKFINITY] ${subject}`)}&body=${encodeURIComponent(body)}`)
  }

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 sm:p-7">
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-2xl font-semibold">Send us a message</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Complete the form to prepare an email in your email app. Nothing is sent or stored by this page.
        </p>
      </div>
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="support-name" label="Full name">
            <input id="support-name" name="name" type="text" autoComplete="name" minLength={2} maxLength={120} required onChange={() => setEmailDraft('')} className={inputClass} />
          </Field>
          <Field id="support-email" label="Email">
            <input id="support-email" name="email" type="email" autoComplete="email" maxLength={254} required onChange={() => setEmailDraft('')} className={inputClass} />
          </Field>
        </div>
        <Field id="support-category" label="Category">
          <select id="support-category" name="category" required defaultValue="" onChange={() => setEmailDraft('')} className={inputClass}>
            <option value="" disabled>Select a category</option>
            {categories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
        </Field>
        <Field id="support-subject" label="Subject">
          <input id="support-subject" name="subject" type="text" minLength={3} maxLength={160} required onChange={() => setEmailDraft('')} className={inputClass} />
        </Field>
        <Field id="support-message" label="Message" hint="Please don’t include passwords or other sensitive account credentials.">
          <textarea id="support-message" name="message" minLength={10} maxLength={3000} required onChange={() => setEmailDraft('')} className={textareaClass} />
        </Field>
        <p className="text-sm leading-relaxed text-muted-foreground">
          For privacy, this form does not submit to a database. Your email app will open with a draft; review it and press Send to contact our team.
        </p>
        {emailDraft ? (
          <div role="status" className="flex flex-col gap-3 rounded-xl border border-accent/40 bg-secondary p-4">
            <p className="text-sm leading-relaxed">Your message draft is ready. It has not been sent yet.</p>
            <a href={emailDraft} className={`${primarySubmitClass} w-fit`}>
              Open email draft
            </a>
          </div>
        ) : (
          <button type="submit" className={`${primarySubmitClass} w-fit`}>
            Prepare email
          </button>
        )}
      </form>
    </div>
  )
}
