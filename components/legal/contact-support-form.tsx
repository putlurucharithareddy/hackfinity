'use client'

import { Check, Copy, ExternalLink } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Field, inputClass, primarySubmitClass, textareaClass } from '@/components/form-controls'
import { buildSupportDraft, SUPPORT_EMAIL } from '@/lib/support'

const categories = [
  'General Query',
  'Technical Issue',
  'Event / Organizer Support',
  'Account / Login Help',
  'Bug Report',
]

async function copyText(value: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value)
      return true
    }
  } catch {
    // Fall through to the selection-based copy path when clipboard permission is denied.
  }

  const area = document.createElement('textarea')
  area.value = value
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()

  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    area.remove()
  }
}

export function ContactSupportForm() {
  const [draft, setDraft] = useState<{ href: string; copyText: string } | null>(null)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')

  function clearDraft() {
    setDraft(null)
    setCopyState('idle')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    setDraft(
      buildSupportDraft({
        name: String(formData.get('name') ?? '').trim(),
        email: String(formData.get('email') ?? '').trim(),
        category: String(formData.get('category') ?? ''),
        subject: String(formData.get('subject') ?? '').trim(),
        message: String(formData.get('message') ?? '').trim(),
      }),
    )
    setCopyState('idle')
  }

  async function handleCopy() {
    if (!draft) return
    setCopyState((await copyText(draft.copyText)) ? 'copied' : 'failed')
  }

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 sm:p-7">
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-2xl font-semibold">Send us a message</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Complete the form to prepare an email. Nothing is sent or stored by this page until you send it from your
          own email account.
        </p>
      </div>
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="support-name" label="Full name">
            <input id="support-name" name="name" type="text" autoComplete="name" minLength={2} maxLength={120} required onChange={clearDraft} className={inputClass} />
          </Field>
          <Field id="support-email" label="Email">
            <input id="support-email" name="email" type="email" autoComplete="email" maxLength={254} required onChange={clearDraft} className={inputClass} />
          </Field>
        </div>
        <Field id="support-category" label="Category">
          <select id="support-category" name="category" required defaultValue="" onChange={clearDraft} className={inputClass}>
            <option value="" disabled>Select a category</option>
            {categories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
        </Field>
        <Field id="support-subject" label="Subject">
          <input id="support-subject" name="subject" type="text" minLength={3} maxLength={160} required onChange={clearDraft} className={inputClass} />
        </Field>
        <Field id="support-message" label="Message" hint="Please don’t include passwords or other sensitive account credentials.">
          <textarea id="support-message" name="message" minLength={10} maxLength={3000} required onChange={clearDraft} className={textareaClass} />
        </Field>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Use the draft button for your email app, or copy the draft into Gmail, Outlook, or any webmail. Review it
          and press Send there to reach our team.
        </p>

        {draft ? (
          <div className="flex flex-col gap-4 rounded-xl border border-accent/40 bg-secondary p-4">
            <div aria-live="polite">
              <p className="text-sm font-medium text-foreground">Your message draft is ready.</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                It has not been sent yet. Choose how you want to finish sending it.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={draft.href} className={`${primarySubmitClass} gap-2`}>
                <ExternalLink aria-hidden="true" className="size-4" />
                Open email draft
              </a>
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {copyState === 'copied' ? (
                  <Check aria-hidden="true" className="size-4 text-accent" />
                ) : (
                  <Copy aria-hidden="true" className="size-4" />
                )}
                {copyState === 'copied' ? 'Draft copied' : 'Copy for webmail'}
              </button>
            </div>
            <p role="status" aria-live="polite" className="text-sm leading-relaxed text-muted-foreground">
              {copyState === 'copied'
                ? 'Draft copied to your clipboard. Paste it into a new email and add the recipient address.'
                : copyState === 'failed'
                  ? `Copy did not work in this browser. Select the draft text below and copy it manually, or email ${SUPPORT_EMAIL} directly.`
                  : 'The copy button puts the recipient, subject, and message on your clipboard for webmail.'}
            </p>
            <details className="rounded-lg border border-border bg-background/60">
              <summary className="cursor-pointer px-3 py-2.5 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                View draft text
              </summary>
              <pre className="overflow-x-auto border-t border-border px-3 py-3 font-mono text-xs leading-relaxed whitespace-pre-wrap text-muted-foreground">
                {draft.copyText}
              </pre>
            </details>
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
