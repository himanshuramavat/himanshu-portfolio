'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from './theme-context'
import site from '@/data/site.json'
import { trackContactClick } from '@/lib/analytics'

const navLinks = site.nav

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme()
  const pathname = usePathname()
  const [isScroll, setIsScroll] = useState(false)
  const sideMenuRef = useRef()

  const openMenu = () => {
    sideMenuRef.current.style.transform = 'translateX(-16rem)'
  }
  const closeMenu = () => {
    sideMenuRef.current.style.transform = 'translateX(16rem)'
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 16)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (href) => pathname === href

  return (
    <header
      className={`w-full fixed top-0 left-0 z-50 border-b border-hairline dark:border-[#262624] transition-colors duration-200 ${
        isScroll
          ? 'bg-paper/90 backdrop-blur-md dark:bg-darkTheme/90'
          : 'bg-paper/80 backdrop-blur-sm dark:bg-darkTheme/80'
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-base sm:text-lg font-semibold tracking-tight text-ink dark:text-[#F3F2EE]"
        >
          {site.name}
        </Link>

        <div className="flex items-center gap-6">
          <ul className="hidden md:flex items-center gap-6 text-sm whitespace-nowrap">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => {
                    if (href === '/contact') {
                      trackContactClick({ contactType: 'navigation', sourcePage: pathname })
                    }
                  }}
                  className={`py-2 px-1 inline-block transition-colors ${
                    isActive(href)
                      ? 'text-ink dark:text-[#F3F2EE] font-medium border-b-[1.5px] border-slateAccent dark:border-[#6C8EBA]'
                      : 'text-stoneMuted hover:text-ink dark:text-[#A8A29E] dark:hover:text-[#F3F2EE]'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 rounded-full border border-hairline dark:border-[#262624] flex items-center justify-center text-stoneMuted dark:text-[#A8A29E] hover:border-ink dark:hover:border-[#F3F2EE] hover:text-ink dark:hover:text-[#F3F2EE] transition-colors"
            >
              <span className="relative w-4 h-4 block">
                <FiSun
                  data-theme-icon
                  aria-hidden="true"
                  className={`w-4 h-4 absolute inset-0 transition-all duration-300 ease-out motion-reduce:transition-none ${
                    isDarkMode
                      ? 'opacity-100 rotate-0 scale-100'
                      : 'opacity-0 -rotate-90 scale-75'
                  }`}
                />
                <FiMoon
                  data-theme-icon
                  aria-hidden="true"
                  className={`w-4 h-4 absolute inset-0 transition-all duration-300 ease-out motion-reduce:transition-none ${
                    isDarkMode
                      ? 'opacity-0 rotate-90 scale-75'
                      : 'opacity-100 rotate-0 scale-100'
                  }`}
                />
              </span>
            </button>

            <button
              type="button"
              className="flex md:hidden items-center justify-center w-9 h-9 rounded-full border border-hairline dark:border-[#262624] text-ink dark:text-[#F3F2EE]"
              onClick={openMenu}
              aria-label="Open menu"
            >
              <FaBars className="text-sm" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        ref={sideMenuRef}
        className="flex md:hidden flex-col py-20 px-8 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-paper border-l border-hairline dark:bg-darkHover dark:border-[#262624] dark:text-[#F3F2EE] transition duration-500"
      >
        <button
          type="button"
          className="absolute right-5 top-5 w-9 h-9 flex items-center justify-center rounded-full border border-hairline dark:border-[#262624] cursor-pointer"
          onClick={closeMenu}
          aria-label="Close menu"
        >
          <FaTimes className="text-sm" />
        </button>

        <ul className="flex flex-col gap-5">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <Link
                className={`block py-1 text-base ${
                  isActive(href)
                    ? 'font-medium text-ink dark:text-[#F3F2EE] underline underline-offset-4 decoration-slateAccent'
                    : 'text-stoneMuted dark:text-[#A8A29E]'
                }`}
                onClick={() => {
                  if (href === '/contact') {
                    trackContactClick({ contactType: 'navigation', sourcePage: pathname })
                  }
                  closeMenu()
                }}
                href={href}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default Navbar
