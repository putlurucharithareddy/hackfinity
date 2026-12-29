import type { CodingChallenge } from '@/lib/coding-challenges'

const difficultyDotClass: Record<CodingChallenge['difficulty'], string> = {
  Beginner: 'bg-accent',
  Intermediate: 'bg-primary',
  Advanced: 'bg-foreground',
}

export function ProblemBrief({
  challenges,
  activeChallenge,
  onSelect,
  disabled,
}: {
  challenges: CodingChallenge[]
  activeChallenge: CodingChallenge
  onSelect: (id: string) => void
  disabled: boolean
}) {
  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div role="group" aria-label="Choose a coding challenge" className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
        {challenges.map((challenge) => {
          const isActive = challenge.id === activeChallenge.id
          return (
            <button
              key={challenge.id}
              type="button"
              aria-pressed={isActive}
              disabled={disabled}
              onClick={() => onSelect(challenge.id)}
              className={`flex flex-col gap-1.5 rounded-2xl border px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60 ${
                isActive
                  ? 'border-primary/60 bg-primary/10'
                  : 'border-border bg-card hover:border-primary/40 hover:bg-secondary/60'
              }`}
            >
              <span className="font-display text-base font-semibold tracking-tight text-foreground">{challenge.title}</span>
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className={`size-1.5 rounded-full ${difficultyDotClass[challenge.difficulty]}`} />
                  {challenge.difficulty}
                </span>
                <span aria-hidden="true">·</span>
                <span>{challenge.topic}</span>
              </span>
            </button>
          )
        })}
      </div>

      <article
        aria-labelledby="active-challenge-title"
        className="flex min-w-0 flex-col gap-6 rounded-3xl border border-border bg-card p-5 sm:p-6"
      >
        <header className="flex flex-col gap-3">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent uppercase">
            {activeChallenge.difficulty} / {activeChallenge.topic}
          </p>
          <h2 id="active-challenge-title" className="font-display text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            {activeChallenge.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{activeChallenge.description}</p>
        </header>

        <dl className="grid gap-4 border-y border-border py-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <dt className="text-xs font-semibold tracking-[0.12em] text-foreground uppercase">Input</dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">{activeChallenge.inputFormat}</dd>
          </div>
          <div className="flex flex-col gap-1.5">
            <dt className="text-xs font-semibold tracking-[0.12em] text-foreground uppercase">Output</dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">{activeChallenge.outputFormat}</dd>
          </div>
        </dl>

        <section aria-labelledby="examples-heading" className="flex flex-col gap-3">
          <h3 id="examples-heading" className="font-display text-lg font-semibold">
            Examples
          </h3>
          <div className="flex flex-col gap-3">
            {activeChallenge.examples.map((example, index) => (
              <div key={example.input} className="rounded-2xl border border-border bg-background/60 p-4">
                <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">Example {index + 1}</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="text-xs font-medium text-muted-foreground">Input</span>
                    <pre className="overflow-x-auto rounded-lg border border-border bg-card px-3 py-2 font-mono text-xs leading-relaxed text-foreground">
                      {example.input}
                    </pre>
                  </div>
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="text-xs font-medium text-muted-foreground">Output</span>
                    <pre className="overflow-x-auto rounded-lg border border-border bg-card px-3 py-2 font-mono text-xs leading-relaxed text-foreground">
                      {example.output}
                    </pre>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{example.explanation}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="constraints-heading" className="flex flex-col gap-2.5">
          <h3 id="constraints-heading" className="font-display text-lg font-semibold">
            Constraints
          </h3>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-accent">
            {activeChallenge.constraints.map((constraint) => (
              <li key={constraint}>{constraint}</li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  )
}
