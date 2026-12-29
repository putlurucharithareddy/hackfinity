import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { CodingProgressProvider } from '@/components/coding/coding-progress'
import { DashboardMenuProvider } from '@/components/dashboard/dashboard-menu-context'
import { LoadingScreenProvider } from '@/components/loading-screen'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavbar } from '@/components/site-navbar'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.hackfinity.infinitycoders-ai.cv/'),
  title: {
    default: 'HACKFINITY — Hack Beyond Limits. Create Beyond Imagination.',
    template: '%s | HACKFINITY',
  },
  description:
    'Discover hackathons, 17 sectors, 51 problem statements, coding challenges, and aptitude tests. Built by INFINITY CODERS.',
  openGraph: {
    type: 'website',
    siteName: 'HACKFINITY',
    title: 'HACKFINITY — Hack Beyond Limits. Create Beyond Imagination.',
    description:
      'Discover hackathons, 17 sectors, 51 problem statements, coding challenges, and aptitude tests. Built by INFINITY CODERS.',
    url: '/',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/og', width: 1200, height: 630, alt: 'HACKFINITY — Hack Beyond Limits. Create Beyond Imagination.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HACKFINITY — Hack Beyond Limits. Create Beyond Imagination.',
    description:
      'Discover hackathons, 17 sectors, 51 problem statements, coding challenges, and aptitude tests. Built by INFINITY CODERS.',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/og', alt: 'HACKFINITY — Hack Beyond Limits. Create Beyond Imagination.' }],
  },
  robots: { index: true, follow: true },
  generator: 'v0.app',
  icons: {
    icon: [{ url: '/infinity-mark.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#07060f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark bg-background ${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground antialiased">
        <LoadingScreenProvider>
          <DashboardMenuProvider>
            <CodingProgressProvider>
              <a
                href="#main"
                className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
              >
                Skip to content
              </a>
              <SiteNavbar />
              <main id="main" className="flex flex-1 flex-col">
                {children}
              </main>
              <SiteFooter />
              {process.env.NODE_ENV === 'production' && <Analytics />}
            </CodingProgressProvider>
          </DashboardMenuProvider>
        </LoadingScreenProvider>
      </body>
    </html>
  )
}
