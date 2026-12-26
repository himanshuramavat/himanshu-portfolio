import site from "@/data/site.json";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://himanshuramavat.in"
).replace(/\/$/, "");

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const DEFAULT_DESCRIPTION =
  "Himanshu Ramavat is a PHP & TYPO3 Backend Developer with 4+ years of experience building Laravel applications, TYPO3 extensions, Symfony AI integrations, and MCP servers.";

export const getSameAsUrls = () =>
  [
    process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "https://www.linkedin.com/in/himanshu-ramavat",
    process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "https://github.com/himanshuramavat",
    process.env.NEXT_PUBLIC_SOCIAL_TWITTER,
    process.env.NEXT_PUBLIC_SOCIAL_MEDIUM,
    process.env.NEXT_PUBLIC_SOCIAL_DEVTO,
  ].filter(Boolean);

export const getRootGraphJsonLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: site.name,
      url: SITE_URL,
      jobTitle: "PHP & TYPO3 Backend Developer",
      description: DEFAULT_DESCRIPTION,
      image: `${SITE_URL}/og.jpg`,
      email: site.contact.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bhavnagar",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Gyanmanjari Institute Of Technology - GTU",
      },
      worksFor: {
        "@type": "Organization",
        name: "NITSAN: TYPO3 Agency",
        url: "https://nitsantech.de/",
      },
      sameAs: getSameAsUrls(),
      knowsAbout: [
        "PHP",
        "Laravel",
        "Symfony",
        "TYPO3",
        "REST APIs",
        "AI Integration",
        "Model Context Protocol (MCP)",
        "Symfony AI",
        "MySQL",
        "MariaDB",
        "Docker",
        "GitHub Actions",
        "GitLab CI",
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: site.name,
      description: DEFAULT_DESCRIPTION,
      publisher: { "@id": PERSON_ID },
    },
  ],
});

export const getBreadcrumbJsonLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: item.name,
    item:
      item.path === "/"
        ? SITE_URL
        : item.path.startsWith("http")
        ? item.path
        : `${SITE_URL}${item.path}`,
  })),
});

export const getProfilePageJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/about#profile`,
  url: `${SITE_URL}/about`,
  name: "About Himanshu Ramavat – PHP & TYPO3 Engineer",
  mainEntity: { "@id": PERSON_ID },
  isPartOf: { "@id": WEBSITE_ID },
});

export const getContactPageJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contact#contact`,
  url: `${SITE_URL}/contact`,
  name: "Contact Himanshu Ramavat – PHP Developer",
  mainEntity: { "@id": PERSON_ID },
  isPartOf: { "@id": WEBSITE_ID },
});

export const getProjectsCollectionJsonLd = (projects = []) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/projects#collection`,
  url: `${SITE_URL}/projects`,
  name: "PHP, TYPO3 & AI Projects – Himanshu Ramavat",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": PERSON_ID },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: projects.map((project, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: project.title,
      url: project.url.startsWith("http") ? project.url : `${SITE_URL}${project.url}`,
    })),
  },
});

export const getCaseStudyJsonLd = (study) => {
  const sameAs = Object.values(study.links || {}).filter(Boolean);
  const schemaType = study.schemaType || "CreativeWork";
  return {
    "@context": "https://schema.org",
    "@type": schemaType,
    "@id": `${SITE_URL}/projects/${study.slug}#work`,
    url: `${SITE_URL}/projects/${study.slug}`,
    name: study.title,
    headline: study.title,
    description: study.metaDescription,
    author: { "@id": PERSON_ID },
    creator: { "@id": PERSON_ID },
    keywords: study.tags?.join(", "),
    isPartOf: { "@id": WEBSITE_ID },
    ...(study.codeRepository ? { codeRepository: study.codeRepository } : {}),
    ...(study.programmingLanguage?.length
      ? { programmingLanguage: study.programmingLanguage }
      : {}),
    ...(study.image?.src ? { image: `${SITE_URL}${study.image.src}` } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
};
