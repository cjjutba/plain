import type { MetadataRoute } from "next";

import { IS_PREVIEW, SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (IS_PREVIEW) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      /* Crawlers that sell link reports. They bring no visitors. */
      { userAgent: ["SemrushBot", "SERankingBacklinksBot"], disallow: "/" },
      /* Reads thousands of small pages. It keeps the rest of the site. A crawler with a group of its own skips the one for everyone, so /api/ is said again. */
      { userAgent: "Reflectionbot", allow: "/", disallow: ["/api/", "/icons/", "/gradients/", "/products/*/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
