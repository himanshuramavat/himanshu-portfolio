import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import JsonLd from "@/components/JsonLd";
import ProjectExternalLinks from "@/components/ProjectExternalLinks";
import { CASE_STUDIES, CASE_STUDIES_BY_SLUG } from "@/data/case-studies";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbJsonLd, getCaseStudyJsonLd } from "@/lib/schema";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = CASE_STUDIES_BY_SLUG[slug];
  if (!study) return {};

  return buildMetadata({
    title: study.seoTitle,
    description: study.metaDescription,
    path: `/projects/${study.slug}`,
  });
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const study = CASE_STUDIES_BY_SLUG[slug];

  if (!study) {
    notFound();
  }

  const relatedStudies = (study.relatedSlugs || [])
    .map((relSlug) => CASE_STUDIES_BY_SLUG[relSlug])
    .filter(Boolean);

  const pagePath = `/projects/${study.slug}`;

  return (
    <article className="pt-28 pb-14 max-w-4xl mx-auto px-6">
      <JsonLd
        data={[
          getCaseStudyJsonLd(study),
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: study.title, path: pagePath },
          ]),
        ]}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="text-xs text-stoneMuted dark:text-[#A8A29E] mb-6">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-ink dark:hover:text-[#F3F2EE] transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/projects"
              className="hover:text-ink dark:hover:text-[#F3F2EE] transition-colors"
            >
              Projects
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink dark:text-[#F3F2EE] font-medium">
            {study.title}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="pb-8 border-b border-hairline dark:border-[#262624]">
        <p className="text-xs uppercase tracking-wider text-slateAccent dark:text-[#6C8EBA] font-medium">
          {study.category}
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl leading-[1.2] sm:leading-[1.18] tracking-[-0.01em] text-ink dark:text-[#F3F2EE]">
          {study.title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-stoneMuted dark:text-[#D6D3CD] leading-relaxed">
          {study.summary}
        </p>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-stoneMuted dark:text-[#A8A29E]">
            Role: <span className="text-ink dark:text-[#F3F2EE] font-medium">{study.role}</span>
          </p>
          <ProjectExternalLinks
            links={study.links}
            projectTitle={study.title}
            category={study.category}
            sourcePage={pagePath}
          />
        </div>

        <div className="flex flex-wrap gap-1.5 mt-5">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-0.5 rounded border border-hairline dark:border-[#262624] text-stoneMuted dark:text-[#A8A29E]"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Optional Homepage / Product Screenshot */}
      {study.image && (
        <figure className="mt-8">
          <div className="rounded-xl overflow-hidden border border-hairline dark:border-[#262624] bg-lightHover dark:bg-darkHover">
            <Image
              src={study.image.src}
              alt={study.image.alt}
              width={study.image.width}
              height={study.image.height}
              sizes="(max-width: 896px) 100vw, 848px"
              preload
              fetchPriority="high"
              className="w-full h-auto block"
            />
          </div>
          {study.image.caption && (
            <figcaption className="mt-2.5 text-xs text-stoneMuted dark:text-[#A8A29E] text-center">
              {study.image.caption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Case Study Sections */}
      <div className="mt-10 space-y-10 text-base text-stoneMuted dark:text-[#D6D3CD] leading-relaxed">
        <section aria-labelledby="overview-heading">
          <h2 id="overview-heading" className="font-serif text-2xl sm:text-3xl text-ink dark:text-[#F3F2EE]">
            Project Overview
          </h2>
          <div className="mt-3 space-y-3">
            {study.overview.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="challenge-heading"
          className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-hairline dark:border-[#262624]"
        >
          <div>
            <h2 id="challenge-heading" className="font-serif text-2xl text-ink dark:text-[#F3F2EE]">
              Problem Statement
            </h2>
            <p className="mt-2 text-sm leading-relaxed">{study.problemStatement}</p>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-ink dark:text-[#F3F2EE]">
              Technical Challenge
            </h2>
            <p className="mt-2 text-sm leading-relaxed">{study.technicalChallenge}</p>
          </div>
        </section>

        <section
          aria-labelledby="architecture-heading"
          className="pt-6 border-t border-hairline dark:border-[#262624]"
        >
          <h2 id="architecture-heading" className="font-serif text-2xl sm:text-3xl text-ink dark:text-[#F3F2EE]">
            Architecture & Implementation
          </h2>
          <ul className="mt-3 space-y-2 list-disc pl-5 text-sm sm:text-base">
            {study.architecture.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </section>

        {study.technicalSpecs?.length > 0 && (
          <section
            aria-labelledby="specs-heading"
            className="pt-6 border-t border-hairline dark:border-[#262624]"
          >
            <h2 id="specs-heading" className="font-serif text-2xl sm:text-3xl text-ink dark:text-[#F3F2EE]">
              Technical Specifications
            </h2>
            <dl className="mt-4 grid sm:grid-cols-2 gap-4">
              {study.technicalSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="p-4 rounded-xl border border-hairline dark:border-[#262624] bg-white/60 dark:bg-darkHover"
                >
                  <dt className="text-[11px] uppercase tracking-wider text-stoneMuted dark:text-[#A8A29E] font-medium">
                    {spec.label}
                  </dt>
                  <dd className="mt-1.5 text-sm text-ink dark:text-[#F3F2EE] leading-relaxed">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {study.codeSnippet && (
          <section
            aria-labelledby="usage-heading"
            className="pt-6 border-t border-hairline dark:border-[#262624]"
          >
            <h2 id="usage-heading" className="font-serif text-2xl sm:text-3xl text-ink dark:text-[#F3F2EE]">
              {study.codeSnippet.label}
            </h2>
            <pre className="mt-3 p-4 rounded-xl border border-hairline dark:border-[#262624] bg-[#141413] text-[#F3F2EE] text-xs sm:text-sm overflow-x-auto leading-relaxed">
              <code>{study.codeSnippet.code}</code>
            </pre>
          </section>
        )}

        <section
          aria-labelledby="contribution-heading"
          className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-hairline dark:border-[#262624]"
        >
          <div>
            <h2 id="contribution-heading" className="font-serif text-2xl text-ink dark:text-[#F3F2EE]">
              My Contribution
            </h2>
            <ul className="mt-2 space-y-2 list-disc pl-5 text-sm">
              {study.contribution.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-ink dark:text-[#F3F2EE]">
              Verifiable Outcomes
            </h2>
            <ul className="mt-2 space-y-2 list-disc pl-5 text-sm">
              {study.outcomes.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related Projects */}
        {relatedStudies.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="pt-8 border-t border-hairline dark:border-[#262624]"
          >
            <h2 id="related-heading" className="font-serif text-2xl sm:text-3xl text-ink dark:text-[#F3F2EE]">
              Related Case Studies
            </h2>
            <div className="mt-4 grid sm:grid-cols-3 gap-4">
              {relatedStudies.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/projects/${rel.slug}`}
                  className="group p-4 rounded-xl border border-hairline dark:border-[#262624] bg-white/60 dark:bg-darkHover hover:border-slateAccent dark:hover:border-[#6C8EBA] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-stoneMuted dark:text-[#A8A29E]">
                      {rel.category}
                    </p>
                    <h3 className="mt-1.5 text-sm font-medium text-ink dark:text-[#F3F2EE] group-hover:text-slateAccent dark:group-hover:text-[#6C8EBA] transition-colors">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-slateAccent dark:text-[#6C8EBA]">
                    Read case study <FiArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Contextual Navigation */}
        <section className="pt-8 border-t border-hairline dark:border-[#262624] flex flex-wrap items-center justify-between gap-4 text-sm">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-stoneMuted dark:text-[#A8A29E] hover:text-ink dark:hover:text-[#F3F2EE] transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Projects
          </Link>

          <div className="flex flex-wrap gap-5">
            <Link
              href="/experience"
              className="text-slateAccent dark:text-[#6C8EBA] hover:underline underline-offset-4"
            >
              Experience at NITSAN
            </Link>
            <Link
              href="/about#skills"
              className="text-slateAccent dark:text-[#6C8EBA] hover:underline underline-offset-4"
            >
              Technical Skills
            </Link>
            <Link
              href="/contact"
              className="text-ink dark:text-[#F3F2EE] font-medium hover:underline underline-offset-4"
            >
              Discuss a Project →
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
