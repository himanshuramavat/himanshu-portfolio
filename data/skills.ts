export type Skill = {
  name: string
  level?: 'beginner' | 'intermediate' | 'expert'
  icon?: string
}

// simple-icons slugs — https://simpleicons.org
export const skillIcons: Record<string, string> = {
  PHP: 'php',
  'TYPO3 CMS': 'typo3',
  TYPO3: 'typo3',
  MySQL: 'mysql',
  Python: 'python',
  JavaScript: 'javascript',
  'React JS': 'react',
  HTML: 'html5',
  CSS: 'css3',
  'OpenAI API': 'openai',
  'Gemini API': 'googlegemini',
  'Claude API': 'anthropic',
  Git: 'git',
  GitHub: 'github',
  GitLab: 'gitlab',
  Bitbucket: 'bitbucket',
  Docker: 'docker',
  Ubuntu: 'ubuntu',
  WordPress: 'wordpress',
}

export type SkillGroup = {
  category: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Backend',
    skills: [
      { name: 'PHP', level: 'expert' },
      { name: 'TYPO3 CMS', level: 'expert' },
      { name: 'MySQL', level: 'expert' },
      { name: 'PHP MVC', level: 'expert' },
      { name: 'Fluid Templates', level: 'expert' },
      { name: 'Python', level: 'beginner' },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'JavaScript', level: 'intermediate' },
      { name: 'React JS', level: 'intermediate' },
      { name: 'HTML', level: 'expert' },
      { name: 'CSS', level: 'expert' },
    ],
  },
  {
    category: 'APIs & Integrations',
    skills: [
      { name: 'OpenAI API', level: 'intermediate' },
      { name: 'Gemini API', level: 'intermediate' },
      { name: 'Claude API', level: 'intermediate' },
      { name: 'REST APIs', level: 'expert' },
    ],
  },
  {
    category: 'DevOps & Tools',
    skills: [
      { name: 'Git', level: 'expert' },
      { name: 'GitHub', level: 'expert' },
      { name: 'GitLab', level: 'expert' },
      { name: 'Bitbucket', level: 'intermediate' },
      { name: 'Docker', level: 'intermediate' },
      { name: 'Ubuntu', level: 'intermediate' },
      { name: 'CI/CD', level: 'beginner' },
    ],
  },
  {
    category: 'CMS',
    skills: [
      { name: 'TYPO3', level: 'expert' },
      { name: 'WordPress', level: 'beginner' },
    ],
  },
]
