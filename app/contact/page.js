import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbJsonLd, getContactPageJsonLd } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Contact Himanshu Ramavat – PHP Developer",
  description:
    "Contact Himanshu Ramavat for full-time PHP, Laravel, and TYPO3 developer roles or technical architecture and AI / MCP integration inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="pt-20 min-h-screen">
      <JsonLd
        data={[
          getContactPageJsonLd(),
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <Contact />
    </div>
  );
}
