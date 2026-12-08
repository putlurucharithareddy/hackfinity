import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { LoginForm } from '@/components/login-form'
import { getCurrentUserProfile } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Log in',
}

const CONFIRMATION_NOTICE = 'Your email is confirmed or the link has expired. Log in, or request a new link by signing up again.'

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const session = await getCurrentUserProfile()
  if (session) redirect('/dashboard')

  const { error } = await searchParams

  return (
    <section className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-8 px-4 py-16 sm:px-6">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-bold tracking-tight">Log in</h1>
        <p className="text-muted-foreground">Pick up your registrations and manage your events.</p>
      </header>
      <LoginForm notice={error === 'confirmation' ? CONFIRMATION_NOTICE : undefined} />
    </section>
  )
}
