/* eslint-disable react-hooks/set-state-in-effect */
'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { ThemeContext } from './theme-context'

const THEME_TRANSITION_MS = 320

// Client-side shell that wraps every page: owns dark-mode state (persisted
// to localStorage) and renders the shared Navbar + Footer around the page.
const SiteShell = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const transitionTimerRef = useRef(null)

  useEffect(() => {
    if (
      localStorage.theme === 'dark' ||
      (!('theme' in localStorage) &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)
    ) {
      setIsDarkMode(true)
    } else {
      setIsDarkMode(false)
    }
  }, [])

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
      localStorage.theme = 'dark'
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.theme = ''
    }
  }, [isDarkMode])

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current)
      }
      document.documentElement.classList.remove('theme-transitioning')
    }
  }, [])

  const toggleTheme = useCallback(() => {
    const root = document.documentElement
    root.classList.add('theme-transitioning')
    setIsDarkMode((prev) => !prev)

    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current)
    }
    transitionTimerRef.current = setTimeout(() => {
      root.classList.remove('theme-transitioning')
      transitionTimerRef.current = null
    }, THEME_TRANSITION_MS)
  }, [])

  return (
    <ThemeContext.Provider value={{ isDarkMode, setIsDarkMode, toggleTheme }}>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </ThemeContext.Provider>
  )
}

export default SiteShell
