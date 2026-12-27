'use client'
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import { motion } from 'motion/react'
import { FiArrowRight } from 'react-icons/fi'
import site from '@/data/site.json'
import { INQUIRY_TYPES } from '@/lib/contact-constants'
import { trackContactClick, trackGithubClick, trackLinkedinClick } from '@/lib/analytics'
import { ThemeContext } from './theme-context'

const LINKEDIN_URL = process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || 'https://www.linkedin.com/in/himanshu-ramavat'
const GITHUB_URL = process.env.NEXT_PUBLIC_SOCIAL_GITHUB || 'https://github.com/himanshuramavat'
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''

const Contact = () => {
  const { isDarkMode } = useContext(ThemeContext)
  const [result, setResult] = useState('')
  const [sending, setSending] = useState(false)
  const [cooldown, setCooldown] = useState(false)
  const [turnstileReady, setTurnstileReady] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileError, setTurnstileError] = useState('')

  const formLoadedAtRef = useRef(0)
  const turnstileContainerRef = useRef(null)
  const turnstileWidgetIdRef = useRef(null)

  useEffect(() => {
    formLoadedAtRef.current = Date.now()
  }, [])

  const resetTurnstile = useCallback(() => {
    setTurnstileToken('')
    if (typeof window !== 'undefined' && window.turnstile && turnstileWidgetIdRef.current !== null) {
      window.turnstile.reset(turnstileWidgetIdRef.current)
    }
  }, [])

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileReady || !turnstileContainerRef.current) return
    if (typeof window === 'undefined' || !window.turnstile) return

    if (turnstileWidgetIdRef.current !== null) {
      window.turnstile.remove(turnstileWidgetIdRef.current)
      turnstileWidgetIdRef.current = null
    }

    turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: isDarkMode ? 'dark' : 'light',
      callback: (token) => {
        setTurnstileToken(token)
        setTurnstileError('')
      },
      'expired-callback': () => {
        setTurnstileToken('')
      },
      'error-callback': () => {
        setTurnstileToken('')
        setTurnstileError(`Verification failed to load. You can email me directly at ${site.contact.email}.`)
      },
    })

    return () => {
      if (typeof window !== 'undefined' && window.turnstile && turnstileWidgetIdRef.current !== null) {
        window.turnstile.remove(turnstileWidgetIdRef.current)
        turnstileWidgetIdRef.current = null
      }
    }
  }, [turnstileReady, isDarkMode])

  const onSubmit = async (event) => {
    event.preventDefault()
    if (sending || cooldown) return

    const form = event.target
    const formData = new FormData(form)
    if (formData.get('botcheck')) return

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setResult('Please complete the security verification first.')
      return
    }

    setSending(true)
    setResult('Sending....')

    const payload = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      inquiry_type: String(formData.get('inquiry_type') || ''),
      message: String(formData.get('message') || ''),
      botcheck: String(formData.get('botcheck') || ''),
      form_loaded_at: formLoadedAtRef.current,
      turnstile_token: turnstileToken,
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })
      const data = await response.json().catch(() => ({}))

      if (response.ok) {
        trackContactClick({ contactType: 'form', sourcePage: '/contact' })
        setResult('Thanks! Your message has been sent.')
        form.reset()
        formLoadedAtRef.current = Date.now()
        setCooldown(true)
        setTimeout(() => setCooldown(false), 30000)
      } else {
        setResult(
          data?.error
            ? `${data.error} You can email me directly at ${site.contact.email}.`
            : `Something went wrong. You can email me directly at ${site.contact.email}.`
        )
      }
    } catch {
      setResult(`Something went wrong. You can email me directly at ${site.contact.email}.`)
    } finally {
      setSending(false)
      if (TURNSTILE_SITE_KEY) resetTurnstile()
    }
  }

  const submitDisabled = sending || cooldown || (Boolean(TURNSTILE_SITE_KEY) && !turnstileToken)

  return (
    <section id="contact" className="w-full max-w-5xl mx-auto px-6 py-10 sm:py-14 scroll-mt-20">
      {TURNSTILE_SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setTurnstileReady(true)}
          onError={() =>
            setTurnstileError(`Security check failed to load. You can email me directly at ${site.contact.email}.`)
          }
        />
      )}

      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-serif text-4xl sm:text-5xl leading-[1.2] sm:leading-[1.18] tracking-[-0.01em] text-ink dark:text-[#F3F2EE]">
          {site.contact.heading}
        </h1>
        <p className="text-base text-stoneMuted dark:text-[#A8A29E] max-w-2xl mt-2">
          {site.contact.subtitle}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-stoneMuted dark:text-[#A8A29E]">
          <span>
            <strong className="font-medium text-ink dark:text-[#F3F2EE]">Employment:</strong>{' '}
            Full-time PHP, Laravel, Symfony &amp; TYPO3 Backend Developer roles
          </span>
          <span>
            <strong className="font-medium text-ink dark:text-[#F3F2EE]">Technical Projects:</strong>{' '}
            TYPO3 architecture, version upgrades, and AI / MCP integrations
          </span>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-[260px_1fr] gap-10 mt-10 items-start">
        {/* Left: Direct contact info */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="divide-y divide-hairline dark:divide-[#262624] border-y border-hairline dark:border-[#262624] text-sm"
        >
          <div className="py-3.5">
            <p className="text-[11px] uppercase tracking-wider text-stoneMuted dark:text-[#A8A29E]">Email</p>
            <a
              href={`mailto:${site.contact.email}`}
              onClick={() => trackContactClick({ contactType: 'email', sourcePage: '/contact' })}
              className="mt-1 inline-block text-ink dark:text-[#F3F2EE] underline underline-offset-4 decoration-hairline hover:decoration-slateAccent"
            >
              {site.contact.email}
            </a>
          </div>

          <div className="py-3.5">
            <p className="text-[11px] uppercase tracking-wider text-stoneMuted dark:text-[#A8A29E]">Phone</p>
            <a
              href={`tel:${site.contact.phone.replace(/\s+/g, '')}`}
              onClick={() => trackContactClick({ contactType: 'phone', sourcePage: '/contact' })}
              className="mt-1 inline-block text-ink dark:text-[#F3F2EE]"
            >
              {site.contact.phone}
            </a>
          </div>

          <div className="py-3.5">
            <p className="text-[11px] uppercase tracking-wider text-stoneMuted dark:text-[#A8A29E]">LinkedIn</p>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackLinkedinClick({ linkUrl: LINKEDIN_URL, sourcePage: '/contact' })}
              className="mt-1 inline-block text-ink dark:text-[#F3F2EE] underline underline-offset-4 decoration-hairline hover:decoration-slateAccent"
            >
              linkedin.com/in/himanshu-ramavat
            </a>
          </div>

          <div className="py-3.5">
            <p className="text-[11px] uppercase tracking-wider text-stoneMuted dark:text-[#A8A29E]">GitHub</p>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackGithubClick({ linkUrl: GITHUB_URL, linkType: 'profile', sourcePage: '/contact' })
              }
              className="mt-1 inline-block text-ink dark:text-[#F3F2EE] underline underline-offset-4 decoration-hairline hover:decoration-slateAccent"
            >
              github.com/himanshuramavat
            </a>
          </div>

          <div className="py-3.5">
            <p className="text-[11px] uppercase tracking-wider text-stoneMuted dark:text-[#A8A29E]">Location</p>
            <p className="mt-1 text-ink dark:text-[#F3F2EE]">{site.contact.location}</p>
          </div>

          <div className="py-3 flex flex-col gap-1 text-xs">
            <Link
              href="/experience"
              className="py-1.5 inline-block text-slateAccent dark:text-[#6C8EBA] hover:underline underline-offset-4"
            >
              Experience &amp; Recommendations →
            </Link>
            <Link
              href="/projects"
              className="py-1.5 inline-block text-slateAccent dark:text-[#6C8EBA] hover:underline underline-offset-4"
            >
              Engineering Case Studies →
            </Link>
          </div>
        </motion.div>

        {/* Right: Contact form */}
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          onSubmit={onSubmit}
          className="w-full p-6 rounded-2xl border border-hairline dark:border-[#262624] bg-white/60 dark:bg-darkHover"
        >
          <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <div className="flex flex-col gap-4 mb-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-ink dark:text-[#F3F2EE] mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  required
                  maxLength={120}
                  name="name"
                  className="w-full p-3 text-sm outline-none border border-hairline dark:border-[#262624] rounded-lg bg-paper dark:bg-darkTheme text-ink dark:text-[#F3F2EE] placeholder:text-stoneMuted/70 focus:border-slateAccent dark:focus:border-[#6C8EBA] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-ink dark:text-[#F3F2EE] mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@company.com"
                  required
                  maxLength={160}
                  name="email"
                  className="w-full p-3 text-sm outline-none border border-hairline dark:border-[#262624] rounded-lg bg-paper dark:bg-darkTheme text-ink dark:text-[#F3F2EE] placeholder:text-stoneMuted/70 focus:border-slateAccent dark:focus:border-[#6C8EBA] transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-inquiry-type" className="block text-xs font-medium text-ink dark:text-[#F3F2EE] mb-1.5">
                Inquiry Type
              </label>
              <select
                id="contact-inquiry-type"
                name="inquiry_type"
                defaultValue={INQUIRY_TYPES[0]}
                className="w-full p-3 text-sm outline-none border border-hairline dark:border-[#262624] rounded-lg bg-paper dark:bg-darkTheme text-ink dark:text-[#F3F2EE] focus:border-slateAccent dark:focus:border-[#6C8EBA] transition-colors"
              >
                {INQUIRY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-ink dark:text-[#F3F2EE] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows="5"
                placeholder="Share role details or project scope (Laravel, TYPO3, Symfony AI, or MCP)..."
                required
                minLength={10}
                maxLength={5000}
                name="message"
                className="w-full p-3 text-sm outline-none border border-hairline dark:border-[#262624] rounded-lg bg-paper dark:bg-darkTheme text-ink dark:text-[#F3F2EE] placeholder:text-stoneMuted/70 focus:border-slateAccent dark:focus:border-[#6C8EBA] transition-colors resize-y"
              ></textarea>
            </div>

            {TURNSTILE_SITE_KEY && (
              <div>
                <div ref={turnstileContainerRef} className="min-h-[65px]" />
                {turnstileError && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                    {turnstileError}
                  </p>
                )}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={submitDisabled}
            className="py-2.5 px-6 w-max flex items-center justify-center gap-2 text-sm font-medium bg-ink text-paper rounded-lg hover:bg-ink/90 dark:bg-[#F3F2EE] dark:text-darkTheme dark:hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sending ? 'Sending...' : cooldown ? 'Sent ✓' : 'Send message'} <FiArrowRight className="w-4 h-4" />
          </button>

          {result && (
            <p role="status" aria-live="polite" className="mt-4 text-sm text-stoneMuted dark:text-[#D6D3CD]">
              {result}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  )
}

export default Contact
