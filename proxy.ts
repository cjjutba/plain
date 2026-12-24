import { NextResponse, type NextRequest } from "next/server";

import { BLOCKS, BLOCK_CATEGORIES } from "@/lib/blocks";
import { COMPONENTS } from "@/lib/catalog";
import { ICONS } from "@/lib/icons";
import { PRO_PRODUCTS, PRO_SCREENS, PRO_SETS, piecesOf } from "@/lib/pro";
import { SCREENS, SCREEN_CATEGORIES } from "@/lib/screens";

/*
 * With cacheComponents the page shell streams with a 200 before the page can
 * call notFound(), so an unknown name would be a soft 404. Checking the name
 * here, before rendering, makes it a real 404.
 */
const NAMES: Record<string, Set<string>> = {
  components: new Set(COMPONENTS.map((c) => c.name)),
  blocks: new Set([...BLOCKS.map((b) => b.name), ...BLOCK_CATEGORIES.map((c) => c.id), ...PRO_PRODUCTS.map((p) => p.slug)]),
  screens: new Set([...[...SCREENS, ...PRO_SCREENS].map((s) => s.name), ...[...SCREEN_CATEGORIES, ...PRO_SETS].map((g) => g.id)]),
  icons: new Set(ICONS.map((i) => i.name)),
  products: new Set(PRO_PRODUCTS.flatMap((p) => [p.slug, ...piecesOf(p).map((piece) => `${p.slug}/${piece.slug}`)])),
  try: new Set([...BLOCKS, ...SCREENS].map((i) => i.name)),
  view: new Set([...BLOCKS, ...SCREENS].map((i) => i.name)),
};

export function proxy(request: NextRequest) {
  const [, section, ...rest] = request.nextUrl.pathname.split("/");
  const name = rest.join("/");
  if (name.endsWith(".md") || NAMES[section]?.has(name)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
}

/* Page loads only: prefetches and client navigations keep the shared shell. */
export const config = {
  matcher: [
    {
      source: "/(components|blocks|screens|icons|try|view)/:name",
      missing: [
        { type: "header", key: "rsc" },
        { type: "header", key: "next-router-prefetch" },
      ],
    },
    {
      source: "/products/:path+",
      missing: [
        { type: "header", key: "rsc" },
        { type: "header", key: "next-router-prefetch" },
      ],
    },
  ],
};
