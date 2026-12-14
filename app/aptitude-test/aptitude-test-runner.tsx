'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, useTransition } from 'react'
import {
  saveAptitudeProgress,
  startAptitudeTest,
  submitAptitudeTest,
  type AptitudeCategory,
  type AptitudeDifficulty,
  type AptitudeResult,
  type AptitudeTest,
} from '@/app/aptitude-test/actions'

const sections: { id: AptitudeCategory; title: string; shortTitle: string; detail: string }[] = [
  { id: 'quantitative', title: 'Quantitative aptitude', shortTitle: 'Quantitative', detail: 'Percentages, ratios, arithmetic and applied maths' },
  { id: 'logical', title: 'Logical reasoning', shortTitle: 'Logical', detail: 'Sequences, deduction, patterns and relationships' },
  { id: 'verbal', title: 'Verbal ability', shortTitle: 'Verbal', detail: 'Vocabulary, grammar and language use' },
  { id: 'technical', title: 'Technical / CS fundamentals', shortTitle: 'Technical', detail: 'Programming, data structures and computing concepts' },
]

const difficultyTitles: Record<AptitudeDifficulty, string> = {
  easy: 'Beginner',
  medium: 'Intermediate',
  hard: 'Advanced',
}

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`

const secondsUntil = (expiresAt: string) => Math.max(0, Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 1000))

function getBreakdown(result: AptitudeResult, key: 'category' | 'difficulty') {
  const entries = key === 'category'
    ? sections.map((section) => ({ id: section.id, label: section.shortTitle }))
    : (['easy', 'medium', 'hard'] as AptitudeDifficulty[]).map((difficulty) => ({ id: difficulty, label: difficultyTitles[difficulty] }))

  return entries.map((entry) => {
    const questions = result.review.filter((question) => question[key] === entry.id)
    const correct = questions.filter((question) => question.isCorrect).length
    return { ...entry, correct, total: questions.length }
  })
}

export function AptitudeTestRunner({
  isStudent,
  initialTest,
  initialError,
}: {
  isStudent: boolean
  initialTest: AptitudeTest | null
  initialError?: string
}) {
  const [test, setTest] = useState<AptitudeTest | null>(initialTest)
  const [result, setResult] = useState<AptitudeResult | null>(null)
  const [answers, setAnswers] = useState<Record<string, number>>(initialTest?.answers ?? {})
  const [currentIndex, setCurrentIndex] = useState(initialTest?.currentQuestionIndex ?? 0)
  const [secondsLeft, setSecondsLeft] = useState(initialTest ? secondsUntil(initialTest.expiresAt) : 0)
  const [error, setError] = useState(initialError ?? '')
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [showSubmitConfirmation, setShowSubmitConfirmation] = useState(false)
  const [reviewSection, setReviewSection] = useState<'all' | AptitudeCategory>('all')
  const [isPending, startTransition] = useTransition()
  const submittingRef = useRef(false)
  const answersRef = useRef<Record<string, number>>(initialTest?.answers ?? {})
  const saveQueueRef = useRef<Promise<void>>(Promise.resolve())

  const persistProgress = (nextAnswers: Record<string, number>, nextIndex: number) => {
    if (!test) return
    const attemptId = test.attemptId
    const snapshot = { ...nextAnswers }
    setSaveStatus('saving')
    setError('')
    const saveTask = saveQueueRef.current
      .catch(() => undefined)
      .then(async () => {
        try {
          const response = await saveAptitudeProgress({ attemptId, answers: snapshot, currentQuestionIndex: nextIndex })
          if (saveQueueRef.current !== saveTask) return
          if (response.error) {
            setSaveStatus('error')
            setError(response.error)
          } else {
            setSaveStatus('saved')
          }
        } catch {
          if (saveQueueRef.current !== saveTask) return
          setSaveStatus('error')
          setError('Unable to save. Please try again.')
        }
      })
    saveQueueRef.current = saveTask
  }

  const beginTest = () => {
    setError('')
    startTransition(async () => {
      const response = await startAptitudeTest()
      if (response.error) {
        setError(response.error)
        return
      }
      if (!response.data) {
        setError('Could not start the test. Please try again.')
        return
      }
      const nextAnswers = response.data.answers ?? {}
      setTest(response.data)
      setResult(null)
      setAnswers(nextAnswers)
      answersRef.current = nextAnswers
      setCurrentIndex(response.data.currentQuestionIndex ?? 0)
      setSecondsLeft(secondsUntil(response.data.expiresAt))
      setShowSubmitConfirmation(false)
      submittingRef.current = false
    })
  }

  const completeSubmit = () => {
    if (!test || submittingRef.current) return
    submittingRef.current = true
    setShowSubmitConfirmation(false)
    setError('')
    startTransition(async () => {
      await saveQueueRef.current.catch(() => undefined)
      const response = await submitAptitudeTest({ attemptId: test.attemptId, answers: answersRef.current })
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
    if (!test || result || submittingRef.current) return
    const updateTimer = () => setSecondsLeft(secondsUntil(test.expiresAt))
    updateTimer()
    const timer = window.setInterval(updateTimer, 1000)
    return () => window.clearInterval(timer)
  }, [test, result])

  useEffect(() => {
    if (test && secondsLeft === 0 && !submittingRef.current) completeSubmit()
  }, [secondsLeft, test])

  const selectAnswer = (questionId: string, optionIndex: number) => {
    const nextAnswers = { ...answersRef.current, [questionId]: optionIndex }
    answersRef.current = nextAnswers
    setAnswers(nextAnswers)
    persistProgress(nextAnswers, currentIndex)
  }

  const goToQuestion = (index: number) => {
    const nextIndex = Math.min(Math.max(index, 0), 99)
    setCurrentIndex(nextIndex)
    persistProgress(answersRef.current, nextIndex)
  }

  if (result) {
    const categoryScores = getBreakdown(result, 'category')
    const difficultyScores = getBreakdown(result, 'difficulty')
    const unansweredCount = result.review.filter((question) => question.selectedOption === null).length
    const incorrectCount = result.total - result.score - unansweredCount
    const timeTaken = `${Math.floor(result.timeTakenSeconds / 60)}:${String(result.timeTakenSeconds % 60).padStart(2, '0')}`
    const visibleReview = reviewSection === 'all'
      ? result.review
      : result.review.filter((question) => question.category === reviewSection)

    return (
      <section className="flex flex-col gap-8" aria-labelledby="results-heading">
        <header className="flex flex-col gap-4 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">Assessment complete</p>
            <h2 id="results-heading" className="font-display text-3xl font-bold">Your results</h2>
            <p className="text-muted-foreground">Your score is saved to your student dashboard.</p>
          </div>
          <button type="button" onClick={beginTest} disabled={!isStudent || isPending} className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50">{isPending ? 'Preparing test…' : 'Start a new attempt'}</button>
        </header>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-5"><span className="text-sm text-muted-foreground">Score</span><strong className="font-display text-3xl">{result.score}<span className="text-lg text-muted-foreground"> / {result.total}</span></strong></div>
          <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-5"><span className="text-sm text-muted-foreground">Accuracy</span><strong className="font-display text-3xl">{Number(result.percentage).toFixed(0)}%</strong></div>
          <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-5"><span className="text-sm text-muted-foreground">Time used</span><strong className="font-display text-3xl">{timeTaken}</strong></div>
          <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-5"><span className="text-sm text-muted-foreground">Unanswered</span><strong className="font-display text-3xl">{unansweredCount}<span className="text-lg text-muted-foreground"> / {result.total}</span></strong></div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6" aria-labelledby="section-score-heading">
            <div><h3 id="section-score-heading" className="font-display text-xl font-semibold">Section scores</h3><p className="mt-1 text-sm text-muted-foreground">Correct answers in each part of the assessment.</p></div>
            <div className="flex flex-col gap-4">{categoryScores.map((item) => <div key={item.id} className="flex flex-col gap-2"><div className="flex items-center justify-between gap-3 text-sm"><span>{item.label}</span><span className="font-mono tabular-nums">{item.correct} / {item.total}</span></div><div className="h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary" style={{ width: `${item.total ? (item.correct / item.total) * 100 : 0}%` }} /></div></div>)}</div>
          </section>
          <section className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6" aria-labelledby="difficulty-score-heading">
            <div><h3 id="difficulty-score-heading" className="font-display text-xl font-semibold">Difficulty breakdown</h3><p className="mt-1 text-sm text-muted-foreground">See where to focus your next practice session.</p></div>
            <div className="flex flex-col gap-4">{difficultyScores.map((item) => <div key={item.id} className="flex flex-col gap-2"><div className="flex items-center justify-between gap-3 text-sm"><span>{item.label}</span><span className="font-mono tabular-nums">{item.correct} / {item.total}</span></div><div className="h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-accent" style={{ width: `${item.total ? (item.correct / item.total) * 100 : 0}%` }} /></div></div>)}</div>
          </section>
        </div>

        <section className="flex flex-col gap-4" aria-labelledby="review-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div><h3 id="review-heading" className="font-display text-xl font-semibold">Answer review</h3><p className="mt-1 text-sm text-muted-foreground">{incorrectCount} incorrect · {unansweredCount} unanswered · {result.score} correct</p></div>
            <label className="flex flex-col gap-2 text-sm font-medium">Filter by section<select value={reviewSection} onChange={(event) => setReviewSection(event.target.value as 'all' | AptitudeCategory)} className="h-10 rounded-xl border border-input bg-background px-3 text-foreground"><option value="all">All sections</option>{sections.map((section) => <option key={section.id} value={section.id}>{section.shortTitle}</option>)}</select></label>
          </div>
          <div className="flex flex-col gap-2">{visibleReview.map((item) => {
            const section = sections.find((entry) => entry.id === item.category)
            return (
              <details key={item.id} className="group rounded-2xl border border-border bg-card">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-2 p-4 marker:hidden sm:px-5">
                  <span className="font-mono text-xs text-muted-foreground">Q{String(item.questionNumber).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1 text-sm font-medium leading-relaxed">{item.prompt}</span>
                  <span className={`rounded-full border px-2.5 py-1 text-xs ${item.isCorrect ? 'border-accent/50 bg-accent/10 text-accent' : 'border-destructive/40 bg-destructive/10 text-destructive'}`}>{item.isCorrect ? 'Correct' : item.selectedOption === null ? 'Unanswered' : 'Review'}</span>
                  <span className="text-xs text-muted-foreground">{section?.shortTitle} · {difficultyTitles[item.difficulty]}</span>
                </summary>
                <div className="flex flex-col gap-4 border-t border-border p-4 sm:px-5">
                  <div className="grid gap-2 sm:grid-cols-2">{item.options.map((option, index) => {
                    const isCorrect = index === item.correctOption
                    const isSelected = index === item.selectedOption
                    return <div key={option} className={`rounded-xl border px-4 py-3 text-sm ${isCorrect ? 'border-accent/60 bg-accent/10 text-foreground' : isSelected ? 'border-destructive/60 bg-destructive/10 text-foreground' : 'border-border text-muted-foreground'}`}><span className="mr-2 font-mono text-xs">{String.fromCharCode(65 + index)}</span>{option}{isCorrect ? <span className="ml-2 text-accent">Correct answer</span> : isSelected ? <span className="ml-2 text-destructive">Your answer</span> : null}</div>
                  })}</div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.explanation}</p>
                </div>
              </details>
            )
          })}</div>
        </section>
        {error && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">{error}</p>}
      </section>
    )
  }

  if (test) {
    const question = test.questions[currentIndex]
    const answeredCount = Object.keys(answers).length
    const currentSection = sections.find((section) => section.id === question?.category) ?? sections[0]
    const sectionAnswered = test.questions.filter((item) => item.category === currentSection.id && answers[item.id] !== undefined).length
    const sectionStartIndex = test.questions.findIndex((item) => item.category === currentSection.id)

    return (
      <section className="flex flex-col gap-6" aria-labelledby="quiz-heading">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <div className="flex flex-col gap-1"><p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Question {currentIndex + 1} of 100</p><h2 id="quiz-heading" className="font-display text-2xl font-bold">{currentSection.title}</h2></div>
          <div className={`rounded-xl border px-4 py-2 font-mono text-lg tabular-nums ${secondsLeft <= 300 ? 'border-destructive/60 text-destructive' : 'border-border text-foreground'}`} aria-live="polite" aria-label={`Time remaining ${formatTime(secondsLeft)}`}>{formatTime(secondsLeft)}</div>
        </header>

        <div className="flex flex-col gap-2" aria-label="Overall test progress">
          <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground"><span>{answeredCount} of 100 answered</span><span>Question {currentIndex + 1} · {sectionAnswered} of 25 in this section</span></div>
          <div className="h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${answeredCount}%` }} /></div>
        </div>

        <nav className="flex gap-2 overflow-x-auto pb-1" aria-label="Assessment sections">{sections.map((section) => {
          const firstQuestion = test.questions.findIndex((item) => item.category === section.id)
          const count = test.questions.filter((item) => item.category === section.id && answers[item.id] !== undefined).length
          const isCurrent = currentSection.id === section.id
          return <button key={section.id} type="button" aria-pressed={isCurrent} onClick={() => goToQuestion(firstQuestion)} className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${isCurrent ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:border-primary/50'}`}><span>{section.shortTitle}</span><span className={`font-mono text-xs ${isCurrent ? 'text-primary-foreground/75' : 'text-muted-foreground'}`}>{count}/25</span></button>
        })}</nav>

        {question ? <article className="flex min-h-80 flex-col gap-7 rounded-2xl border border-border bg-card p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex flex-wrap gap-2"><span className="rounded-full border border-primary/40 px-3 py-1 text-xs font-medium text-primary">{currentSection.shortTitle}</span><span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">{difficultyTitles[question.difficulty]}</span></div><span className="font-mono text-xs text-muted-foreground">Question {String(question.questionNumber).padStart(2, '0')}</span></div>
          <h3 className="max-w-3xl font-display text-xl font-semibold leading-relaxed sm:text-2xl">{question.prompt}</h3>
          <div className="grid gap-3 sm:grid-cols-2">{question.options.map((option, index) => <button key={`${question.id}-${index}`} type="button" aria-pressed={answers[question.id] === index} onClick={() => selectAnswer(question.id, index)} className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${answers[question.id] === index ? 'border-primary bg-primary/10 text-foreground' : 'border-border bg-background hover:border-primary/60'}`}><span className="grid size-8 shrink-0 place-items-center rounded-lg border border-border font-mono text-xs">{String.fromCharCode(65 + index)}</span><span className="leading-relaxed">{option}</span></button>)}</div>
        </article> : <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">This test could not be restored. Please refresh the page.</p>}

        <details className="rounded-2xl border border-border bg-card">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 font-medium marker:hidden sm:px-5"><span>Question navigator</span><span className="text-sm font-normal text-muted-foreground">{answeredCount} answered · jump to any question</span></summary>
          <div className="border-t border-border p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground"><span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm border border-primary bg-primary" />Current</span><span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm border border-accent/50 bg-accent/20" />Answered</span><span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm border border-border" />Not answered</span></div>
            <div className="grid max-h-64 grid-cols-5 gap-2 overflow-y-auto sm:grid-cols-10">{test.questions.map((item, index) => <button key={item.id} type="button" aria-label={`Go to question ${index + 1}${answers[item.id] !== undefined ? ', answered' : ', unanswered'}`} aria-current={index === currentIndex ? 'step' : undefined} onClick={() => goToQuestion(index)} className={`grid min-h-10 place-items-center rounded-lg border font-mono text-xs transition-colors ${index === currentIndex ? 'border-primary bg-primary text-primary-foreground' : answers[item.id] !== undefined ? 'border-accent/50 bg-accent/10 text-foreground hover:border-accent' : 'border-border text-muted-foreground hover:border-primary/50'}`}>{String(index + 1).padStart(2, '0')}</button>)}</div>
          </div>
        </details>

        {error && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">{error}</p>}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <p className="text-sm text-muted-foreground" role="status" aria-live="polite">{saveStatus === 'saving' ? 'Saving progress…' : saveStatus === 'saved' ? 'Progress saved' : saveStatus === 'error' ? 'Save failed. Change an answer or question to retry.' : 'Progress saves automatically'}</p>
          <div className="flex flex-wrap gap-2"><button type="button" disabled={currentIndex === 0 || isPending} onClick={() => goToQuestion(currentIndex - 1)} className="h-11 rounded-full border border-border px-5 text-sm font-medium disabled:opacity-40">Previous</button><button type="button" disabled={currentIndex === 99 || isPending} onClick={() => goToQuestion(currentIndex + 1)} className="h-11 rounded-full border border-border px-5 text-sm font-medium hover:bg-secondary disabled:opacity-40">Next</button><button type="button" disabled={isPending || submittingRef.current} onClick={() => setShowSubmitConfirmation(true)} className="h-11 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground disabled:opacity-50">Submit test</button></div>
        </div>
        {showSubmitConfirmation && <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4" onClick={(event) => { if (event.target === event.currentTarget) setShowSubmitConfirmation(false) }}><div role="alertdialog" aria-modal="true" aria-labelledby="submit-confirm-heading" aria-describedby="submit-confirm-description" className="flex w-full max-w-md flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-xl"><p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Final check</p><h3 id="submit-confirm-heading" className="font-display text-2xl font-bold">Submit your assessment?</h3><p id="submit-confirm-description" className="leading-relaxed text-muted-foreground">You answered {answeredCount} of 100 questions. Unanswered questions will be marked incorrect, and you cannot change answers after submission.</p><div className="flex flex-wrap justify-end gap-2 pt-2"><button type="button" autoFocus onClick={() => setShowSubmitConfirmation(false)} className="h-11 rounded-full border border-border px-5 text-sm font-medium">Keep working</button><button type="button" onClick={completeSubmit} className="h-11 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground">Submit assessment</button></div></div></div>}
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-8" aria-labelledby="assessment-heading">
      <div className="flex flex-col gap-3"><p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">One complete assessment</p><h2 id="assessment-heading" className="font-display text-2xl font-bold">Aptitude test</h2><p className="max-w-2xl leading-relaxed text-muted-foreground">Work through all 100 questions in one sitting. Move between sections freely; your answers and place are saved automatically.</p></div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="flex flex-col gap-3">{sections.map((section, index) => <article key={section.id} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5"><span className="grid size-10 shrink-0 place-items-center rounded-xl border border-primary/40 font-mono text-sm text-primary">{String(index + 1).padStart(2, '0')}</span><div className="flex min-w-0 flex-1 flex-col gap-1"><h3 className="font-display font-semibold">{section.title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{section.detail}</p></div><span className="shrink-0 font-mono text-xs text-muted-foreground">25 Q</span></article>)}</div>
        <aside className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="flex flex-col gap-5"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Test format</p><div className="mt-4 flex flex-col divide-y divide-border"><div className="flex items-center justify-between py-3"><span className="text-sm text-muted-foreground">Questions</span><strong className="font-mono">100</strong></div><div className="flex items-center justify-between py-3"><span className="text-sm text-muted-foreground">Time limit</span><strong className="font-mono">90 min</strong></div><div className="flex items-center justify-between py-3"><span className="text-sm text-muted-foreground">Difficulty</span><strong className="text-sm">Beginner → advanced</strong></div><div className="flex items-center justify-between py-3"><span className="text-sm text-muted-foreground">Progress</span><strong className="text-sm">Saved automatically</strong></div></div></div><p className="text-sm leading-relaxed text-muted-foreground">The timer continues while you are away. Return to this page to continue, or submit early when you are ready.</p></div>
          <button type="button" disabled={!isStudent || isPending} onClick={beginTest} className="h-12 w-full rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50">{isPending ? 'Preparing assessment…' : 'Start aptitude test'}</button>
        </aside>
      </div>
      {!isStudent && <p className="text-sm text-muted-foreground">Sign in with a student account to start and save your assessment. <Link href="/login" className="font-medium text-primary underline-offset-4 hover:underline">Log in</Link></p>}
      {error && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">{error}</p>}
    </section>
  )
}
