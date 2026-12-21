import type { Metadata } from 'next'
import Link from 'next/link'
import { InfoPageShell } from '@/components/legal/info-page-shell'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about HACKFINITY, a platform by INFINITY CODERS for student innovation and organizer-led events.',
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'website',
    title: 'About HACKFINITY',
    description: 'Learn about HACKFINITY, a platform by INFINITY CODERS for student innovation and organizer-led events.',
    url: '/about',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/og', width: 1200, height: 630, alt: 'About HACKFINITY' }],
  },
}

const pillars = [
  {
    title: 'Why choose HACKFINITY',
    body: 'Find a clear path from curiosity to building: discover events, choose a problem statement, practice your skills, and connect with opportunities designed for students.',
  },
  {
    title: 'Trust & fair evaluation',
    body: 'We aim to make participation transparent with published event details, clear registration rules, consistent challenge instructions, and fair review expectations.',
  },
]

export default function AboutPage() {
  return (
    <InfoPageShell
      eyebrow="About HACKFINITY"
      title="Hack beyond limits. Create beyond imagination."
      intro="HACKFINITY is a platform created by INFINITY CODERS to help students turn ideas into real projects—and give organizers a trusted place to bring opportunities to the next generation of builders."
    >
      <section className="grid gap-4 sm:grid-cols-2" aria-label="What you can do on HACKFINITY">
        {[
          ['Hackathons & competitions', 'Discover events, meet a challenge, and bring your ideas to life.'],
          ['17 sectors, 51 problem statements', 'Explore guided challenges spanning technology and real-world impact.'],
          ['Workshops & opportunities', 'Find ways to learn, collaborate, and grow beyond the classroom.'],
          ['Aptitude tests & coding challenges', 'Practice individual skills and take on structured challenges.'],
        ].map(([title, body]) => (
          <article key={title} className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h2 className="font-display text-lg font-semibold">{title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
          </article>
        ))}
      </section>

      <section className="flex flex-col gap-4" aria-label="Our commitments">
        {pillars.map(({ title, body }) => (
          <article key={title} className="flex flex-col gap-2 rounded-2xl border border-border bg-secondary/60 p-5 sm:p-6">
            <h2 className="font-display text-xl font-semibold">{title}</h2>
            <p className="max-w-3xl leading-relaxed text-muted-foreground">{body}</p>
          </article>
        ))}
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-primary/30 bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-2xl font-semibold">Ready to build something?</h2>
          <p className="leading-relaxed text-muted-foreground">Explore an event or bring your own opportunity to the community.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/events" className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">Explore Events</Link>
          <Link href="/sign-up?type=organizer" className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-medium transition-colors hover:bg-secondary">Host an Event</Link>
          <Link href="/contact" className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-medium transition-colors hover:bg-secondary">Contact Us</Link>
        </div>
      </section>
      <p className="text-sm text-muted-foreground">Built with care by <span className="font-semibold text-foreground">INFINITY CODERS</span> — “Hack Beyond Limits. Create Beyond Imagination.”</p>
    </InfoPageShell>
  )
}
