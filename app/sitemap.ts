import type { MetadataRoute } from "next";

import { BLOCKS } from "@/lib/blocks";
import { COMPONENTS, DESIGN_PAGES, DOC_PAGES } from "@/lib/catalog";
import { ICONS } from "@/lib/icons";
import { PRO_PRODUCTS, PRO_SCREENS, PRO_SETS, piecesOf } from "@/lib/pro";
import { SCREENS } from "@/lib/screens";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/products",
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
    ...PRO_PRODUCTS.flatMap((p) => [`/products/${p.slug}`, ...piecesOf(p).map((piece) => `/products/${p.slug}/${piece.slug}`)]),
    ...PRO_SETS.map((s) => `/products/${s.id}`),
    ...[...SCREENS, ...PRO_SCREENS].map((s) => `/screens/${s.name}`),
    ...ICONS.map((i) => `/icons/${i.name}`),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
