import { CASE_STUDIES } from "@/data/case-studies";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://himanshuramavat.in"
).replace(/\/$/, "");

export default function sitemap() {
  const now = new Date();

  const baseRoutes = [
    { path: "", priority: 1, changeFrequency: "monthly" },
    { path: "/about", priority: 0.85, changeFrequency: "monthly" },
    { path: "/experience", priority: 0.85, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.9, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.75, changeFrequency: "monthly" },
  ];

  const projectRoutes = CASE_STUDIES.map((study) => ({
    path: `/projects/${study.slug}`,
    priority: 0.8,
    changeFrequency: "monthly",
  }));

  return [...baseRoutes, ...projectRoutes].map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
