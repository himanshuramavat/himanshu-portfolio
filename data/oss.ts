export type OssItem = {
  id: number
  title: string
  description: string
  url?: string
  type: 'extension' | 'contribution' | 'talk' | 'article'
  meta?: string
}

// TODO: Replace with real TER extensions, GitHub PRs, talks, articles.
export const ossItems: OssItem[] = [
  {
    id: 1,
    title: 'TYPO3 Extension Contributions',
    description:
      'Contributing to NITSAN open-source TYPO3 extensions on GitHub — bug fixes, features, and compatibility patches.',
    url: 'https://github.com/nitsan-technologies',
    type: 'contribution',
    meta: 'GitHub',
  },
  {
    id: 2,
    title: 'Personal GitHub',
    description:
      'Public repositories: utilities, learning experiments, and side projects in PHP, React, and TYPO3.',
    url: 'https://github.com/himanshuramavat',
    type: 'extension',
    meta: 'github.com/himanshuramavat',
  },
  {
    id: 3,
    title: 'Technical Writing',
    description:
      'Sharing TYPO3 tips, PHP patterns, and AI-integration walkthroughs on Hashnode.',
    url: '/blog',
    type: 'article',
    meta: 'Blog',
  },
  {
    id: 4,
    title: 'TYPO3 Community',
    description:
      'Active in TYPO3 Slack and forums — answering questions, sharing solutions, learning from peers.',
    type: 'contribution',
    meta: 'typo3.slack.com',
  },
]
