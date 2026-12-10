import { redirect } from 'next/navigation'
import { getCurrentUserProfile } from '@/lib/data'

export const SUPER_ADMIN_LOGIN_PATH = '/super-admin/login'

export async function requireSuperAdmin() {
  const session = await getCurrentUserProfile()
  if (!session) redirect(SUPER_ADMIN_LOGIN_PATH)
  if (session.profile?.role !== 'super_admin') redirect(`${SUPER_ADMIN_LOGIN_PATH}?error=forbidden`)
  return session
}
