'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, useTransition } from 'react'
import { startAptitudeTest, submitAptitudeTest, type AptitudeCategory, type AptitudeDifficulty, type AptitudeResult, type AptitudeTest } from '@/app/aptitude-test/actions'

const categories: { id: AptitudeCategory; title: string; detail: string; mark: string }[] = [
  { id: 'quantitative', title: 'Quantitative Aptitude', detail: 'Numbers, ratios and applied maths', mark: 'Q' },
  { id: 'logical', title: 'Logical Reasoning', detail: 'Patterns, deduction and sequences', mark: 'L' },
  { id: 'verbal', title: 'Verbal Ability', detail: 'Language, grammar and comprehension', mark: 'V' },
  { id: 'technical', title: 'Technical / CS Fundamentals', detail: 'Core computing concepts', mark: 'T' },
  { id: 'combined', title: 'Combined Mock Test', detail: 'A mixed set across every discipline', mark: 'H' },
]

const formatTime = (seconds: number) => `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`

export function AptitudeTestRunner({ isStudent }: { isStudent: boolean }) {
  const [category, setCategory] = useState<AptitudeCategory>('combined')
  const [difficulty, setDifficulty] = useState<AptitudeDifficulty>('any')
  const [questionCount, setQuestionCount] = useState(10)
  const [test, setTest] = useState<AptitudeTest | null>(null)
  const [result, setResult] = useState<AptitudeResult | null>(null)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [currentIndex, setCurrentIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()
  const submittingRef = useRef(false)

  const beginTest = () => {
    setError('')
    startTransition(async () => {
      const response = await startAptitudeTest({ category, difficulty, questionCount })
      if (response.error) return setError(response.error)
      if (!response.data) return setError('Could not start the test. Please try again.')
      setTest(response.data)
      setResult(null)
      setAnswers({})
      setCurrentIndex(0)
      setSecondsLeft(response.data.timeLimitSeconds)
      submittingRef.current = false
    })
  }

  const submitTest = () => {
    if (!test || submittingRef.current) return
    submittingRef.current = true
    setError('')
    startTransition(async () => {
      const response = await submitAptitudeTest({ attemptId: test.attemptId, answers })
      if (response.error) {
        setError(response.error)
        submittingRef.current = false
        return
      }
      if (response.data) {
        setResult(response.data)
        setTest(null)
      }
    })
  }

  useEffect(() => {
    if (!test || result || isPending) return
    const timer = window.setInterval(() => setSecondsLeft((remaining) => Math.max(remaining - 1, 0)), 1000)
    return () => window.clearInterval(timer)
  }, [test, result, isPending])

  useEffect(() => {
    if (test && secondsLeft === 0 && !isPending) submitTest()
  }, [secondsLeft, test, isPending])

  const reset = () => {
    setTest(null)
    setResult(null)
    setAnswers({})
    setCurrentIndex(0)
    setError('')
    submittingRef.current = false
  }

  if (result) {
    const minutes = Math.floor(result.timeTakenSeconds / 60)
    const seconds = result.timeTakenSeconds % 60
    return (
      <section className="flex flex-col gap-8" aria-labelledby="results-heading">
        <header className="flex flex-col gap-3 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">Attempt complete</p>
            <h2 id="results-heading" className="font-display text-3xl font-bold">Your results</h2>
            <p className="text-muted-foreground">A clear look at what you know and what to revisit.</p>
          </div>
          <button type="button" onClick={reset} className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90">Retake test</button>
        </header>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-5"><span className="text-sm text-muted-foreground">Score</span><strong className="font-display text-3xl">{result.score}<span className="text-lg text-muted-foreground"> / {result.total}</span></strong></div>
          <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-5"><span className="text-sm text-muted-foreground">Accuracy</span><strong className="font-display text-3xl">{Number(result.percentage).toFixed(0)}%</strong></div>
          <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-5"><span className="text-sm text-muted-foreground">Time taken</span><strong className="font-display text-3xl">{minutes}:{seconds.toString().padStart(2, '0')}</strong></div>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="font-display text-xl font-semibold">Answer review</h3>
          {result.review.map((item, index) => (
            <article key={item.id} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
              <div className="flex items-start gap-4"><span className="font-mono text-sm text-accent">{String(index + 1).padStart(2, '0')}</span><h4 className="font-medium leading-relaxed">{item.prompt}</h4></div>
              <div className="grid gap-2 sm:grid-cols-2">{item.options.map((option, optionIndex) => {
                const isCorrect = optionIndex === item.correctOption
                const isSelected = optionIndex === item.selectedOption
                return <div key={option} className={`rounded-xl border px-4 py-3 text-sm ${isCorrect ? 'border-accent/60 bg-accent/10 text-foreground' : isSelected ? 'border-destructive/60 bg-destructive/10 text-foreground' : 'border-border text-muted-foreground'}`}><span className="mr-2 font-mono text-xs">{String.fromCharCode(65 + optionIndex)}</span>{option}{isCorrect ? <span className="ml-2 text-accent">Correct</span> : isSelected ? <span className="ml-2 text-destructive">Your answer</span> : null}</div>
              })}</div>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.explanation}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  if (test) {
    const question = test.questions[currentIndex]
    const answeredCount = Object.keys(answers).length
    return (
      <section className="flex flex-col gap-6" aria-labelledby="quiz-heading">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <div><p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Question {currentIndex + 1} of {test.questions.length}</p><h2 id="quiz-heading" className="mt-2 font-display text-2xl font-bold">{categories.find((item) => item.id === category)?.title}</h2></div>
          <div className={`rounded-xl border px-4 py-2 font-mono text-lg tabular-nums ${secondsLeft <= 30 ? 'border-destructive/60 text-destructive' : 'border-border text-foreground'}`} aria-live="polite" aria-label={`Time remaining ${formatTime(secondsLeft)}`}>{formatTime(secondsLeft)}</div>
        </div>
        <div className="flex flex-wrap items-center gap-2" aria-label="Question navigator">{test.questions.map((item, index) => <button key={item.id} type="button" aria-label={`Go to question ${index + 1}${answers[item.id] !== undefined ? ', answered' : ', unanswered'}`} aria-current={index === currentIndex ? 'step' : undefined} onClick={() => setCurrentIndex(index)} className={`grid size-10 place-items-center rounded-lg border font-mono text-sm ${index === currentIndex ? 'border-primary bg-primary text-primary-foreground' : answers[item.id] !== undefined ? 'border-accent/50 bg-accent/10 text-foreground' : 'border-border text-muted-foreground'}`}>{index + 1}</button>)}</div>
        <article className="flex min-h-80 flex-col gap-7 rounded-2xl border border-border bg-card p-5 sm:p-8">
          <div className="flex flex-wrap gap-2"><span className="rounded-full border border-primary/40 px-3 py-1 text-xs font-medium text-primary">{question.category}</span><span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">{question.difficulty}</span></div>
          <h3 className="max-w-3xl font-display text-xl font-semibold leading-relaxed sm:text-2xl">{question.prompt}</h3>
          <div className="grid gap-3 sm:grid-cols-2">{question.options.map((option, index) => <button key={option} type="button" aria-pressed={answers[question.id] === index} onClick={() => setAnswers((current) => ({ ...current, [question.id]: index }))} className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${answers[question.id] === index ? 'border-primary bg-primary/10 text-foreground' : 'border-border bg-background hover:border-primary/60'}`}><span className="grid size-8 shrink-0 place-items-center rounded-lg border border-border font-mono text-xs">{String.fromCharCode(65 + index)}</span><span className="leading-relaxed">{option}</span></button>)}</div>
        </article>
        {error && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">{error}</p>}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">{answeredCount} of {test.questions.length} answered</p>
          <div className="flex flex-wrap gap-2"><button type="button" disabled={currentIndex === 0 || isPending} onClick={() => setCurrentIndex((index) => index - 1)} className="h-11 rounded-full border border-border px-5 text-sm font-medium disabled:opacity-40">Previous</button>{currentIndex < test.questions.length - 1 ? <button type="button" onClick={() => setCurrentIndex((index) => index + 1)} className="h-11 rounded-full border border-border px-5 text-sm font-medium hover:bg-secondary">Next</button> : null}<button type="button" disabled={isPending} onClick={submitTest} className="h-11 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground disabled:opacity-50">{isPending ? 'Submitting…' : 'Submit test'}</button></div>
        </div>
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-8" aria-labelledby="mode-heading">
      <div className="flex flex-col gap-3"><p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">Choose your track</p><h2 id="mode-heading" className="font-display text-2xl font-bold">Pick a test mode</h2><p className="max-w-2xl leading-relaxed text-muted-foreground">Practice one discipline or take a balanced mock test. Every attempt is timed and scored on the server.</p></div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{categories.map((item) => <button key={item.id} type="button" aria-pressed={category === item.id} onClick={() => setCategory(item.id)} className={`flex min-h-36 flex-col items-start gap-4 rounded-2xl border p-5 text-left transition-colors ${category === item.id ? 'border-primary bg-primary/10' : 'border-border bg-card hover:border-primary/50'}`}><span className="grid size-9 place-items-center rounded-lg border border-primary/40 font-mono text-sm text-primary">{item.mark}</span><span className="flex flex-col gap-1"><strong className="font-display text-base">{item.title}</strong><span className="text-sm leading-relaxed text-muted-foreground">{item.detail}</span></span></button>)}</div>
      <div className="grid gap-5 rounded-2xl border border-border bg-card p-5 sm:grid-cols-3 sm:p-6">
        <label className="flex flex-col gap-2 text-sm font-medium">Difficulty<select value={difficulty} onChange={(event) => setDifficulty(event.target.value as AptitudeDifficulty)} className="h-11 rounded-xl border border-input bg-background px-3 text-foreground"><option value="any">Any difficulty</option><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label>
        <label className="flex flex-col gap-2 text-sm font-medium">Questions<select value={questionCount} onChange={(event) => setQuestionCount(Number(event.target.value))} className="h-11 rounded-xl border border-input bg-background px-3 text-foreground"><option value={5}>5 questions</option><option value={10}>10 questions</option><option value={15}>15 questions</option><option value={20}>20 questions</option></select></label>
        <div className="flex items-end"><button type="button" disabled={!isStudent || isPending} onClick={beginTest} className="h-11 w-full rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50">{isPending ? 'Preparing test…' : 'Start test'}</button></div>
      </div>
      {!isStudent && <p className="text-sm text-muted-foreground">Sign in with a student account to start and save attempts. <Link href="/login" className="font-medium text-primary underline-offset-4 hover:underline">Log in</Link></p>}
      {error && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">{error}</p>}
    </section>
  )
}
