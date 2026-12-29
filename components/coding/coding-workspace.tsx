'use client'

import { useState, type KeyboardEvent } from 'react'
import { EditorPanel, type CodeRunAction } from '@/components/coding/editor-panel'
import { ProblemBrief } from '@/components/coding/problem-brief'
import {
  CODING_CHALLENGES,
  CODING_LANGUAGES,
  getCodingChallenge,
  type CodeRunResponse,
  type CodingLanguageKey,
} from '@/lib/coding-challenges'

export function CodingWorkspace({
  runnerConfigured,
  runnerLabel,
}: {
  runnerConfigured: boolean
  runnerLabel: string | null
}) {
  const [activeId, setActiveId] = useState(CODING_CHALLENGES[0].id)
  const [languageKey, setLanguageKey] = useState<CodingLanguageKey>('javascript')
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [pendingAction, setPendingAction] = useState<CodeRunAction | null>(null)
  const [lastAction, setLastAction] = useState<CodeRunAction>('run')
  const [result, setResult] = useState<CodeRunResponse | null>(null)
  const [requestError, setRequestError] = useState<string | null>(null)
  const [solvedIds, setSolvedIds] = useState<ReadonlySet<string>>(() => new Set())

  const running = pendingAction !== null
  const activeChallenge = getCodingChallenge(activeId) ?? CODING_CHALLENGES[0]
  const language = CODING_LANGUAGES.find((item) => item.key === languageKey) ?? CODING_LANGUAGES[0]
  const draftKey = `${activeChallenge.id}:${language.key}`
  const code = drafts[draftKey] ?? activeChallenge.starterCode[language.key]

  function selectChallenge(id: string) {
    if (running) return
    setActiveId(id)
    setResult(null)
    setRequestError(null)
  }

  function selectLanguage(key: CodingLanguageKey) {
    if (running) return
    setLanguageKey(key)
    setResult(null)
    setRequestError(null)
  }

  function updateCode(next: string) {
    setDrafts((previous) => ({ ...previous, [draftKey]: next }))
    setRequestError(null)
  }

  function resetCode() {
    if (running) return
    setDrafts((previous) => {
      const next = { ...previous }
      delete next[draftKey]
      return next
    })
    setResult(null)
    setRequestError(null)
  }

  async function runTests(action: CodeRunAction) {
    if (!runnerConfigured || running || code.trim().length === 0) return

    const challengeId = activeChallenge.id
    setPendingAction(action)
    setResult(null)
    setRequestError(null)

    try {
      const response = await fetch('/api/code/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challengeId,
          languageId: language.judge0Id,
          sourceCode: code,
        }),
      })

      let payload: Partial<CodeRunResponse> | null = null
      try {
        payload = (await response.json()) as Partial<CodeRunResponse>
      } catch {
        payload = null
      }

      if (!response.ok) {
        setRequestError(payload?.error ?? 'The code runner could not evaluate your code. Please try again.')
        return
      }

      if (!payload || !Array.isArray(payload.tests) || !payload.verdict) {
        setRequestError('The code runner returned an unexpected response. Please try again.')
        return
      }

      setLastAction(action)
      setResult(payload as CodeRunResponse)

      if (action === 'submit' && payload.verdict === 'accepted') {
        setSolvedIds((previous) => {
          if (previous.has(challengeId)) return previous
          const next = new Set(previous)
          next.add(challengeId)
          return next
        })
      }
    } catch {
      setRequestError('Could not reach the code runner. Check your connection and try again.')
    } finally {
      setPendingAction(null)
    }
  }

  function handleEditorKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (!(event.metaKey || event.ctrlKey) || event.key !== 'Enter') return
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return
    event.preventDefault()
    void runTests('run')
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-6">
      <ProblemBrief
        challenges={CODING_CHALLENGES}
        activeChallenge={activeChallenge}
        onSelect={selectChallenge}
        disabled={running}
        solvedIds={solvedIds}
      />
      <div className="min-w-0 lg:sticky lg:top-24">
        <EditorPanel
          challenge={activeChallenge}
          languageKey={language.key}
          code={code}
          onLanguageChange={selectLanguage}
          onCodeChange={updateCode}
          onReset={resetCode}
          onRun={() => void runTests('run')}
          onSubmit={() => void runTests('submit')}
          onEditorKeyDown={handleEditorKeyDown}
          running={running}
          pendingAction={pendingAction}
          lastAction={lastAction}
          runnerConfigured={runnerConfigured}
          runnerLabel={runnerLabel}
          result={result}
          requestError={requestError}
        />
      </div>
    </div>
  )
}
