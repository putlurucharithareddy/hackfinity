import type { Metadata } from 'next'
import Link from 'next/link'
import { FaqSearch } from '@/components/legal/faq-search'
import { InfoPageShell } from '@/components/legal/info-page-shell'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers to common questions about HACKFINITY accounts, events, tests, challenges, and organizers.',
  alternates: { canonical: '/faq' },
  openGraph: {
    type: 'website',
    title: 'HACKFINITY FAQ',
    description: 'Answers to common questions about HACKFINITY accounts, events, tests, challenges, and organizers.',
    url: '/faq',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/og', width: 1200, height: 630, alt: 'HACKFINITY FAQ' }],
  },
}

export default function FaqPage() {
  return (
    <InfoPageShell
      eyebrow="Help center"
      title="Frequently asked questions"
      intro="Search answers about accounts, events, problem statements, assessments, and organizer access."
    >
      <FaqSearch />
      <section className="flex flex-col gap-3 rounded-2xl border border-primary/30 bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-xl font-semibold">Still have a question?</h2>
          <p className="leading-relaxed text-muted-foreground">Our support team can help with anything not covered here.</p>
        </div>
        <Link href="/contact" className="inline-flex h-11 w-fit shrink-0 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">Contact Support</Link>
      </section>
    </InfoPageShell>
  )
}
