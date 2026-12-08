'use client'

import { useFormStatus } from 'react-dom'
import { primarySubmitClass } from '@/components/form-controls'

export function SubmitButton({
  children,
  pendingLabel,
  className = primarySubmitClass,
}: {
  children: string
  pendingLabel: string
  className?: string
}) {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending} aria-disabled={pending} className={className}>
      {pending ? pendingLabel : children}
    </button>
  )
}
