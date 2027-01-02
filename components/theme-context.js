'use client'
import { createContext, useContext } from 'react'

// Shared dark-mode state, provided by SiteShell and consumed anywhere in the app.
export const ThemeContext = createContext({
  isDarkMode: false,
  setIsDarkMode: () => {},
  toggleTheme: () => {},
})

export const useTheme = () => useContext(ThemeContext)
