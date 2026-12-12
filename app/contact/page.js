import Contact from "@/components/Contact";
import Testimonials from "@/components/Testimonials";

const description =
  "Get in touch with Himanshu Ramavat for PHP, Laravel, TYPO3, or AI integration roles and collaborations.";

export const metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | Himanshu Ramavat", description, url: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pt-20 min-h-screen">
      <Contact />
      <Testimonials />
    </div>
  );
}
