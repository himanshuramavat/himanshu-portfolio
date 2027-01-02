import Header from "@/components/Header";
import IntroAnimation from "@/components/IntroAnimation";
import { buildMetadata } from "@/lib/metadata";
import { CASE_STUDIES, PRIMARY_CASE_STUDY_BY_WORK_SLUG } from "@/data/case-studies";

export const metadata = buildMetadata({
  title: "Himanshu Ramavat – PHP & TYPO3 Backend Developer",
  description:
    "Portfolio of Himanshu Ramavat, a PHP and TYPO3 Backend Developer building Laravel apps, TYPO3 AI extensions, Symfony AI bridges, and 100+ tool MCP servers.",
  path: "/",
});

export default function Home() {
  const caseStudyIndex = CASE_STUDIES.map(({ slug, title, category }) => ({
    slug,
    title,
    category,
  }));

  return (
    // Full-screen intro plays once per page load, then fades out
    // to reveal the hero and featured engineering work.
    <IntroAnimation>
      <Header
        caseStudies={caseStudyIndex}
        primaryCaseStudyByWorkSlug={PRIMARY_CASE_STUDY_BY_WORK_SLUG}
      />
    </IntroAnimation>
  );
}
