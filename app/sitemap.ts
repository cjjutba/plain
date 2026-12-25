import type { MetadataRoute } from "next";

import { BLOCKS, BLOCK_CATEGORIES } from "@/lib/blocks";
import { COMPONENTS, DESIGN_PAGES, DOC_PAGES } from "@/lib/catalog";
import { ICONS } from "@/lib/icons";
import { PRO_PRODUCTS, PRO_SCREENS, PRO_SETS, piecesOf } from "@/lib/pro";
import { SCREENS, SCREEN_CATEGORIES } from "@/lib/screens";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/products",
    "/pricing",
    "/pro",
    "/privacy",
    "/terms",
    "/refunds",
    "/components",
    "/blocks",
    "/screens",
    "/icons",
    ...DOC_PAGES.map((p) => p.href),
    ...DESIGN_PAGES.map((p) => p.href),
    ...COMPONENTS.map((c) => `/components/${c.name}`),
    ...BLOCKS.map((b) => `/blocks/${b.name}`),
    ...PRO_PRODUCTS.flatMap((p) => [`/products/${p.slug}`, ...piecesOf(p).map((piece) => `/products/${p.slug}/${piece.slug}`)]),
    ...[...SCREENS, ...PRO_SCREENS].map((s) => `/screens/${s.name}`),
    ...[...SCREEN_CATEGORIES, ...PRO_SETS].map((g) => `/screens/${g.id}`),
    ...BLOCK_CATEGORIES.map((c) => `/blocks/${c.id}`),
    ...ICONS.map((i) => `/icons/${i.name}`),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
