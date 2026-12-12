import About from "@/components/About";
import Skills from "@/components/Skills";

const description =
  "Learn about Himanshu Ramavat, a PHP developer with 4+ years of experience in Laravel, Symfony, TYPO3, AI integrations, MCP servers, and backend engineering.";

export const metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About | Himanshu Ramavat", description, url: "/about" },
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      <About />
      <Skills />
    </div>
  );
}
