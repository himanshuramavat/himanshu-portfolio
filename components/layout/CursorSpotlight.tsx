'use client'

import { useEffect, useRef, useState } from 'react'

export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isFinePointer || reduced) return
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(true)

    let raf = 0
    let x = 0
    let y = 0

    const onMove = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const node = ref.current
        if (node) {
          node.style.background = `radial-gradient(600px circle at ${x}px ${y}px, color-mix(in oklch, var(--primary) 10%, transparent), transparent 40%)`
        }
      })
    }

    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(600px circle at 50% 50%, color-mix(in oklch, var(--primary) 10%, transparent), transparent 40%)',
      }}
    />
  )
}
