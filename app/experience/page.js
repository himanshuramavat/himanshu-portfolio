import Experience from "@/components/Experience";
import Awards from "@/components/Awards";
import Testimonials from "@/components/Testimonials";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbJsonLd } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Professional Experience – Himanshu Ramavat",
  description:
    "Career timeline, awards, certifications, and LinkedIn recommendations of Himanshu Ramavat across TYPO3, AI Foundation, T3AI, MCP, and 20+ upgrades at NITSAN.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="pt-20 min-h-screen">
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Experience", path: "/experience" },
        ])}
      />
      <Experience />
      <Awards />
      <Testimonials />
    </div>
  );
}
