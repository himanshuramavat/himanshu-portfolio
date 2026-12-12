import Experience from "@/components/Experience";
import Awards from "@/components/Awards";
import Testimonials from "@/components/Testimonials";

const description =
  "Professional experience, awards, certifications, and recommendations of Himanshu Ramavat across TYPO3, Laravel, Symfony, and AI integrations.";

export const metadata = {
  title: "Experience",
  description,
  alternates: { canonical: "/experience" },
  openGraph: { title: "Experience | Himanshu Ramavat", description, url: "/experience" },
};

export default function ExperiencePage() {
  return (
    <div className="pt-20 min-h-screen">
      <Experience />
      <Awards />
      <Testimonials />
    </div>
  );
}
