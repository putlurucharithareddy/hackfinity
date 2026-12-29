'use client'

import type { ReactNode } from 'react'
import {
  ChevronDown,
  CircleCheck,
  CircleX,
  Clock3,
  CloudOff,
  LoaderCircle,
  Play,
  RotateCcw,
  Send,
  Terminal,
  TriangleAlert,
} from 'lucide-react'
import { CodeEditor } from '@/components/coding/code-editor'
import {
  CODING_LANGUAGES,
  HIDDEN_TESTS_PER_CHALLENGE,
  type CodeRunProvider,
  type CodeRunResponse,
  type CodeRunTestResult,
  type CodingChallenge,
  type CodingLanguageKey,
} from '@/lib/coding-challenges'
import { cn } from '@/lib/utils'

export type CodeRunAction = 'run' | 'submit'

const providerLabels: Record<CodeRunProvider, string> = {
  judge0: 'Judge0',
  piston: 'Piston',
  wandbox: 'Wandbox',
}

const statusMeta: Record<
  CodeRunTestResult['status'],
  { label: string; icon: ReactNode; badge: string }
> = {
  passed: {
    label: 'Passed',
    icon: <CircleCheck aria-hidden="true" className="size-4 shrink-0 text-success" />,
    badge: 'border-success/35 bg-success/10 text-success',
  },
  failed: {
    label: 'Wrong answer',
    icon: <CircleX aria-hidden="true" className="size-4 shrink-0 text-destructive" />,
    badge: 'border-destructive/40 bg-destructive/10 text-destructive',
  },
  timeout: {
    label: 'Time limit exceeded',
    icon: <Clock3 aria-hidden="true" className="size-4 shrink-0 text-destructive" />,
    badge: 'border-destructive/40 bg-destructive/10 text-destructive',
  },
  runtime_error: {
    label: 'Runtime error',
    icon: <TriangleAlert aria-hidden="true" className="size-4 shrink-0 text-destructive" />,
    badge: 'border-destructive/40 bg-destructive/10 text-destructive',
  },
  compile_error: {
    label: 'Compilation error',
    icon: <TriangleAlert aria-hidden="true" className="size-4 shrink-0 text-destructive" />,
    badge: 'border-destructive/40 bg-destructive/10 text-destructive',
  },
  error: {
    label: 'Runner error',
    icon: <TriangleAlert aria-hidden="true" className="size-4 shrink-0 text-warning" />,
    badge: 'border-warning/35 bg-warning/10 text-warning',
  },
}

const maskHiddenOutput = (test: CodeRunTestResult) => test.hidden && !test.actualOutput && !test.message

function TestResultRow({ test }: { test: CodeRunTestResult }) {
  const meta = statusMeta[test.status]
  const passed = test.status === 'passed'

  return (
    <li className="overflow-hidden rounded-xl border border-border bg-card">
      <details className="group" open={!passed}>
        <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-3 py-2.5 transition-colors hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
          <span className="flex min-w-0 items-center gap-2">
            {meta.icon}
            <span className="truncate text-sm font-medium text-foreground">{test.label}</span>
          </span>
          <span className="flex shrink-0 items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${meta.badge}`}
            >
              {meta.label}
            </span>
            {test.runtimeMs !== null && (
              <span className="font-mono text-xs text-muted-foreground">{test.runtimeMs} ms</span>
            )}
            <ChevronDown
              aria-hidden="true"
              className="size-4 text-muted-foreground transition-transform group-open:rotate-180"
            />
          </span>
        </summary>

        <div className="flex flex-col gap-3 border-t border-border/70 px-3 py-3">
          {test.input !== null && (
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">Input</span>
              <pre className="overflow-x-auto rounded-lg border border-border/70 bg-background px-3 py-2 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
                {test.input}
              </pre>
            </div>
          )}
          {test.expectedOutput !== null && (
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
                Expected output
              </span>
              <pre className="overflow-x-auto rounded-lg border border-border/70 bg-background px-3 py-2 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
                {test.expectedOutput}
              </pre>
            </div>
          )}
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
              {test.hidden ? 'Submission output' : 'Your output'}
            </span>
            <pre className="overflow-x-auto rounded-lg border border-border/70 bg-background px-3 py-2 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
              {test.actualOutput ?? (maskHiddenOutput(test) ? 'Hidden test output is not shown.' : 'No output returned.')}
            </pre>
          </div>
          {test.message && (
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">
                {test.status === 'compile_error' ? 'Compiler output' : 'Details'}
              </span>
              <pre className="overflow-x-auto rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
                {test.message}
              </pre>
            </div>
          )}
        </div>
      </details>
    </li>
  )
}

function RunResults({ result, submitted }: { result: CodeRunResponse; submitted: boolean }) {
  const accepted = result.verdict === 'accepted'
  const passed = result.summary?.passed ?? 0
  const total = result.summary?.total ?? result.tests.length
  const headline = accepted
    ? submitted
      ? 'Submission accepted'
      : 'All tests passed'
    : result.verdict === 'failed'
      ? submitted
        ? 'Submission not accepted'
        : 'Some tests need another look'
      : 'The run did not finish cleanly'

  return (
    <section aria-label="Test results" className="bg-background/50 px-4 py-3.5 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          {accepted ? (
            <CircleCheck aria-hidden="true" className="size-4 shrink-0 text-success" />
          ) : (
            <CircleX aria-hidden="true" className="size-4 shrink-0 text-destructive" />
          )}
          <h3 className="font-display text-sm font-semibold text-foreground">{headline}</h3>
        </div>
        {(result.summary || result.provider) && (
          <p className="font-mono text-[11px] text-muted-foreground">
            {result.summary && `${passed} of ${total} tests passed`}
            {result.summary && result.provider && ' · '}
            {result.provider && `${providerLabels[result.provider]} runner`}
          </p>
        )}
      </div>

      {result.error && (
        <p
          role="alert"
          className="mt-3 rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2.5 text-sm leading-relaxed text-foreground"
        >
          {result.error}
        </p>
      )}

      {result.compileOutput && (
        <div className="mt-3 flex flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground">Compiler output</span>
          <pre className="overflow-x-auto rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2.5 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
            {result.compileOutput}
          </pre>
        </div>
      )}

      {result.tests.length > 0 && (
        <ul className="mt-3 flex flex-col gap-2">
          {result.tests.map((test) => (
            <TestResultRow key={test.id} test={test} />
          ))}
        </ul>
      )}

      {accepted && (
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Every visible and hidden test matched. Try the next challenge or compare your approach with a different language.
        </p>
      )}
    </section>
  )
}

function VerdictBadge({ result, submitted }: { result: CodeRunResponse; submitted: boolean }) {
  if (result.verdict === 'accepted') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-success/35 bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
        <CircleCheck aria-hidden="true" className="size-3.5" />
        {submitted ? 'Accepted' : 'Passed'}
      </span>
    )
  }
  if (result.verdict === 'failed') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-destructive/40 bg-destructive/10 px-2 py-0.5 text-[11px] font-medium text-destructive">
        <CircleX aria-hidden="true" className="size-3.5" />
        {submitted ? 'Not accepted' : 'Failed'}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-warning/35 bg-warning/10 px-2 py-0.5 text-[11px] font-medium text-warning">
      <TriangleAlert aria-hidden="true" className="size-3.5" />
      Runner error
    </span>
  )
}

export function EditorPanel({
  challenge,
  languageKey,
  code,
  onLanguageChange,
  onCodeChange,
  onReset,
  onRun,
  onSubmit,
  running,
  pendingAction,
  lastAction,
  runnerConfigured,
  runnerLabel,
  result,
  requestError,
  className,
}: {
  challenge: CodingChallenge
  languageKey: CodingLanguageKey
  code: string
  onLanguageChange: (key: CodingLanguageKey) => void
  onCodeChange: (value: string) => void
  onReset: () => void
  onRun: () => void
  onSubmit: () => void
  running: boolean
  pendingAction: CodeRunAction | null
  lastAction: CodeRunAction
  runnerConfigured: boolean
  runnerLabel: string | null
  result: CodeRunResponse | null
  requestError: string | null
  className?: string
}) {
  const canRun = runnerConfigured && !running && code.trim().length > 0
  const runnerStatus = runnerConfigured
    ? `${runnerLabel ?? 'The code runner'} is ready and executes every plan's 2 visible and ${HIDDEN_TESTS_PER_CHALLENGE} hidden tests server-side.`
    : 'No server code runner is configured. Add Judge0 API credentials or enable the free Piston sandbox to run code.'
  const visibleTestCount = challenge.tests.filter((test) => !test.hidden).length
  const hiddenTestCount = HIDDEN_TESTS_PER_CHALLENGE

  return (
    <section
      aria-label="Code workbench"
      className={cn(
        'flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-background/50',
        className,
      )}
    >
      <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-secondary/50 px-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="hidden text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase sm:inline">
            Language
          </span>
          <div className="relative">
            <label htmlFor="coding-language" className="sr-only">
              Programming language
            </label>
            <select
              id="coding-language"
              value={languageKey}
              disabled={running}
              onChange={(event) => onLanguageChange(event.target.value as CodingLanguageKey)}
              className="h-9 cursor-pointer appearance-none rounded-lg border border-input bg-background pr-8 pl-3 text-sm font-medium text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {CODING_LANGUAGES.map((language) => (
                <option key={language.key} value={language.key}>
                  {language.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[11px] text-muted-foreground lg:inline">
            Ctrl/⌘ + Enter to run
          </span>
          <button
            type="button"
            onClick={onReset}
            disabled={running}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Reset
          </button>
        </div>
      </header>

      <div className="relative h-[45dvh] min-h-[320px] shrink-0 overflow-hidden bg-[var(--code-background)] lg:h-auto lg:min-h-0 lg:flex-1">
        <CodeEditor
          code={code}
          languageKey={languageKey}
          readOnly={running}
          label={`Code editor for ${challenge.title}`}
          describedBy="runner-status"
          onChange={onCodeChange}
          onRunShortcut={onRun}
        />
      </div>

      <footer className="flex shrink-0 flex-col border-t border-border bg-card">
        <p id="runner-status" className="sr-only">
          {runnerStatus}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <Terminal aria-hidden="true" className="size-4 shrink-0 text-primary" />
            <h3 className="font-display text-sm font-semibold text-foreground">Test Console</h3>
            {result && <VerdictBadge result={result} submitted={lastAction === 'submit'} />}
            {!result && running && (
              <span className="font-mono text-[11px] text-muted-foreground">
                {pendingAction === 'submit' ? 'Submitting...' : 'Running...'}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onRun}
              disabled={!canRun}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 sm:px-3.5 sm:text-sm"
            >
              {running && pendingAction === 'run' ? (
                <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
              ) : (
                <Play aria-hidden="true" className="size-4" />
              )}
              Run tests
            </button>
            <button
              type="button"
              onClick={onSubmit}
              disabled={!canRun}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:text-sm"
            >
              {running && pendingAction === 'submit' ? (
                <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
              ) : (
                <Send aria-hidden="true" className="size-4" />
              )}
              Submit
            </button>
          </div>
        </div>

        <div aria-live="polite" className="min-h-0">
          {requestError && (
            <p
              role="alert"
              className="bg-destructive/10 px-4 py-3 text-sm leading-relaxed text-foreground sm:px-5"
            >
              {requestError}
            </p>
          )}

          {result && (
            <div className="max-h-56 overflow-y-auto overscroll-contain coding-scroll">
              <RunResults result={result} submitted={lastAction === 'submit'} />
            </div>
          )}

          {!result && !requestError && (
            <div className="flex flex-wrap items-start justify-between gap-2 px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:px-5">
              <span className="flex min-w-0 items-start gap-2">
                {runnerConfigured ? (
                  <CircleCheck aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-success" />
                ) : (
                  <CloudOff aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-destructive" />
                )}
                <span>{runnerStatus}</span>
              </span>
              <span className="shrink-0 font-mono text-[11px]">
                {visibleTestCount} sample · {hiddenTestCount} hidden
              </span>
            </div>
          )}
        </div>
      </footer>
    </section>
  )
}
