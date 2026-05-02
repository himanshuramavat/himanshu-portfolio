import Script from 'next/script'

// Privacy-friendly analytics. Set NEXT_PUBLIC_PLAUSIBLE_DOMAIN to enable.
// Defaults to plausible.io; override with NEXT_PUBLIC_PLAUSIBLE_HOST for self-hosted.
export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
  const host = process.env.NEXT_PUBLIC_PLAUSIBLE_HOST ?? 'https://plausible.io'

  if (!domain) return null

  return (
    <Script
      defer
      data-domain={domain}
      src={`${host}/js/script.js`}
      strategy="afterInteractive"
    />
  )
}
