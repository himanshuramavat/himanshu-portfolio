export type Project = {
  id: number
  title: string
  description: string
  tags: string[]
  liveUrl?: string
  githubUrl?: string
  imageUrl?: string
  year?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Custom TYPO3 Extensions',
    description:
      'Built frontend plugins and backend modules extending TYPO3 Core functionality. Implemented business logic to improve client website functionality across multiple projects at NITSAN Agency.',
    tags: ['TYPO3', 'PHP'],
    year: '2024',
    featured: true,
  },
  {
    id: 2,
    title: 'AI Content Integration',
    description:
      'Enhanced web application capabilities by integrating OpenAI, Gemini, and Claude APIs, enabling AI-powered content generation and seamless data exchange for client products.',
    tags: ['PHP', 'API'],
    year: '2024',
    featured: true,
  },
  {
    id: 3,
    title: 'TYPO3 Upgrade Projects',
    description:
      'Managed TYPO3 upgrade projects ensuring compatibility and maintaining system stability throughout the process. Handled version migrations across client sites at NITSAN Agency.',
    tags: ['TYPO3', 'PHP'],
    year: '2023',
    featured: true,
  },
  {
    id: 4,
    title: 'Digital Society',
    description:
      'Community web platform built with PHP. Features include user management, and social interaction modules. Developed as a college project demonstrating full PHP MVC architecture.',
    tags: ['PHP', 'Full-Stack'],
    year: '2022',
    featured: false,
  },
  {
    id: 5,
    title: 'Fashion Design Portfolio',
    description:
      'Web application for a fashion design portfolio built with PHP. Allows designers to showcase collections and manage their work. College project demonstrating PHP backend skills.',
    tags: ['PHP', 'Full-Stack'],
    year: '2022',
    featured: false,
  },
  {
    id: 6,
    title: 'Weather App',
    description:
      'Real-time weather application built with React JS. Fetches live weather data via API and displays current conditions and forecasts. Developed during college to learn React fundamentals.',
    tags: ['React', 'API'],
    year: '2022',
    featured: false,
  },
  {
    id: 7,
    title: 'News App',
    description:
      'React-based news aggregator that fetches and displays articles by category. Built during college to practice React JS state management, API integration, and component design.',
    tags: ['React', 'API'],
    year: '2022',
    featured: false,
  },
  {
    id: 8,
    title: 'Text Utility Toolkit',
    description:
      'React utility app for text manipulation: word count, case conversion, removing extra spaces, and clipboard copy. College project built to learn React JS fundamentals.',
    tags: ['React'],
    year: '2021',
    featured: false,
  },
]

export const projectTags = ['All', 'PHP', 'TYPO3', 'React', 'API', 'Full-Stack'] as const
