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
  type ReactNode,
} from 'react'

const LOADING_SEQUENCE_MS = 5000
const TEAM_NAME = 'INFINITY CODERS'
const TEAM_MEMBERS = '[INSERT YOUR TEAM MEMBER NAMES]'
const LOADING_MESSAGES = [
  'Initializing AI Agent...',
  'Preparing Intelligence...',
  'Connecting AI Systems...',
  'Loading Hackfinity Platform...',
  'Almost Ready...',
] as const
const GATED_PATHS = ['/login', '/sign-up', '/dashboard', '/admin']
const RING_CIRCUMFERENCE = 603.2
const PARTICLES = Array.from({ length: 16 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  size: 2 + (index % 3),
  delay: `${((index * 0.45) % 4).toFixed(2)}s`,
  duration: `${(4 + (index % 4)).toFixed(1)}s`,
}))

type LoadingScreenContextValue = {
  startLoading: () => void
  stopLoading: () => void
}

const LoadingScreenContext = createContext<LoadingScreenContextValue>({
  startLoading: () => {},
  stopLoading: () => {},
})

export function useLoadingScreen() {
  return useContext(LoadingScreenContext)
}

function isGatedPath(pathname: string) {
  return GATED_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`))
}

export function LoadingScreenProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [isLoading, setIsLoading] = useState(true)
  const [messageIndex, setMessageIndex] = useState(0)
  const [runId, setRunId] = useState(0)
  const lastPathname = useRef(pathname)

  const startLoading = useCallback(() => {
    setMessageIndex(0)
    setIsLoading(true)
    setRunId((id) => id + 1)
  }, [])

  const stopLoading = useCallback(() => {
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (!isLoading) return

    const messageIntervalMs = LOADING_SEQUENCE_MS / LOADING_MESSAGES.length
    const messageTimer = window.setInterval(() => {
      setMessageIndex((index) => Math.min(index + 1, LOADING_MESSAGES.length - 1))
    }, messageIntervalMs)
    const hideTimer = window.setTimeout(() => setIsLoading(false), LOADING_SEQUENCE_MS)

    return () => {
      window.clearInterval(messageTimer)
      window.clearTimeout(hideTimer)
    }
  }, [isLoading, runId])

  useEffect(() => {
    if (lastPathname.current === pathname) return
    lastPathname.current = pathname
    if (isGatedPath(pathname)) startLoading()
  }, [pathname, startLoading])

  const value = useMemo(() => ({ startLoading, stopLoading }), [startLoading, stopLoading])

  return (
    <LoadingScreenContext.Provider value={value}>
      {children}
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
  return (
    <div
      role="status"
      aria-live="polite"
      className={`loading-overlay fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-6 transition-[opacity,visibility] duration-500 ${
        isVisible ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
      }`}
    >
      <noscript>
        <style>{'.loading-overlay{display:none!important}'}</style>
      </noscript>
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
                <stop offset="100%" stopColor="#22d3ee" />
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
              className="rounded-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-full">
              <div className="loading-scan absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-transparent via-primary/35 to-transparent" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-xl font-semibold tracking-wide text-foreground">{TEAM_NAME}</p>
          <p className="text-sm text-muted-foreground">{TEAM_MEMBERS}</p>
        </div>

        <p key={messageIndex} className="loading-message h-6 font-mono text-sm text-primary">
          {LOADING_MESSAGES[messageIndex]}
        </p>
      </div>
    </div>
  )
}
