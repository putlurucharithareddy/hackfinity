import type { Metadata } from 'next'
import Link from 'next/link'
import { InfoPageShell } from '@/components/legal/info-page-shell'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How HACKFINITY collects, uses, protects, and manages your personal information.',
  alternates: { canonical: '/privacy-policy' },
  openGraph: {
    type: 'website',
    title: 'HACKFINITY Privacy Policy',
    description: 'How HACKFINITY collects, uses, protects, and manages your personal information.',
    url: '/privacy-policy',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/og', width: 1200, height: 630, alt: 'HACKFINITY Privacy Policy' }],
  },
}

const sections = [
  {
    title: 'Information we collect',
    paragraphs: [
      'When you create an account, we may collect your name, email address, mobile number, account role, and profile details such as your college or organization.',
      'When you register for an event, we may collect team names and member details you provide. When you use aptitude tests or coding challenges, we may process your answers, attempts, submissions, scores, and related activity needed to operate those features.',
    ],
  },
  {
    title: 'How we use information',
    paragraphs: [
      'We use information to create and maintain accounts, provide event registration and learning features, evaluate submissions, communicate important service updates, prevent misuse, and support platform safety and administration.',
    ],
  },
  {
    title: 'Data storage & security',
    paragraphs: [
      'Account and platform data is stored using the services configured for HACKFINITY. We use access controls and reasonable technical and organizational safeguards designed to protect information. No internet transmission or storage system can be guaranteed completely secure.',
      'We retain information for as long as needed to operate the platform, meet legitimate operational requirements, resolve disputes, and comply with applicable obligations. Retention periods may vary by data type.',
    ],
  },
  {
    title: 'Third-party services',
    paragraphs: [
      'Some features may rely on third-party providers for authentication, database hosting, analytics, email delivery, or code execution. Those providers process information as needed to deliver their services and are subject to their own terms and privacy practices. We do not control third-party services.',
    ],
  },
  {
    title: 'Your choices and rights',
    paragraphs: [
      'You can review and edit profile details through the account settings available to you. You may also request access to or deletion of your personal data by emailing us. We may need to retain limited information where required for security, legal, or operational reasons.',
    ],
  },
  {
    title: 'Cookies and session data',
    paragraphs: [
      'HACKFINITY may use essential cookies or similar browser storage to keep you signed in, protect sessions, and support core site functionality. Blocking these may prevent some account features from working. Any optional analytics or preference storage will depend on the services enabled for the platform.',
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <InfoPageShell
      eyebrow="Legal"
      title="Privacy Policy"
      intro="This policy explains what information HACKFINITY may collect and how it is used when you visit the platform or participate in its events and learning features."
    >
      <p className="text-sm text-muted-foreground">Last updated: December 20, 2026</p>
      <div className="flex flex-col gap-7">
        {sections.map(({ title, paragraphs }) => (
          <section key={title} aria-labelledby={`privacy-${title.replaceAll(' ', '-').toLowerCase()}`} className="flex flex-col gap-3">
            <h2 id={`privacy-${title.replaceAll(' ', '-').toLowerCase()}`} className="font-display text-xl font-semibold">{title}</h2>
            {paragraphs.map((paragraph) => <p key={paragraph} className="leading-relaxed text-muted-foreground">{paragraph}</p>)}
          </section>
        ))}
      </div>
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <h2 className="font-display text-xl font-semibold">Privacy requests</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">For questions, profile data requests, or deletion requests, email <a className="font-medium text-accent underline underline-offset-4" href="mailto:infinitycoders1@gmail.com">infinitycoders1@gmail.com</a>.</p>
      </section>
      <p className="text-sm text-muted-foreground">See also our <Link href="/terms" className="text-accent underline underline-offset-4">Terms & Conditions</Link>.</p>
    </InfoPageShell>
  )
}
