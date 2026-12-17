import Header from "@/components/Header";
import IntroAnimation from "@/components/IntroAnimation";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Himanshu Ramavat – PHP & TYPO3 Backend Developer",
  description:
    "Portfolio of Himanshu Ramavat, a PHP and TYPO3 Backend Developer building Laravel apps, TYPO3 AI extensions, Symfony AI bridges, and 100+ tool MCP servers.",
  path: "/",
});

export default function Home() {
  return (
    // Full-screen intro plays once per page load, then fades out
    // to reveal the hero and featured engineering work.
    <IntroAnimation>
      <Header />
    </IntroAnimation>
  );
}
