import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { DashboardNavigation } from '@/components/dashboard/dashboard-navigation'
import { getCurrentUserProfile } from '@/lib/data'

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await getCurrentUserProfile()
  if (!session) redirect('/login')

  return (
    <DashboardNavigation role={session.profile?.role ?? 'student'}>
      {children}
    </DashboardNavigation>
  )
}
