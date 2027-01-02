import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { DEFAULT_DESCRIPTION, SITE_URL, getRootGraphJsonLd } from "@/lib/schema";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
  variable: "--font-serif",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Himanshu Ramavat – PHP & TYPO3 Backend Developer",
    template: "%s | Himanshu Ramavat",
  },
  description: DEFAULT_DESCRIPTION,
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
    title: "Himanshu Ramavat – PHP & TYPO3 Backend Developer",
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Himanshu Ramavat – PHP and TYPO3 Backend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Himanshu Ramavat – PHP & TYPO3 Backend Developer",
    description: DEFAULT_DESCRIPTION,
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
  const jsonLd = getRootGraphJsonLd();

  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${plusJakartaSans.variable} ${instrumentSerif.variable} font-sans antialiased leading-7 overflow-x-hidden bg-paper text-ink dark:bg-darkTheme dark:text-[#F3F2EE]`}
      >
        <JsonLd data={jsonLd} />
        <NextTopLoader color="#3B5B84" height={2} showSpinner={false} />
        <SiteShell>{children}</SiteShell>
        {gaId && (
          <>
            <Script id="_next-ga-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
            <Script
              id="_next-ga"
              strategy="lazyOnload"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
          </>
        )}
      </body>
    </html>
  );
}
