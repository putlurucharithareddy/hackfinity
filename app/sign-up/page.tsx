import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { SignUpForm } from '@/components/sign-up-form'
import { getCurrentUserProfile } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Create an account',
}

export default async function SignUpPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const session = await getCurrentUserProfile()
  if (session) redirect('/dashboard')

  const { type } = await searchParams

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-4 py-16 sm:px-6">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-bold tracking-tight">Create your account</h1>
        <p className="text-muted-foreground">Use a real email address. You will confirm it before you can register or submit events.</p>
      </header>
      <SignUpForm initialType={type === 'organizer' ? 'organizer' : 'student'} />
    </section>
  )
}
