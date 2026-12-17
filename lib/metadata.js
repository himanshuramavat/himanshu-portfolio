import { SITE_URL } from "./schema";

export function buildMetadata({ title, description, path = "/" }) {
  const canonical = path === "/" ? "/" : path;
  const fullUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: fullUrl,
      siteName: "Himanshu Ramavat",
      title,
      description,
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
      title,
      description,
      images: ["/og.jpg"],
    },
  };
}
