import About from "@/components/About";
import Skills from "@/components/Skills";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbJsonLd, getProfilePageJsonLd } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "About Himanshu Ramavat – PHP & TYPO3 Engineer",
  description:
    "About Himanshu Ramavat, a PHP and TYPO3 Backend Engineer with 4+ years building Laravel apps, Symfony AI bridges, MCP servers, and 20+ TYPO3 upgrades.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="pt-20">
      <JsonLd
        data={[
          getProfilePageJsonLd(),
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <About />
      <Skills />
    </div>
  );
}
