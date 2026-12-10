import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { SuperAdminLoginForm } from '@/components/super-admin/super-admin-login-form'
import { getCurrentUserProfile } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Super admin sign in',
  robots: { index: false, follow: false },
}

const FORBIDDEN_NOTICE = 'This account does not have super admin access.'

export default async function SuperAdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const session = await getCurrentUserProfile()
  if (session?.profile?.role === 'super_admin') redirect('/super-admin/dashboard')

  const { error } = await searchParams

  return (
    <section className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-8 px-4 py-16 sm:px-6">
      <header className="flex flex-col gap-2">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Restricted area</p>
        <h1 className="font-display text-3xl font-bold tracking-tight">Super admin sign in</h1>
        <p className="text-muted-foreground">Only super admin accounts can review organizers and events.</p>
      </header>
      <SuperAdminLoginForm notice={error === 'forbidden' ? FORBIDDEN_NOTICE : undefined} />
    </section>
  )
}
