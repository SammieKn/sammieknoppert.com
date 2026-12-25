import type { Metadata } from "next";

import { GITHUB, LINKEDIN } from "@/constants/links";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://sammieknoppert.com"
).replace(/\/$/, "");
export const SITE_NAME = "Sammie Knoppert";

/** PNG on purpose: LinkedIn does not reliably show WebP previews. */
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Sammie Knoppert Portfolio",
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}

/**
 * Metadata for a subpage: its own canonical URL and social preview.
 * The root layout appends the site name to the title.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageMetadataOptions): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      images: [OG_IMAGE],
      locale: "en_US",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

const personId = `${SITE_URL}/#person`;
const websiteId = `${SITE_URL}/#website`;

/** Tells search engines that this site is about, and by, Sammie Knoppert. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: "sammieknoppert.com",
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/images/avatar/avatar_hero.webp`,
      jobTitle: "Product Owner",
      worksFor: { "@type": "Organization", name: "Arcadis" },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Delft University of Technology",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Amsterdam University of Applied Sciences",
        },
      ],
      sameAs: [LINKEDIN, GITHUB],
    },
  ],
};
