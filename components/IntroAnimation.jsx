'use client'
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

// Module-level flag + sessionStorage key: plays once per browser session
// (survives both client-side navigation and full reloads within the tab).
let hasPlayedThisLoad = false
const SESSION_KEY = 'intro_played'

const HOLD_MS = 380
const FADE_MS = 220

const hasSeenIntro = () => {
  if (hasPlayedThisLoad) return true
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

const markIntroSeen = () => {
  hasPlayedThisLoad = true
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    // Ignore storage errors (e.g., restricted browsing contexts).
  }
}

/**
 * Minimal first-load editorial welcome overlay ("Namaste.") with a smoothly
 * drawn slate-blue underline stroke. Plays once per browser session, honours
 * prefers-reduced-motion, and skips immediately on click or key press.
 */
const IntroAnimation = ({ children }) => {
  const [phase, setPhase] = useState(() => (hasPlayedThisLoad ? 'done' : 'playing'))

  useEffect(() => {
    if (phase !== 'playing') return

    const alreadySeen = hasSeenIntro()
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    markIntroSeen()

    const t = setTimeout(
      () => setPhase(alreadySeen || prefersReduced ? 'done' : 'fading'),
      alreadySeen || prefersReduced ? 0 : HOLD_MS
    )
    return () => clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (phase !== 'fading') return
    const t = setTimeout(() => setPhase('done'), FADE_MS)
    return () => clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (phase === 'done') return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [phase])

  if (phase === 'done') return <>{children}</>

  const skip = () => setPhase('fading')

  return (
    <>
      {children}
      <div
        role="status"
        aria-label="Welcome"
        tabIndex={0}
        onClick={skip}
        onKeyDown={skip}
        className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-paper dark:bg-darkTheme
          transition-opacity duration-200 ease-out cursor-pointer
          ${phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <div className="flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="font-serif text-5xl sm:text-6xl leading-[1.15] sm:leading-[1.15] tracking-[-0.01em] text-ink dark:text-[#F3F2EE] select-none"
          >
            Namaste.
          </motion.span>
          <svg
            viewBox="0 0 180 12"
            fill="none"
            className="w-36 sm:w-44 h-3 mt-2"
            aria-hidden="true"
          >
            <motion.path
              d="M4 7C55 3 125 3 176 7"
              stroke="#3B5B84"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.38, delay: 0.1, ease: 'easeInOut' }}
            />
          </svg>
        </div>

        <span className="absolute bottom-8 text-xs text-stoneMuted dark:text-[#A8A29E] tracking-wide select-none">
          Click anywhere or press any key to continue
        </span>
      </div>
    </>
  )
}

export default IntroAnimation
