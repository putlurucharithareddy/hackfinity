import type { Metadata } from 'next'
import Link from 'next/link'
import { InfoPageShell } from '@/components/legal/info-page-shell'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and participation rules for using the HACKFINITY platform.',
  alternates: { canonical: '/terms' },
  openGraph: {
    type: 'website',
    title: 'HACKFINITY Terms & Conditions',
    description: 'Terms and participation rules for using the HACKFINITY platform.',
    url: '/terms',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/og', width: 1200, height: 630, alt: 'HACKFINITY Terms & Conditions' }],
  },
}

const sections = [
  {
    title: 'Acceptance of terms',
    body: 'By accessing or using HACKFINITY, you agree to these Terms & Conditions and applicable event-specific rules. If you do not agree, do not use the platform. We may update these terms; the date below indicates the latest revision.',
  },
  {
    title: 'User accounts & roles',
    body: 'Students are responsible for accurate account details and activity under their account. Organizer accounts require review and approval before organizer capabilities are enabled. Super Admins manage platform review and safety functions. Do not share credentials or impersonate another person or organization.',
  },
  {
    title: 'Event & problem statement registration',
    body: 'Review eligibility, deadlines, team-size limits, and submission requirements before registering. Submissions must be accurate and made by the stated deadline. Do not create duplicate or misleading registrations. Organizers may define additional rules for their event, provided they are communicated to participants.',
  },
  {
    title: 'Aptitude tests & coding challenge fair play',
    body: 'Complete tests and challenges independently unless collaboration is expressly permitted. Do not use unauthorized assistance, share answers during an active assessment, manipulate timers or results, interfere with the platform, or submit work that misrepresents your contribution. Challenge-specific instructions may add further rules.',
  },
  {
    title: 'Intellectual property of submitted projects',
    body: 'Participants retain ownership of original work they create, subject to any third-party rights in materials they use. By submitting a project, you allow HACKFINITY and the relevant organizer to access and review it for judging, event administration, and platform operation. Public display or promotional use should be subject to the permissions and event terms communicated for that event.',
  },
  {
    title: 'Prohibited conduct',
    body: 'Do not use HACKFINITY for unlawful activity, harassment, threats, spam, deceptive submissions, unauthorized access, malicious code, infringement, or disruption of the platform or other participants. Do not attempt to bypass security controls or access information you are not authorized to see.',
  },
  {
    title: 'Account suspension',
    body: 'We may restrict, suspend, or terminate access when we reasonably believe these terms or event rules have been violated, an account creates a safety or security risk, or action is required by law. Where practical, we will provide a reason and a way to contact support about the decision.',
  },
  {
    title: 'Limitation of liability',
    body: 'HACKFINITY is provided on an “as available” basis. To the extent permitted by applicable law, HACKFINITY and its team are not responsible for indirect, incidental, special, or consequential losses arising from platform use, event participation, third-party services, or interruption of access. Nothing in these terms excludes liability that cannot legally be excluded.',
  },
]

export default function TermsPage() {
  return (
    <InfoPageShell
      eyebrow="Legal"
      title="Terms & Conditions"
      intro="These terms set expectations for using HACKFINITY, participating in events, and keeping the platform fair and safe for everyone."
    >
      <p className="text-sm text-muted-foreground">Last updated: December 20, 2026</p>
      <div className="flex flex-col gap-7">
        {sections.map(({ title, body }) => (
          <section key={title} aria-labelledby={`terms-${title.replaceAll(' ', '-').toLowerCase()}`} className="flex flex-col gap-3">
            <h2 id={`terms-${title.replaceAll(' ', '-').toLowerCase()}`} className="font-display text-xl font-semibold">{title}</h2>
            <p className="leading-relaxed text-muted-foreground">{body}</p>
          </section>
        ))}
      </div>
      <p className="leading-relaxed text-muted-foreground">Questions about these terms? <Link href="/contact" className="font-medium text-accent underline underline-offset-4">Contact support</Link> or email <a href="mailto:infinitycoders1@gmail.com" className="font-medium text-accent underline underline-offset-4">infinitycoders1@gmail.com</a>.</p>
    </InfoPageShell>
  )
}
