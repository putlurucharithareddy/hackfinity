import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { NotificationPreferences, PasswordForm, SignOutForm } from '@/components/dashboard/settings-forms'
import { getCurrentUserProfile } from '@/lib/data'

export const metadata: Metadata = { title: 'Settings' }

export default async function DashboardSettingsPage() {
  const session = await getCurrentUserProfile()
  if (!session) redirect('/login')
  const profile = session.profile

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <p className="text-sm font-medium capitalize text-primary">{profile?.role?.replaceAll('_', ' ') ?? 'Student'} account</p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">Settings</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">Manage notifications, password security, and your current session.</p>
      </header>
      <NotificationPreferences
        emailNotifications={profile?.email_notifications ?? true}
        eventNotifications={profile?.event_notifications ?? true}
      />
      <PasswordForm />
      <SignOutForm />
    </div>
  )
}
