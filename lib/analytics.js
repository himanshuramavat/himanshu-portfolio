'use client'
import { sendGAEvent } from '@next/third-parties/google'

/**
 * Reusable GA4 event helper built on Next.js's official sendGAEvent API.
 * - Never initializes GA4 a second time (relies on <GoogleAnalytics /> in app/layout.js).
 * - Safely no-ops on SSR, when NEXT_PUBLIC_GA_ID is unset, or if dataLayer throws.
 * - Never forwards PII (emails, phone numbers, names, or form contents).
 */
const trackEvent = (eventName, params = {}) => {
  if (typeof window === 'undefined') return
  if (!process.env.NEXT_PUBLIC_GA_ID) return

  try {
    sendGAEvent('event', eventName, params)
  } catch {
    // Analytics must never break navigation, downloads, or form actions.
  }
}

const getCurrentPath = (sourcePage) => {
  if (sourcePage) return sourcePage
  if (typeof window !== 'undefined') return window.location.pathname || '/'
  return '/'
}

export const trackCvDownload = ({ fileName, fileType = 'pdf', sourcePage } = {}) => {
  trackEvent('cv_download', {
    file_name: fileName || 'cv.pdf',
    file_type: fileType,
    source_page: getCurrentPath(sourcePage),
  })
}

export const trackGithubClick = ({ linkUrl, linkType, sourcePage } = {}) => {
  if (!linkUrl) return
  let resolvedType = linkType
  if (!resolvedType) {
    try {
      const segments = new URL(linkUrl).pathname.split('/').filter(Boolean)
      resolvedType = segments.length >= 2 ? 'repository' : 'profile'
    } catch {
      resolvedType = 'profile'
    }
  }

  trackEvent('github_click', {
    link_url: linkUrl,
    link_type: resolvedType,
    source_page: getCurrentPath(sourcePage),
  })
}

export const trackLinkedinClick = ({ linkUrl, sourcePage } = {}) => {
  if (!linkUrl) return
  trackEvent('linkedin_click', {
    link_url: linkUrl,
    source_page: getCurrentPath(sourcePage),
  })
}

export const trackContactClick = ({ contactType, sourcePage } = {}) => {
  trackEvent('contact_click', {
    contact_type: contactType || 'other',
    source_page: getCurrentPath(sourcePage),
  })
}

export const trackProjectView = ({
  projectName,
  projectCategory,
  engagementType,
  sourcePage,
} = {}) => {
  if (!projectName) return
  const params = {
    project_name: projectName,
    project_category: projectCategory || 'Uncategorized',
    source_page: getCurrentPath(sourcePage),
  }
  if (engagementType) {
    params.engagement_type = engagementType
  }

  trackEvent('project_view', params)
}
