import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Check your email',
}

export default async function SignUpSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>
}) {
  const { type } = await searchParams
  const isOrganizer = type === 'organizer'

  return (
    <section className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-6 px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-bold tracking-tight">Check your email</h1>
      <p className="leading-relaxed text-muted-foreground">
        We sent a confirmation link. Open it to activate your account and continue to your dashboard.
        {isOrganizer
          ? ' Organizer accounts also need admin approval before you can publish events.'
          : ' You can register for events as soon as your email is confirmed.'}
      </p>
      <Link href="/login" className="text-sm font-medium text-accent underline underline-offset-4 hover:text-accent/80">
        Go to log in
      </Link>
    </section>
  )
}
