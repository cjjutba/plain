import type { MetadataRoute } from "next";

import { BLOCKS } from "@/lib/blocks";
import { COMPONENTS, DESIGN_PAGES, DOC_PAGES } from "@/lib/catalog";
import { SCREENS } from "@/lib/screens";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/showcase",
    "/pricing",
    "/pro",
    "/components",
    "/blocks",
    "/screens",
    "/icons",
    ...DOC_PAGES.map((p) => p.href),
    ...DESIGN_PAGES.map((p) => p.href),
    ...COMPONENTS.map((c) => `/components/${c.name}`),
    ...BLOCKS.map((b) => `/blocks/${b.name}`),
    ...SCREENS.map((s) => `/screens/${s.name}`),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
