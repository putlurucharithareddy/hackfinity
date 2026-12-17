'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, useTransition } from 'react'
import {
  saveAptitudeProgress,
  startAptitudeTest,
  submitAptitudeTest,
  type AptitudeCategory,
  type AptitudeDifficulty,
  type AptitudeTest,
  type AptitudeTestType,
} from '@/app/aptitude-test/actions'

const tests: Record<AptitudeTestType, { title: string; limitSeconds: number }> = {
  quantitative: { title: 'Quantitative Aptitude', limitSeconds: 1500 },
  logical: { title: 'Logical Reasoning', limitSeconds: 1500 },
  verbal: { title: 'Verbal Ability', limitSeconds: 1500 },
  technical: { title: 'Technical Aptitude', limitSeconds: 1500 },
  full: { title: 'Full 4-Section Aptitude Test', limitSeconds: 5400 },
}

const sections: { id: AptitudeCategory; title: string }[] = [
  { id: 'quantitative', title: 'Quantitative' },
  { id: 'logical', title: 'Logical' },
  { id: 'verbal', title: 'Verbal' },
  { id: 'technical', title: 'Technical' },
]

const sectionTitles: Record<AptitudeCategory, string> = {
  quantitative: 'Quantitative',
  logical: 'Logical',
  verbal: 'Verbal',
  technical: 'Technical',
}

const difficultyTitles: Record<AptitudeDifficulty, string> = {
  easy: 'Beginner',
  medium: 'Intermediate',
  hard: 'Advanced',
}

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`

const secondsUntil = (expiresAt: string) => Math.max(0, Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 1000))

export function AptitudeTestRunner({
  testType,
  initialTest,
  initialError,
  isStudent,
}: {
  testType: AptitudeTestType
  initialTest: AptitudeTest | null
  initialError?: string
  isStudent: boolean
}) {
  const router = useRouter()
  const [test, setTest] = useState<AptitudeTest | null>(initialTest)
  const [answers, setAnswers] = useState<Record<string, number>>(initialTest?.answers ?? {})
  const [currentIndex, setCurrentIndex] = useState(initialTest?.currentQuestionIndex ?? 0)
  const [secondsLeft, setSecondsLeft] = useState(initialTest ? secondsUntil(initialTest.expiresAt) : 0)
  const [error, setError] = useState(initialError ?? '')
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [showSubmitConfirmation, setShowSubmitConfirmation] = useState(false)
  const [isPending, startTransition] = useTransition()
  const submittingRef = useRef(false)
  const answersRef = useRef<Record<string, number>>(initialTest?.answers ?? {})
  const saveQueueRef = useRef<Promise<void>>(Promise.resolve())
  const sectionTabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const testFormat = tests[testType]
  const questionCount = test?.questions.length ?? (testType === 'full' ? 100 : 25)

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
      const response = await startAptitudeTest(testType)
      if (response.error || !response.data) {
        setError(response.error ?? 'Could not start the test. Please try again.')
        return
      }
      const nextAnswers = response.data.answers ?? {}
      setTest(response.data)
      setAnswers(nextAnswers)
      answersRef.current = nextAnswers
      setCurrentIndex(Math.min(response.data.currentQuestionIndex ?? 0, response.data.questions.length - 1))
      setSecondsLeft(secondsUntil(response.data.expiresAt))
      setShowSubmitConfirmation(false)
      submittingRef.current = false
      setSaveStatus('idle')
      saveQueueRef.current = Promise.resolve()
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
      router.push(`/aptitude-test/${test.testType}/results/${test.attemptId}`)
    })
  }

  useEffect(() => {
    if (!test || submittingRef.current) return
    const updateTimer = () => setSecondsLeft(secondsUntil(test.expiresAt))
    updateTimer()
    const timer = window.setInterval(updateTimer, 1000)
    return () => window.clearInterval(timer)
  }, [test])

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
    const nextIndex = Math.min(Math.max(index, 0), questionCount - 1)
    setCurrentIndex(nextIndex)
    persistProgress(answersRef.current, nextIndex)
  }

  const selectSection = (section: AptitudeCategory, focusTab = false) => {
    if (!test) return
    const nextIndex = test.questions.findIndex((item) => item.category === section)
    if (nextIndex < 0) return
    setCurrentIndex(nextIndex)
    persistProgress(answersRef.current, nextIndex)
    if (focusTab) sectionTabRefs.current[sections.findIndex((item) => item.id === section)]?.focus()
  }

  if (!test) {
    return (
      <section className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8" aria-labelledby="test-intro-heading">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{testType === 'full' ? '100 questions · all 4 sections' : '25 questions'} · {Math.round(testFormat.limitSeconds / 60)} minutes</p>
          <h2 id="test-intro-heading" className="font-display text-2xl font-bold">{testFormat.title}</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">Choose one answer per question. Your progress saves as you go, and the timer continues while you are away. Your score and explanations appear after you submit.</p>
        </div>
        {error && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">{error}</p>}
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" disabled={!isStudent || isPending} onClick={beginTest} className="h-11 rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50">{isPending ? 'Preparing test…' : 'Start this test'}</button>
          <Link href="/aptitude-test" className="inline-flex h-11 items-center rounded-full border border-border px-5 text-sm font-medium hover:border-primary/50">All tests</Link>
          {!isStudent && <Link href="/login" className="text-sm font-medium text-primary underline-offset-4 hover:underline">Log in as a student</Link>}
        </div>
      </section>
    )
  }

  const question = test.questions[currentIndex]
  const currentSection = question?.category
  const answeredCount = Object.keys(answers).length
  const sectionQuestions = testType === 'full' && currentSection
    ? test.questions.map((item, index) => ({ item, index })).filter(({ item }) => item.category === currentSection)
    : test.questions.map((item, index) => ({ item, index }))
  const sectionAnsweredCount = sectionQuestions.filter(({ item }) => answers[item.id] !== undefined).length

  return (
    <section className="flex flex-col gap-6" aria-labelledby="quiz-heading">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <div className="flex flex-col gap-2">
          <Link href="/aptitude-test" className="w-fit text-xs font-medium text-primary underline-offset-4 hover:underline">All tests</Link>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Question {currentIndex + 1} of {questionCount}</p>
          <h2 id="quiz-heading" className="font-display text-2xl font-bold">{testFormat.title}</h2>
        </div>
        <div className={`rounded-xl border px-4 py-2 font-mono text-lg tabular-nums ${secondsLeft <= 300 ? 'border-destructive/60 text-destructive' : 'border-border text-foreground'}`} aria-live="polite" aria-label={`Time remaining ${formatTime(secondsLeft)}`}>{formatTime(secondsLeft)}</div>
      </header>

      {testType === 'full' && <div role="tablist" aria-label="Aptitude test sections" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {sections.map((section, index) => {
          const sectionItems = test.questions.filter((item) => item.category === section.id)
          const sectionAnswered = sectionItems.filter((item) => answers[item.id] !== undefined).length
          const selected = currentSection === section.id
          return <button
            key={section.id}
            ref={(element) => { sectionTabRefs.current[index] = element }}
            id={`aptitude-tab-${section.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls="aptitude-section-panel"
            tabIndex={selected ? 0 : -1}
            onClick={() => selectSection(section.id)}
            onKeyDown={(event) => {
              const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
              if (!direction) return
              event.preventDefault()
              const nextSection = sections[(index + direction + sections.length) % sections.length]
              selectSection(nextSection.id, true)
            }}
            className={`flex min-h-12 items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${selected ? 'border-primary bg-primary/10 text-foreground' : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'}`}
          >
            <span className="font-medium">{section.title}</span>
            <span className="font-mono text-xs">{sectionAnswered}/{sectionItems.length}</span>
          </button>
        })}
      </div>}

      <div className="flex flex-col gap-2" aria-label="Test progress">
        <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground"><span>{testType === 'full' ? `${sectionAnsweredCount} of ${sectionQuestions.length} in this section · ${answeredCount} of ${questionCount} overall` : `${answeredCount} of ${questionCount} answered`}</span><span>Question {currentIndex + 1} of {questionCount}</span></div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${(answeredCount / questionCount) * 100}%` }} /></div>
      </div>

      {question ? (
        <article
          id={testType === 'full' ? 'aptitude-section-panel' : undefined}
          role={testType === 'full' ? 'tabpanel' : undefined}
          aria-labelledby={testType === 'full' && currentSection ? `aptitude-tab-${currentSection}` : undefined}
          className="flex min-h-80 flex-col gap-7 rounded-2xl border border-border bg-card p-5 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2"><span className="rounded-full border border-primary/40 px-3 py-1 text-xs font-medium text-primary">{testType === 'full' ? sectionTitles[question.category] : testFormat.title}</span><span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">{difficultyTitles[question.difficulty]}</span></div>
            <span className="font-mono text-xs text-muted-foreground">Question {currentIndex + 1}</span>
          </div>
          <h3 className="max-w-3xl font-display text-xl font-semibold leading-relaxed sm:text-2xl">{question.prompt}</h3>
          <div className="grid gap-3 sm:grid-cols-2" role="group" aria-label="Answer options">
            {question.options.map((option, index) => (
              <button key={`${question.id}-${index}`} type="button" aria-pressed={answers[question.id] === index} onClick={() => selectAnswer(question.id, index)} className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${answers[question.id] === index ? 'border-primary bg-primary/10 text-foreground' : 'border-border bg-background hover:border-primary/60'}`}>
                <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-border font-mono text-xs">{String.fromCharCode(65 + index)}</span><span className="leading-relaxed">{option}</span>
              </button>
            ))}
          </div>
        </article>
      ) : <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">This test could not be restored. Return to all tests and try again.</p>}

      <details className="rounded-2xl border border-border bg-card">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 font-medium marker:hidden sm:px-5"><span>Question navigator</span><span className="text-sm font-normal text-muted-foreground">{answeredCount} answered · jump to any question</span></summary>
        <div className="border-t border-border p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground"><span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm border border-primary bg-primary" />Current</span><span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm border border-primary/50 bg-primary/15" />Answered</span><span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm border border-border" />Not answered</span></div>
          <div className="grid max-h-64 grid-cols-5 gap-2 overflow-y-auto sm:grid-cols-10" role="group" aria-label={testType === 'full' && currentSection ? `${sectionTitles[currentSection]} section questions` : 'Choose a question'}>
            {sectionQuestions.map(({ item, index }) => <button key={item.id} type="button" aria-label={`Go to question ${index + 1}${answers[item.id] !== undefined ? ', answered' : ', unanswered'}`} aria-current={index === currentIndex ? 'step' : undefined} onClick={() => goToQuestion(index)} className={`grid min-h-10 place-items-center rounded-lg border font-mono text-xs transition-colors ${index === currentIndex ? 'border-primary bg-primary text-primary-foreground' : answers[item.id] !== undefined ? 'border-primary/50 bg-primary/10 text-foreground hover:border-primary' : 'border-border text-muted-foreground hover:border-primary/50'}`}>{String(index + 1).padStart(2, '0')}</button>)}
          </div>
        </div>
      </details>

      {error && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">{error}</p>}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <p className="text-sm text-muted-foreground" role="status" aria-live="polite">{saveStatus === 'saving' ? 'Saving progress…' : saveStatus === 'saved' ? 'Progress saved' : saveStatus === 'error' ? 'Save failed. Change an answer or question to retry.' : 'Progress saves automatically'}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" disabled={currentIndex === 0 || isPending} onClick={() => goToQuestion(currentIndex - 1)} className="h-11 rounded-full border border-border px-5 text-sm font-medium disabled:opacity-40">Previous</button>
          <button type="button" disabled={currentIndex === questionCount - 1 || isPending} onClick={() => goToQuestion(currentIndex + 1)} className="h-11 rounded-full border border-border px-5 text-sm font-medium hover:bg-secondary disabled:opacity-40">Next</button>
          <button type="button" disabled={isPending || submittingRef.current} onClick={() => setShowSubmitConfirmation(true)} className="h-11 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground disabled:opacity-50">Submit test</button>
        </div>
      </div>
      {showSubmitConfirmation && <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4" onClick={(event) => { if (event.target === event.currentTarget) setShowSubmitConfirmation(false) }}><div role="alertdialog" aria-modal="true" aria-labelledby="submit-confirm-heading" aria-describedby="submit-confirm-description" className="flex w-full max-w-md flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-xl"><p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Final check</p><h3 id="submit-confirm-heading" className="font-display text-2xl font-bold">Submit this test?</h3><p id="submit-confirm-description" className="leading-relaxed text-muted-foreground">You answered {answeredCount} of {questionCount} questions. Unanswered questions are marked incorrect. You cannot change answers after submitting.</p><div className="flex flex-wrap justify-end gap-2 pt-2"><button type="button" autoFocus onClick={() => setShowSubmitConfirmation(false)} className="h-11 rounded-full border border-border px-5 text-sm font-medium">Keep working</button><button type="button" disabled={isPending} onClick={completeSubmit} className="h-11 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-50">{isPending ? 'Submitting…' : 'Submit test'}</button></div></div></div>}
    </section>
  )
}
