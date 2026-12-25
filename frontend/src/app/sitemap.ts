import type { MetadataRoute } from "next";

import { getProjectSlugs } from "@/lib/mdx";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/projects` },
    ...getProjectSlugs().map((slug) => ({
      url: `${SITE_URL}/projects/${slug}`,
    })),
  ];
}
