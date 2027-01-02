'use client'

/**
 * Reusable GA4 event helper paired with the deferred gtag.js loader in app/layout.js.
 * - Uses the standard `arguments` push format expected by gtag.js so events fired
 *   before the `lazyOnload` script finishes are queued and processed in order.
 * - Safely no-ops on SSR, when NEXT_PUBLIC_GA_ID is unset, or if dataLayer throws.
 * - Never forwards PII (emails, phone numbers, names, or form contents).
 */
function pushToDataLayer() {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(arguments)
}

const trackEvent = (eventName, params = {}) => {
  if (typeof window === 'undefined') return
  if (!process.env.NEXT_PUBLIC_GA_ID) return

  try {
    pushToDataLayer('event', eventName, params)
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
