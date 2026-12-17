import Link from 'next/link'
import type { AptitudeResult, AptitudeTestType } from '@/app/aptitude-test/actions'

const sectionNames: Record<string, string> = {
  quantitative: 'Quantitative aptitude',
  logical: 'Logical reasoning',
  verbal: 'Verbal ability',
  technical: 'Technical / CS fundamentals',
  full: 'Full aptitude assessment',
}

const difficultyNames: Record<string, string> = {
  easy: 'Beginner',
  medium: 'Intermediate',
  hard: 'Advanced',
}

const formatDuration = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

export function AptitudeResultView({ result }: { result: AptitudeResult }) {
  const unanswered = result.review.filter((question) => question.selectedOption === null).length
  const incorrect = result.total - result.score - unanswered
  const sectionTitle = sectionNames[result.testType]

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-4 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Test complete · {sectionTitle}</p>
          <h2 className="font-display text-3xl font-bold">Your results</h2>
          <p className="text-muted-foreground">Your score and answer review are saved to your dashboard.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/aptitude-test" className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-medium hover:border-primary/50">All tests</Link>
          <Link href={`/aptitude-test/${result.testType as AptitudeTestType}`} className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Retake this test</Link>
        </div>
      </header>

      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-5"><dt className="text-sm text-muted-foreground">Score</dt><dd className="font-display text-3xl font-bold">{result.score}<span className="text-lg text-muted-foreground"> / {result.total}</span></dd></div>
        <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-5"><dt className="text-sm text-muted-foreground">Accuracy</dt><dd className="font-display text-3xl font-bold">{Number(result.percentage).toFixed(0)}%</dd></div>
        <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-5"><dt className="text-sm text-muted-foreground">Time used</dt><dd className="font-display text-3xl font-bold">{formatDuration(result.timeTakenSeconds)}<span className="ml-2 text-sm font-normal text-muted-foreground">of {formatDuration(result.timeLimitSeconds)}</span></dd></div>
        <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-5"><dt className="text-sm text-muted-foreground">Unanswered</dt><dd className="font-display text-3xl font-bold">{unanswered}<span className="text-lg text-muted-foreground"> / {result.total}</span></dd></div>
      </dl>

      <section className="flex flex-col gap-4" aria-labelledby="difficulty-scores-heading">
        <div><h3 id="difficulty-scores-heading" className="font-display text-xl font-semibold">Difficulty breakdown</h3><p className="mt-1 text-sm text-muted-foreground">See how your answers were distributed across the three levels.</p></div>
        <div className="grid gap-3 sm:grid-cols-3">
          {(['easy', 'medium', 'hard'] as const).map((difficulty) => {
            const questions = result.review.filter((question) => question.difficulty === difficulty)
            const score = questions.filter((question) => question.isCorrect).length
            return <div key={difficulty} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5"><div className="flex items-center justify-between gap-3"><h4 className="font-semibold">{difficultyNames[difficulty]}</h4><span className="font-mono text-sm">{score} / {questions.length}</span></div><p className="text-xs text-muted-foreground">{questions.length} questions</p><div className="h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary" style={{ width: `${questions.length ? (score / questions.length) * 100 : 0}%` }} /></div></div>
          })}
        </div>
      </section>

      {result.testType === 'full' && <section className="flex flex-col gap-4" aria-labelledby="section-scores-heading">
        <div><h3 id="section-scores-heading" className="font-display text-xl font-semibold">Section scores</h3><p className="mt-1 text-sm text-muted-foreground">Correct answers across each part of the full test.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">
          {(['quantitative', 'logical', 'verbal', 'technical'] as const).map((category) => {
            const questions = result.review.filter((question) => question.category === category)
            const score = questions.filter((question) => question.isCorrect).length
            return <div key={category} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5"><div className="flex items-center justify-between gap-3"><h4 className="font-semibold">{sectionNames[category]}</h4><span className="font-mono text-sm">{score} / {questions.length}</span></div><div className="h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary" style={{ width: `${questions.length ? (score / questions.length) * 100 : 0}%` }} /></div></div>
          })}
        </div>
      </section>}

      <section className="flex flex-col gap-4" aria-labelledby="answer-review-heading">
        <div><h3 id="answer-review-heading" className="font-display text-xl font-semibold">Answer review</h3><p className="mt-1 text-sm text-muted-foreground">{incorrect} incorrect · {unanswered} unanswered · {result.score} correct</p></div>
        <div className="flex flex-col gap-2">
          {result.review.map((item, index) => (
            <details key={item.id} className="group rounded-2xl border border-border bg-card">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-2 p-4 marker:hidden sm:px-5">
                <span className="font-mono text-xs text-muted-foreground">Q{String(index + 1).padStart(2, '0')}</span>
                <span className="min-w-0 flex-1 text-sm font-medium leading-relaxed">{item.prompt}</span>
                <span className={`rounded-full border px-2.5 py-1 text-xs ${item.isCorrect ? 'border-primary/50 bg-primary/10 text-primary' : 'border-destructive/40 bg-destructive/10 text-destructive'}`}>{item.isCorrect ? 'Correct' : item.selectedOption === null ? 'Unanswered' : 'Review'}</span>
                <span className="text-xs text-muted-foreground">{difficultyNames[item.difficulty]}</span>
              </summary>
              <div className="flex flex-col gap-4 border-t border-border p-4 sm:px-5">
                <div className="grid gap-2 sm:grid-cols-2">
                  {item.options.map((option, optionIndex) => {
                    const isCorrect = optionIndex === item.correctOption
                    const isSelected = optionIndex === item.selectedOption
                    return <div key={`${item.id}-${optionIndex}`} className={`rounded-xl border px-4 py-3 text-sm ${isCorrect ? 'border-primary/50 bg-primary/10 text-foreground' : isSelected ? 'border-destructive/50 bg-destructive/10 text-foreground' : 'border-border text-muted-foreground'}`}><span className="mr-2 font-mono text-xs">{String.fromCharCode(65 + optionIndex)}</span>{option}{isCorrect ? <span className="ml-2 text-primary">Correct answer</span> : isSelected ? <span className="ml-2 text-destructive">Your answer</span> : null}</div>
                  })}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.explanation}</p>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
