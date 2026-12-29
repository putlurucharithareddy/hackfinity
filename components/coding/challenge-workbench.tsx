'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Code2,
  FileText,
  List,
} from 'lucide-react'
import { EditorPanel, type CodeRunAction } from '@/components/coding/editor-panel'
import { ProblemDetails } from '@/components/coding/problem-details'
import { ProblemsDrawer } from '@/components/coding/problems-drawer'
import { useCodingProgress } from '@/components/coding/coding-progress'
import {
  CODING_LANGUAGES,
  type CodeRunResponse,
  type CodingChallenge,
  type CodingChallengeSummary,
  type CodingLanguageKey,
} from '@/lib/coding-challenges'
import { cn } from '@/lib/utils'

type ProblemNavLink = {
  id: string
  title: string
}

const navButtonClass =
  'inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function ChallengeWorkbench({
  challenge,
  number,
  prev,
  next,
  allChallenges,
  runnerConfigured,
  runnerLabel,
}: {
  challenge: CodingChallenge
  number: number
  prev: ProblemNavLink | null
  next: ProblemNavLink | null
  allChallenges: CodingChallengeSummary[]
  runnerConfigured: boolean
  runnerLabel: string | null
}) {
  const { markSolved } = useCodingProgress()
  const [languageKey, setLanguageKey] = useState<CodingLanguageKey>('javascript')
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [pendingAction, setPendingAction] = useState<CodeRunAction | null>(null)
  const [lastAction, setLastAction] = useState<CodeRunAction>('run')
  const [result, setResult] = useState<CodeRunResponse | null>(null)
  const [requestError, setRequestError] = useState<string | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [mobileTab, setMobileTab] = useState<'description' | 'code'>('description')

  const draftKey = `${challenge.id}:${languageKey}`
  const code = drafts[draftKey] ?? challenge.starterCode[languageKey] ?? ''
  const running = pendingAction !== null

  function handleCodeChange(value: string) {
    setDrafts((previous) => ({ ...previous, [draftKey]: value }))
  }

  function handleLanguageChange(key: CodingLanguageKey) {
    if (running) return
    setLanguageKey(key)
    setResult(null)
    setRequestError(null)
  }

  function handleReset() {
    if (running) return
    setDrafts((previous) => {
      const nextDrafts = { ...previous }
      delete nextDrafts[draftKey]
      return nextDrafts
    })
    setResult(null)
    setRequestError(null)
  }

  async function runTests(action: CodeRunAction) {
    if (!runnerConfigured || running || code.trim().length === 0) return

    const language = CODING_LANGUAGES.find((candidate) => candidate.key === languageKey)
    if (!language) return

    setPendingAction(action)
    setLastAction(action)
    setResult(null)
    setRequestError(null)

    try {
      const response = await fetch('/api/code/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challengeId: challenge.id,
          languageId: language.judge0Id,
          sourceCode: code,
        }),
      })
      const payload = (await response.json().catch(() => null)) as CodeRunResponse | null

      if (!response.ok || !payload) {
        throw new Error(payload?.error ?? 'The code runner could not complete this request.')
      }

      setResult(payload)
      if (action === 'submit' && payload.verdict === 'accepted') {
        markSolved(challenge.id)
      }
    } catch (error) {
      setRequestError(
        error instanceof Error
          ? error.message
          : 'Unable to reach the code runner. Check your connection and try again.',
      )
    } finally {
      setPendingAction(null)
    }
  }

  return (
    <div className="flex min-h-[calc(100dvh_-_4rem)] flex-1 flex-col bg-background">
      <div className="sticky top-16 z-30 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-[1600px] items-center gap-2 px-3 sm:gap-3 sm:px-6">
          <Link
            href="/coding-challenges"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-2 text-xs font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-2.5"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All Problems
          </Link>

          <span aria-hidden="true" className="hidden h-5 w-px shrink-0 bg-border sm:block" />

          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span className="shrink-0 font-mono text-xs font-medium text-primary">#{number}</span>
            <h1 className="truncate font-display text-sm font-semibold tracking-tight text-foreground sm:text-base">
              {challenge.title}
            </h1>
          </div>

          <nav aria-label="Problem navigation" className="flex shrink-0 items-center gap-1.5">
            {prev ? (
              <Link
                href={`/coding-challenges/${prev.id}`}
                aria-label={`Previous problem: ${prev.title}`}
                className={navButtonClass}
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
                <span className="hidden lg:inline">Prev</span>
              </Link>
            ) : (
              <span aria-disabled="true" className={cn(navButtonClass, 'pointer-events-none opacity-40')}>
                <ChevronLeft aria-hidden="true" className="size-4" />
                <span className="hidden lg:inline">Prev</span>
              </span>
            )}
            {next ? (
              <Link
                href={`/coding-challenges/${next.id}`}
                aria-label={`Next problem: ${next.title}`}
                className={navButtonClass}
              >
                <span className="hidden lg:inline">Next</span>
                <ChevronRight aria-hidden="true" className="size-4" />
              </Link>
            ) : (
              <span aria-disabled="true" className={cn(navButtonClass, 'pointer-events-none opacity-40')}>
                <span className="hidden lg:inline">Next</span>
                <ChevronRight aria-hidden="true" className="size-4" />
              </span>
            )}
          </nav>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
            aria-controls="problems-drawer"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <List aria-hidden="true" className="size-4" />
            <span className="hidden sm:inline">Problems</span>
          </button>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-3 px-3 py-3 sm:px-5 sm:py-4">
        <div
          role="tablist"
          aria-label="Problem view"
          className="grid grid-cols-2 gap-1 rounded-xl border border-border bg-card p-1 lg:hidden"
        >
          <button
            type="button"
            role="tab"
            id="tab-description"
            aria-selected={mobileTab === 'description'}
            aria-controls="panel-description"
            onClick={() => setMobileTab('description')}
            className={cn(
              'inline-flex h-9 items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              mobileTab === 'description'
                ? 'bg-primary/15 text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <FileText aria-hidden="true" className="size-4" />
            Description
          </button>
          <button
            type="button"
            role="tab"
            id="tab-code"
            aria-selected={mobileTab === 'code'}
            aria-controls="panel-code"
            onClick={() => setMobileTab('code')}
            className={cn(
              'inline-flex h-9 items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              mobileTab === 'code'
                ? 'bg-primary/15 text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Code2 aria-hidden="true" className="size-4" />
            Code
          </button>
        </div>

        <div className="grid min-h-0 flex-1 gap-3 lg:h-[calc(100dvh_-_9.5rem)] lg:min-h-[600px] lg:flex-none lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] lg:gap-4">
          <section
            id="panel-description"
            role="tabpanel"
            aria-labelledby="tab-description"
            className={cn(
              'min-w-0 overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-background/50 lg:min-h-0',
              mobileTab !== 'description' && 'hidden lg:block',
            )}
          >
            <ProblemDetails challenge={challenge} number={number} className="lg:h-full lg:overflow-y-auto" />
          </section>

          <div
            id="panel-code"
            role="tabpanel"
            aria-labelledby="tab-code"
            className={cn('flex min-h-0 min-w-0 flex-col', mobileTab !== 'code' && 'hidden lg:flex')}
          >
            <EditorPanel
              challenge={challenge}
              languageKey={languageKey}
              code={code}
              onLanguageChange={handleLanguageChange}
              onCodeChange={handleCodeChange}
              onReset={handleReset}
              onRun={() => void runTests('run')}
              onSubmit={() => void runTests('submit')}
              running={running}
              pendingAction={pendingAction}
              lastAction={lastAction}
              runnerConfigured={runnerConfigured}
              runnerLabel={runnerLabel}
              result={result}
              requestError={requestError}
              className="h-full w-full"
            />
          </div>
        </div>
      </div>

      <ProblemsDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        challenges={allChallenges}
        currentId={challenge.id}
      />
    </div>
  )
}
