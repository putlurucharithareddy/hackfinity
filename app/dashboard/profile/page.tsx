import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { ProfileEditor } from '@/components/dashboard/profile-editor'
import { getCurrentUserProfile } from '@/lib/data'

export const metadata: Metadata = { title: 'Profile' }

export default async function DashboardProfilePage() {
  const session = await getCurrentUserProfile()
  if (!session) redirect('/login')

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <p className="text-sm font-medium capitalize text-primary">{session.profile?.role?.replaceAll('_', ' ') ?? 'Student'} account</p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">Your profile</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">Manage the details used across your HACKFINITY account.</p>
      </header>
      <ProfileEditor profile={session.profile} email={session.user.email ?? ''} />
    </div>
  )
}
