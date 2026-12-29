import type { Metadata } from 'next'
import { ContactSupportForm } from '@/components/legal/contact-support-form'
import { InfoPageShell } from '@/components/legal/info-page-shell'
import { SUPPORT_EMAIL, SUPPORT_RESPONSE_TIME } from '@/lib/support'

export const metadata: Metadata = {
  title: 'Contact & Support',
  description: 'Get help with your HACKFINITY account, event registration, or platform experience.',
  alternates: { canonical: '/contact' },
  openGraph: {
    type: 'website',
    title: 'Contact HACKFINITY',
    description: 'Get help with your HACKFINITY account, event registration, or platform experience.',
    url: '/contact',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/og', width: 1200, height: 630, alt: 'Contact HACKFINITY' }],
  },
}

export default function ContactPage() {
  return (
    <InfoPageShell
      eyebrow="We’re here to help"
      title="Contact & Support"
      intro={`Tell us what you need help with. Our team aims to respond within ${SUPPORT_RESPONSE_TIME}.`}
    >
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <ContactSupportForm />
        <aside className="flex flex-col gap-3 rounded-2xl border border-border bg-secondary/60 p-5 sm:p-6">
          <h2 className="font-display text-xl font-semibold">Prefer email?</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">Reach the HACKFINITY team directly for account, event, or platform support.</p>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="break-all font-medium text-accent underline underline-offset-4">{SUPPORT_EMAIL}</a>
          <p className="text-sm leading-relaxed text-muted-foreground">We aim to reply within {SUPPORT_RESPONSE_TIME}.</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            No email app on this device? Prepare the form, choose <span className="font-medium text-foreground">Copy for webmail</span>, and paste the draft into your browser email.
          </p>
        </aside>
      </div>
    </InfoPageShell>
  )
}
