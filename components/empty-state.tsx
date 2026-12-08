import Link from 'next/link'

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string
  description: string
  actionHref?: string
  actionLabel?: string
}) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-border bg-card/50 p-8">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">{description}</p>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="mt-2 text-sm font-medium text-accent underline underline-offset-4 hover:text-accent/80"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  )
}
