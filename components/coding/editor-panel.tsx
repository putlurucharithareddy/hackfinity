'use client'

import type { KeyboardEvent, ReactNode } from 'react'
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
import {
  CODING_LANGUAGES,
  HIDDEN_TESTS_PER_CHALLENGE,
  type CodeRunProvider,
  type CodeRunResponse,
  type CodeRunTestResult,
  type CodingChallenge,
  type CodingLanguageKey,
} from '@/lib/coding-challenges'

export type CodeRunAction = 'run' | 'submit'

const providerLabels: Record<CodeRunProvider, string> = {
  judge0: 'Judge0',
  piston: 'Piston',
  wandbox: 'Wandbox',
}

const statusMeta: Record<CodeRunTestResult['status'], { label: string; icon: ReactNode; tone: string }> = {
  passed: {
    label: 'Passed',
    icon: <CircleCheck aria-hidden="true" className="size-4 text-accent" />,
    tone: 'text-foreground',
  },
  failed: {
    label: 'Wrong answer',
    icon: <CircleX aria-hidden="true" className="size-4 text-destructive" />,
    tone: 'text-foreground',
  },
  timeout: {
    label: 'Time limit exceeded',
    icon: <Clock3 aria-hidden="true" className="size-4 text-destructive" />,
    tone: 'text-foreground',
  },
  runtime_error: {
    label: 'Runtime error',
    icon: <TriangleAlert aria-hidden="true" className="size-4 text-destructive" />,
    tone: 'text-foreground',
  },
  compile_error: {
    label: 'Compilation error',
    icon: <TriangleAlert aria-hidden="true" className="size-4 text-destructive" />,
    tone: 'text-foreground',
  },
  error: {
    label: 'Runner error',
    icon: <TriangleAlert aria-hidden="true" className="size-4 text-destructive" />,
    tone: 'text-foreground',
  },
}

function OutputBlock({ label, value, fallback = '(no output)' }: { label: string; value: string | null; fallback?: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <span className="font-medium text-muted-foreground">{label}</span>
      <pre className="overflow-x-auto rounded-lg border border-border bg-background px-3 py-2 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
        {value && value.length > 0 ? value : fallback}
      </pre>
    </div>
  )
}

function TestResultRow({ test }: { test: CodeRunTestResult }) {
  const meta = statusMeta[test.status]
  const showDetails = test.input !== null || test.message !== null || test.actualOutput !== null
  const rowContent = (
    <>
      <span className="flex min-w-0 items-center gap-2">
        {meta.icon}
        <span className="truncate font-medium text-foreground">{test.label}</span>
        <span className={`shrink-0 text-xs ${meta.tone}`}>{meta.label}</span>
      </span>
      <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
        {test.runtimeMs !== null && <span className="font-mono">{test.runtimeMs} ms</span>}
        {showDetails && <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />}
      </span>
    </>
  )
  const rowClass = 'flex items-center justify-between gap-3 px-3 py-2.5 text-sm'

  if (!showDetails) {
    return (
      <li className="rounded-xl border border-border bg-secondary/40">
        <div className={rowClass}>{rowContent}</div>
      </li>
    )
  }

  return (
    <li className="group rounded-xl border border-border bg-secondary/40">
      <details open={test.status !== 'passed' && test.input !== null}>
        <summary className={`${rowClass} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>{rowContent}</summary>
        <div className="flex flex-col gap-3 border-t border-border px-3 py-3 text-xs">
          {test.hidden && (
            <p className="leading-relaxed text-muted-foreground">
              This test is hidden. Its input and expected output stay on the server.
            </p>
          )}
          {test.input !== null && <OutputBlock label="Input" value={test.input} />}
          {test.expectedOutput !== null && <OutputBlock label="Expected output" value={test.expectedOutput} />}
          {test.actualOutput !== null && <OutputBlock label="Your output" value={test.actualOutput} />}
          {test.message && (
            <div className="flex flex-col gap-1">
              <span className="font-medium text-muted-foreground">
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
    <section aria-label="Test results" className="border-t border-border bg-background/60 px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {accepted ? (
            <CircleCheck aria-hidden="true" className="size-5 text-accent" />
          ) : (
            <CircleX aria-hidden="true" className="size-5 text-destructive" />
          )}
          <h3 className="font-display text-base font-semibold text-foreground">{headline}</h3>
        </div>
        {(result.summary || result.provider) && (
          <p className="font-mono text-xs text-muted-foreground">
            {result.summary && `${passed} of ${total} tests passed`}
            {result.summary && result.provider && ' · '}
            {result.provider && `${providerLabels[result.provider]} runner`}
          </p>
        )}
      </div>

      {result.error && (
        <p role="alert" className="mt-3 rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2.5 text-sm leading-relaxed text-foreground">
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

export function EditorPanel({
  challenge,
  languageKey,
  code,
  onLanguageChange,
  onCodeChange,
  onReset,
  onRun,
  onSubmit,
  onEditorKeyDown,
  running,
  pendingAction,
  lastAction,
  runnerConfigured,
  runnerLabel,
  result,
  requestError,
}: {
  challenge: CodingChallenge
  languageKey: CodingLanguageKey
  code: string
  onLanguageChange: (key: CodingLanguageKey) => void
  onCodeChange: (value: string) => void
  onReset: () => void
  onRun: () => void
  onSubmit: () => void
  onEditorKeyDown: (event: KeyboardEvent<HTMLTextAreaElement>) => void
  running: boolean
  pendingAction: CodeRunAction | null
  lastAction: CodeRunAction
  runnerConfigured: boolean
  runnerLabel: string | null
  result: CodeRunResponse | null
  requestError: string | null
}) {
  const visibleCount = challenge.tests.length
  const hiddenCount = HIDDEN_TESTS_PER_CHALLENGE
  const totalCount = visibleCount + hiddenCount
  const actionsDisabled = !runnerConfigured || running || code.trim().length === 0
  const runnerStatus = !runnerConfigured
    ? 'No code runner is configured on this server. Run tests is disabled, but you can still edit code and check the examples.'
    : runnerLabel === 'Judge0'
      ? `Judge0 runner connected. Run tests or Submit to check ${totalCount} cases in an isolated sandbox.`
      : `Free ${runnerLabel ?? 'Piston'} runner ready. Run tests or Submit to check ${totalCount} cases in Python, JavaScript, C++, and Java.`

  return (
    <section
      aria-labelledby="workbench-heading"
      className="overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-background/60"
    >
      <header className="flex flex-col gap-4 border-b border-border bg-secondary/60 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-background text-accent">
            <Terminal aria-hidden="true" className="size-4" />
          </span>
          <div className="flex min-w-0 flex-col">
            <h2 id="workbench-heading" className="font-display text-base font-semibold text-foreground">
              Workbench
            </h2>
            <p className="truncate text-xs text-muted-foreground">
              {visibleCount} sample tests · {hiddenCount} hidden tests
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="coding-language" className="sr-only">
            Programming language
          </label>
          <select
            id="coding-language"
            value={languageKey}
            disabled={running}
            onChange={(event) => onLanguageChange(event.target.value as CodingLanguageKey)}
            className="h-9 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:opacity-60 sm:flex-none"
          >
            {CODING_LANGUAGES.map((language) => (
              <option key={language.key} value={language.key}>
                {language.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={onReset}
            disabled={running}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Reset
          </button>
        </div>
      </header>

      <div className="flex items-center justify-between gap-3 border-b border-border bg-background/60 px-4 py-2 text-xs text-muted-foreground sm:px-5">
        <span>Starter code is editable. Your draft stays in this tab only.</span>
        <span className="hidden shrink-0 font-mono sm:inline">Ctrl/⌘ + Enter</span>
      </div>

      <label htmlFor="solution-code" className="sr-only">
        Your {CODING_LANGUAGES.find((language) => language.key === languageKey)?.label ?? ''} solution for {challenge.title}
      </label>
      <textarea
        id="solution-code"
        value={code}
        readOnly={running}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        wrap="off"
        rows={18}
        onChange={(event) => onCodeChange(event.target.value)}
        onKeyDown={onEditorKeyDown}
        aria-describedby="runner-status"
        className="block min-h-80 w-full resize-y bg-background px-4 py-4 font-mono text-[13px] leading-6 text-foreground caret-accent outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/50 read-only:opacity-80 sm:px-5"
      />

      <div className="flex flex-col gap-3 border-t border-border bg-card px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p id="runner-status" className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          {runnerConfigured ? (
            <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
          ) : (
            <CloudOff aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
          )}
          <span>{runnerStatus}</span>
        </p>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onRun}
            disabled={actionsDisabled}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pendingAction === 'run' ? (
              <LoaderCircle aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
            ) : (
              <Play aria-hidden="true" className="size-4" />
            )}
            {pendingAction === 'run' ? 'Running tests' : 'Run tests'}
          </button>
          <button
            type="button"
            onClick={onSubmit}
            disabled={actionsDisabled}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pendingAction === 'submit' ? (
              <LoaderCircle aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
            ) : (
              <Send aria-hidden="true" className="size-4" />
            )}
            {pendingAction === 'submit' ? 'Submitting' : 'Submit'}
          </button>
        </div>
      </div>

      <div aria-live="polite">
        {requestError && (
          <p role="alert" className="border-t border-border bg-destructive/10 px-4 py-3 text-sm leading-relaxed text-foreground sm:px-5">
            {requestError}
          </p>
        )}
        {result && <RunResults result={result} submitted={lastAction === 'submit'} />}
      </div>
    </section>
  )
}
