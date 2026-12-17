'use client'
import { LINK_META } from './work-data'
import { trackGithubClick, trackProjectView } from '@/lib/analytics'

export default function ProjectExternalLinks({ links, projectTitle, category, sourcePage }) {
  if (!links) return null

  return (
    <div className="flex flex-wrap gap-2.5">
      {Object.entries(LINK_META).map(([key, { icon: Icon, label }]) =>
        links[key] ? (
          <a
            key={key}
            href={links[key]}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (key === 'github') {
                trackGithubClick({
                  linkUrl: links[key],
                  linkType: 'repository',
                  sourcePage,
                })
              } else {
                trackProjectView({
                  projectName: projectTitle,
                  projectCategory: category,
                  engagementType: 'case_study_external_link',
                  sourcePage,
                })
              }
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-hairline dark:border-[#262624] text-ink dark:text-[#F3F2EE] hover:border-slateAccent dark:hover:border-[#6C8EBA] transition-colors"
          >
            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{label}</span>
          </a>
        ) : null
      )}
    </div>
  )
}
