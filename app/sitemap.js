const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://himanshuramavat.in").replace(/\/$/, "");

export default function sitemap() {
  const now = new Date();

  return ["", "/about", "/experience", "/projects", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
