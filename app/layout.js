import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";
import SiteShell from "@/components/SiteShell";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://himanshuramavat.in").replace(/\/$/, "");
const DESCRIPTION =
  "Himanshu Ramavat is a PHP Developer with 4+ years of experience building MVC applications, Laravel projects, TYPO3 extensions, AI integrations, and MCP tools.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Himanshu Ramavat",
    template: "%s | Himanshu Ramavat",
  },
  description: DESCRIPTION,
  keywords: [
    "Himanshu Ramavat",
    "PHP Developer",
    "Laravel Developer",
    "Symfony Developer",
    "TYPO3 Developer",
    "AI Integration",
    "MCP Server",
    "Backend Engineer",
  ],
  authors: [{ name: "Himanshu Ramavat", url: SITE_URL }],
  creator: "Himanshu Ramavat",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Himanshu Ramavat",
    title: "Himanshu Ramavat | PHP Developer",
    description: DESCRIPTION,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Himanshu Ramavat, PHP Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Himanshu Ramavat | PHP Developer",
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({ children }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  const sameAs = [
    process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "https://www.linkedin.com/in/himanshu-ramavat",
    process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "https://github.com/himanshuramavat",
    process.env.NEXT_PUBLIC_SOCIAL_TWITTER,
    process.env.NEXT_PUBLIC_SOCIAL_MEDIUM,
    process.env.NEXT_PUBLIC_SOCIAL_DEVTO,
  ].filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Himanshu Ramavat",
        url: SITE_URL,
        jobTitle: "PHP Developer",
        description: DESCRIPTION,
        image: `${SITE_URL}/og.jpg`,
        sameAs,
        knowsAbout: [
          "PHP",
          "Laravel",
          "Symfony",
          "TYPO3",
          "REST APIs",
          "AI Integration",
          "MCP",
          "MySQL",
          "Docker",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Himanshu Ramavat",
        description: DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${plusJakartaSans.variable} ${instrumentSerif.variable} font-sans antialiased leading-7 overflow-x-hidden bg-paper text-ink dark:bg-darkTheme dark:text-[#F3F2EE]`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextTopLoader color="#3B5B84" height={2} showSpinner={false} />
        <SiteShell>{children}</SiteShell>
      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
