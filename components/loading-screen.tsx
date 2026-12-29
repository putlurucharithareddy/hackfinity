'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react'

const LOADING_SEQUENCE_MS = 5000
const LOADING_FADE_MS = 500
const TEAM_NAME = 'INFINITY CODERS'
const LOADING_MESSAGES = [
  'Initializing AI Agent...',
  'Preparing Intelligence...',
  'Connecting AI Systems...',
  'Loading Hackfinity Platform...',
  'Almost Ready...',
] as const
const GATED_PATHS = ['/super-admin']
const AUTH_PATHS = ['/login', '/sign-up', '/super-admin/login']
const RING_CIRCUMFERENCE = 603.2
const PARTICLES = Array.from({ length: 16 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  size: 2 + (index % 3),
  delay: `${((index * 0.45) % 4).toFixed(2)}s`,
  duration: `${(4 + (index % 4)).toFixed(1)}s`,
}))

type LoadingScreenContextValue = {
  startLoading: () => void
  startPendingLoading: () => void
  stopLoading: () => void
}

const LoadingScreenContext = createContext<LoadingScreenContextValue>({
  startLoading: () => {},
  startPendingLoading: () => {},
  stopLoading: () => {},
})

export function useLoadingScreen() {
  return useContext(LoadingScreenContext)
}

function matchesPath(pathname: string, paths: string[]) {
  return paths.some((path) => pathname === path || pathname.startsWith(`${path}/`))
}

function shouldShowForPath(pathname: string) {
  return matchesPath(pathname, GATED_PATHS) || matchesPath(pathname, AUTH_PATHS)
}

export function LoadingScreenProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [isLoading, setIsLoading] = useState(true)
  const [messageIndex, setMessageIndex] = useState(0)
  const [runId, setRunId] = useState(0)
  const lastPathname = useRef(pathname)
  const pendingRef = useRef(false)
  const pendingTimeoutRef = useRef<number | null>(null)

  const startLoading = useCallback(() => {
    setMessageIndex(0)
    setIsLoading(true)
    setRunId((id) => id + 1)
  }, [])

  const stopLoading = useCallback(() => {
    pendingRef.current = false
    if (pendingTimeoutRef.current !== null) {
      window.clearTimeout(pendingTimeoutRef.current)
      pendingTimeoutRef.current = null
    }
    setIsLoading(false)
  }, [])

  const startPendingLoading = useCallback(() => {
    pendingRef.current = true
    if (pendingTimeoutRef.current !== null) window.clearTimeout(pendingTimeoutRef.current)
    pendingTimeoutRef.current = window.setTimeout(() => {
      pendingRef.current = false
      pendingTimeoutRef.current = null
      setIsLoading(false)
    }, 15000)
    startLoading()
  }, [startLoading])

  useEffect(() => {
    if (!isLoading) return

    const messageIntervalMs = LOADING_SEQUENCE_MS / LOADING_MESSAGES.length
    const messageTimer = window.setInterval(() => {
      setMessageIndex((index) => Math.min(index + 1, LOADING_MESSAGES.length - 1))
    }, messageIntervalMs)
    const hideTimer = pendingRef.current
      ? null
      : window.setTimeout(() => setIsLoading(false), LOADING_SEQUENCE_MS)

    return () => {
      window.clearInterval(messageTimer)
      if (hideTimer !== null) window.clearTimeout(hideTimer)
    }
  }, [isLoading, runId])

  useEffect(() => {
    if (lastPathname.current === pathname) return
    lastPathname.current = pathname

    if (pendingTimeoutRef.current !== null) {
      window.clearTimeout(pendingTimeoutRef.current)
      pendingTimeoutRef.current = null
    }
    pendingRef.current = false

    if (shouldShowForPath(pathname)) startLoading()
    else stopLoading()
  }, [pathname, startLoading, stopLoading])

  useEffect(
    () => () => {
      if (pendingTimeoutRef.current !== null) window.clearTimeout(pendingTimeoutRef.current)
    },
    [],
  )

  const handleNavigationClick = useCallback(
    (event: ReactMouseEvent<HTMLDivElement>) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return
      }
      if (!(event.target instanceof Element)) return

      const anchor = event.target.closest<HTMLAnchorElement>('a[href]')
      if (!anchor || anchor.hasAttribute('download') || anchor.target === '_blank') return

      const destination = new URL(anchor.href, window.location.href)
      if (destination.origin !== window.location.origin || !shouldShowForPath(destination.pathname) || isLoading) return
      if (destination.pathname === window.location.pathname) {
        if (destination.search !== window.location.search) startLoading()
        return
      }

      startPendingLoading()
    },
    [isLoading, startPendingLoading],
  )

  const value = useMemo(
    () => ({ startLoading, startPendingLoading, stopLoading }),
    [startLoading, startPendingLoading, stopLoading],
  )

  return (
    <LoadingScreenContext.Provider value={value}>
      <div className="contents" onClickCapture={handleNavigationClick}>
        {children}
      </div>
      <LoadingOverlay isVisible={isLoading} messageIndex={messageIndex} runId={runId} />
    </LoadingScreenContext.Provider>
  )
}

type LoadingOverlayProps = {
  isVisible: boolean
  messageIndex: number
  runId: number
}

function LoadingOverlay({ isVisible, messageIndex, runId }: LoadingOverlayProps) {
  const restoreScrollTimer = useRef<number | null>(null)
  const previousOverflow = useRef<{ html: string; body: string } | null>(null)

  useEffect(() => {
    const html = document.documentElement
    const body = document.body

    if (restoreScrollTimer.current !== null) {
      window.clearTimeout(restoreScrollTimer.current)
      restoreScrollTimer.current = null
    }

    if (isVisible) {
      if (previousOverflow.current === null) {
        previousOverflow.current = { html: html.style.overflow, body: body.style.overflow }
      }
      html.style.overflow = 'hidden'
      body.style.overflow = 'hidden'
      return
    }

    restoreScrollTimer.current = window.setTimeout(() => {
      const previous = previousOverflow.current
      html.style.overflow = previous?.html ?? ''
      body.style.overflow = previous?.body ?? ''
      previousOverflow.current = null
      restoreScrollTimer.current = null
    }, LOADING_FADE_MS)
  }, [isVisible])

  useEffect(
    () => () => {
      if (restoreScrollTimer.current !== null) window.clearTimeout(restoreScrollTimer.current)
      const previous = previousOverflow.current
      document.documentElement.style.overflow = previous?.html ?? ''
      document.body.style.overflow = previous?.body ?? ''
    },
    [],
  )

  return (
    <div
      role="status"
      aria-live="polite"
      className={`loading-overlay fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden px-6 transition-[opacity,visibility] duration-500 ${
        isVisible ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
      }`}
    >
      <div aria-hidden="true" className="loading-backdrop absolute inset-0" />
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {PARTICLES.map((particle, index) => (
          <span
            key={index}
            className="loading-particle absolute bottom-0 rounded-full bg-primary"
            style={{
              left: particle.left,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <div className="relative flex w-full max-w-sm flex-col items-center gap-8 text-center">
        <p className="font-display text-3xl font-bold tracking-[0.3em] text-foreground">HACKFINITY</p>

        <div className="relative flex size-60 items-center justify-center">
          <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute inset-0 size-full -rotate-90">
            <defs>
              <linearGradient id="loading-ring-gradient" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="96" fill="none" strokeWidth="2" className="stroke-border" />
            <circle
              key={runId}
              cx="100"
              cy="100"
              r="96"
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
              stroke="url(#loading-ring-gradient)"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE}
              className="loading-ring"
              style={{ animationDuration: `${LOADING_SEQUENCE_MS}ms` }}
            />
          </svg>

          <div className="loading-logo relative size-44 rounded-full">
            <Image
              src="/images/team-logo.jpeg"
              alt={`${TEAM_NAME} team logo`}
              fill
              sizes="176px"
              priority
              loading="eager"
              className="rounded-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-full">
              <div className="loading-scan absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-transparent via-primary/35 to-transparent" />
            </div>
          </div>
        </div>

        <p className="text-base tracking-wide text-muted-foreground">
          Created by{' '}
          <span className="font-semibold text-primary drop-shadow-[0_0_10px_var(--primary)]">{TEAM_NAME}</span>
        </p>

        <p key={messageIndex} className="loading-message h-6 font-mono text-sm text-primary">
          {LOADING_MESSAGES[messageIndex]}
        </p>
      </div>
    </div>
  )
}
