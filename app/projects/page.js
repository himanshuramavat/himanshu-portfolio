import Work from "@/components/Work";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbJsonLd, getProjectsCollectionJsonLd } from "@/lib/schema";
import { CASE_STUDIES, PRIMARY_CASE_STUDY_BY_WORK_SLUG } from "@/data/case-studies";
import work from "@/data/work.json";

export const metadata = buildMetadata({
  title: "PHP, TYPO3 & AI Projects – Himanshu Ramavat",
  description:
    "PHP, TYPO3, and AI projects by Himanshu Ramavat: AI Foundation, 100+ tool MCP server, T3AI, Symfony AI bridges, T3 DataTable, php-ci Docker, and Laravel.",
  path: "/projects",
});

export default function ProjectsPage() {
  const collectionItems = work.items.map((item) => ({
    title: item.title,
    url:
      PRIMARY_CASE_STUDY_BY_WORK_SLUG[item.slug] ||
      item.links?.github ||
      item.links?.live ||
      `/projects#${item.slug}`,
  }));

  return (
    <div className="pt-20 min-h-screen">
      <JsonLd
        data={[
          getProjectsCollectionJsonLd(collectionItems),
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
        ]}
      />
      <Work caseStudies={CASE_STUDIES} />
    </div>
  );
}
