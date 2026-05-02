import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { BackToTop } from '@/components/layout/BackToTop'
import { CursorSpotlight } from '@/components/layout/CursorSpotlight'
import { Analytics } from '@/components/Analytics'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://himanshuramavat.in'),
  title: {
    default: 'Himanshu Ramavat — TYPO3 & PHP Developer',
    template: '%s — Himanshu Ramavat',
  },
  description:
    'Web developer specializing in PHP, TYPO3 CMS, and React. 3+ years building performant, scalable web applications.',
  keywords: ['TYPO3 Developer', 'PHP Developer', 'Web Developer', 'Himanshu Ramavat'],
  authors: [{ name: 'Himanshu Ramavat' }],
  openGraph: {
    title: 'Himanshu Ramavat — TYPO3 & PHP Developer',
    description: 'Web developer specializing in PHP, TYPO3 CMS, and React.',
    url: 'https://himanshuramavat.in',
    siteName: 'Himanshu Ramavat',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Himanshu Ramavat — TYPO3 & PHP Developer',
    description: 'Web developer specializing in PHP, TYPO3 CMS, and React.',
  },
  alternates: {
    canonical: 'https://himanshuramavat.in',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Himanshu Ramavat',
  jobTitle: 'TYPO3 & PHP Developer',
  url: 'https://himanshuramavat.in',
  email: 'himanshuramavat07@gmail.com',
  knowsAbout: ['PHP', 'TYPO3 CMS', 'MySQL', 'JavaScript', 'React JS', 'Docker', 'Git'],
  worksFor: {
    '@type': 'Organization',
    name: 'NITSAN Agency',
  },
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'Gujarat Technological University',
  },
  sameAs: [
    'https://github.com/himanshuramavat',
    'https://www.linkedin.com/in/himanshu-ramavat',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        <ThemeProvider>
          <CursorSpotlight />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}
