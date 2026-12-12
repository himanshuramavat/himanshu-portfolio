'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import { socials, trackSocialClick } from './socials'

const Footer = () => {
  const pathname = usePathname()

  return (
    <footer className="mt-16">
      <div className="max-w-5xl mx-auto px-6 py-6 border-t border-hairline dark:border-[#262624] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-stoneMuted dark:text-[#A8A29E]">
          © {new Date().getFullYear()} Himanshu Ramavat. All rights reserved.
        </p>

        <div className="flex items-center gap-4 text-sm">
          {socials.map(({ name, url }) => (
            <a
              key={name}
              href={url}
              target={url.startsWith('mailto:') ? undefined : '_blank'}
              rel={url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              onClick={() => trackSocialClick({ name, url, sourcePage: pathname })}
              className="py-2 px-1.5 text-stoneMuted dark:text-[#A8A29E] hover:text-ink dark:hover:text-[#F3F2EE] transition-colors"
            >
              {name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
