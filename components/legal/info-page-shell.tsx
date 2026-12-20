import type { ReactNode } from 'react'

export function InfoPageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="flex max-w-3xl flex-col gap-4">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">{eyebrow}</p>
        <h1 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h1>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>
      </header>
      <div className="flex flex-col gap-8">{children}</div>
    </div>
  )
}
