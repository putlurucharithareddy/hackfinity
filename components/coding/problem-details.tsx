'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { DifficultyPill, SolvedBadge, TopicChip } from '@/components/coding/challenge-badges'
import { useCodingProgress } from '@/components/coding/coding-progress'
import { cn } from '@/lib/utils'
import type { CodingChallenge } from '@/lib/coding-challenges'

export function ProblemDetails({
  challenge,
  number,
  className,
}: {
  challenge: CodingChallenge
  number: number
  className?: string
}) {
  const { solvedIds } = useCodingProgress()
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const solved = solvedIds.has(challenge.id)

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current)
    }
  }, [])

  async function copyExample(index: number, input: string, output: string) {
    try {
      await navigator.clipboard.writeText(`Input:\n${input}\n\nOutput:\n${output}`)
      setCopiedIndex(index)
      if (copyTimer.current) clearTimeout(copyTimer.current)
      copyTimer.current = setTimeout(() => setCopiedIndex(null), 1600)
    } catch {
      // Clipboard access can be blocked; the example stays selectable by hand.
    }
  }

  return (
    <article className={cn('min-w-0', className)} aria-label={`Problem details for ${challenge.title}`}>
      <header className="border-b border-border px-5 py-5 sm:px-6 sm:py-6">
        <div className="flex flex-wrap items-center gap-2">
          <DifficultyPill difficulty={challenge.difficulty} />
          <TopicChip>{challenge.topicGroup}</TopicChip>
          <span className="font-mono text-xs text-muted-foreground">Problem #{number}</span>
          {solved && <SolvedBadge />}
        </div>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-balance text-foreground sm:text-[1.75rem]">
          {challenge.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">{challenge.description}</p>
      </header>

      <div className="flex flex-col gap-7 px-5 py-5 sm:px-6 sm:py-6">
        <section aria-labelledby="format-heading" className="flex flex-col gap-3">
          <h3 id="format-heading" className="font-display text-sm font-semibold tracking-[0.12em] text-foreground uppercase">
            Input &amp; output
          </h3>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-border bg-background/50 p-3.5">
              <dt className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">Input format</dt>
              <dd className="text-sm leading-relaxed text-foreground/90">{challenge.inputFormat}</dd>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-border bg-background/50 p-3.5">
              <dt className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">Output format</dt>
              <dd className="text-sm leading-relaxed text-foreground/90">{challenge.outputFormat}</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="constraints-heading" className="flex flex-col gap-2.5">
          <h3 id="constraints-heading" className="font-display text-sm font-semibold tracking-[0.12em] text-foreground uppercase">
            Constraints
          </h3>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
            {challenge.constraints.map((constraint) => (
              <li key={constraint}>{constraint}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="examples-heading" className="flex flex-col gap-3">
          <h3 id="examples-heading" className="font-display text-sm font-semibold tracking-[0.12em] text-foreground uppercase">
            Sample test cases
          </h3>
          <div className="flex flex-col gap-3">
            {challenge.examples.map((example, index) => {
              const copied = copiedIndex === index
              return (
                <div key={`${index}-${example.input}`} className="overflow-hidden rounded-xl border border-border bg-background/60">
                  <div className="flex items-center justify-between gap-3 border-b border-border/70 px-3.5 py-2">
                    <span className="text-xs font-semibold text-foreground">Example {index + 1}</span>
                    <button
                      type="button"
                      onClick={() => void copyExample(index, example.input, example.output)}
                      className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      aria-label={`Copy example ${index + 1}`}
                    >
                      {copied ? (
                        <Check aria-hidden="true" className="size-3.5 text-success" />
                      ) : (
                        <Copy aria-hidden="true" className="size-3.5" />
                      )}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="flex flex-col gap-3 px-3.5 py-3">
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">Input</span>
                      <pre className="overflow-x-auto rounded-lg border border-border/70 bg-card px-3 py-2 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
                        {example.input}
                      </pre>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">Output</span>
                      <pre className="overflow-x-auto rounded-lg border border-border/70 bg-card px-3 py-2 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
                        {example.output}
                      </pre>
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">{example.explanation}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </article>
  )
}
