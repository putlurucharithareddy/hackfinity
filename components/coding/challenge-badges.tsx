import { CircleCheck } from 'lucide-react'
import type { CodingDifficulty } from '@/lib/coding-challenges'

const difficultyStyles: Record<CodingDifficulty, string> = {
  Beginner: 'border-success/35 bg-success/10 text-success',
  Intermediate: 'border-warning/35 bg-warning/10 text-warning',
  Advanced: 'border-destructive/40 bg-destructive/10 text-destructive',
}

export function DifficultyPill({ difficulty }: { difficulty: CodingDifficulty }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${difficultyStyles[difficulty]}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {difficulty}
    </span>
  )
}

export function TopicChip({ children }: { children: string }) {
  return (
    <span className="inline-flex max-w-full items-center truncate rounded-md border border-border bg-secondary/70 px-2 py-0.5 text-xs text-muted-foreground">
      {children}
    </span>
  )
}

export function SolvedBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-success/35 bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
      <CircleCheck aria-hidden="true" className="size-3.5" />
      Solved
    </span>
  )
}
