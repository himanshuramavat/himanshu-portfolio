'use client'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLinkedin, faGithub, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { FiMail } from 'react-icons/fi'
import { trackContactClick, trackGithubClick, trackLinkedinClick } from '@/lib/analytics'

// Social links default to Himanshu Ramavat's resume profiles and can be
// overridden via NEXT_PUBLIC_SOCIAL_* env vars.
export const socials = [
  {
    name: 'GitHub',
    icon: faGithub,
    url: process.env.NEXT_PUBLIC_SOCIAL_GITHUB || 'https://github.com/himanshuramavat',
  },
  {
    name: 'LinkedIn',
    icon: faLinkedin,
    url: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || 'https://www.linkedin.com/in/himanshu-ramavat',
  },
  {
    name: 'X',
    icon: faXTwitter,
    url: process.env.NEXT_PUBLIC_SOCIAL_TWITTER,
  },
  {
    name: 'Email',
    IconComponent: FiMail,
    url: 'mailto:himanshuramavat07@gmail.com',
  },
].filter((s) => s.url)

export const trackSocialClick = ({ name, url, sourcePage }) => {
  if (!url) return
  if (name === 'GitHub' || url.includes('github.com')) {
    trackGithubClick({ linkUrl: url, linkType: 'profile', sourcePage })
  } else if (name === 'LinkedIn' || url.includes('linkedin.com')) {
    trackLinkedinClick({ linkUrl: url, sourcePage })
  } else if (name === 'Email' || url.startsWith('mailto:')) {
    trackContactClick({ contactType: 'email', sourcePage })
  }
}

// Simple inline row of minimal circular social icon links.
export const SocialIcons = ({ className = '', sourcePage }) => {
  if (socials.length === 0) return null

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {socials.map(({ name, icon, IconComponent, url }) => (
        <a
          key={name}
          target={url.startsWith('mailto:') ? undefined : '_blank'}
          rel={url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          href={url}
          aria-label={name}
          title={name}
          onClick={() => trackSocialClick({ name, url, sourcePage })}
          className='w-9 h-9 rounded-full border border-hairline dark:border-[#262624] flex items-center justify-center text-stoneMuted dark:text-[#A8A29E] hover:border-ink dark:hover:border-[#F3F2EE] hover:text-ink dark:hover:text-[#F3F2EE] transition-colors'
        >
          {IconComponent ? (
            <IconComponent className='w-4 h-4' />
          ) : (
            <FontAwesomeIcon icon={icon} className='text-sm' />
          )}
        </a>
      ))}
    </div>
  )
}
