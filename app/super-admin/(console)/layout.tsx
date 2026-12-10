import type { ReactNode } from 'react'
import { requireSuperAdmin } from '@/lib/super-admin'

export default async function SuperAdminConsoleLayout({ children }: { children: ReactNode }) {
  await requireSuperAdmin()
  return children
}
