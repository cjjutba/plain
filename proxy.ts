import { NextResponse, type NextRequest } from "next/server";

import { BLOCKS } from "@/lib/blocks";
import { COMPONENTS } from "@/lib/catalog";
import { SCREENS } from "@/lib/screens";

/*
 * With cacheComponents the page shell streams with a 200 before the page can
 * call notFound(), so an unknown name would be a soft 404. Checking the name
 * here, before rendering, makes it a real 404.
 */
const NAMES: Record<string, Set<string>> = {
  components: new Set(COMPONENTS.map((c) => c.name)),
  blocks: new Set(BLOCKS.map((b) => b.name)),
  screens: new Set(SCREENS.map((s) => s.name)),
  view: new Set([...BLOCKS, ...SCREENS].map((i) => i.name)),
};

export function proxy(request: NextRequest) {
  const [, section, name] = request.nextUrl.pathname.split("/");
  if (name.endsWith(".md") || NAMES[section]?.has(name)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
}

/* Page loads only: prefetches and client navigations keep the shared shell. */
export const config = {
  matcher: [
    {
      source: "/(components|blocks|screens|view)/:name",
      missing: [
        { type: "header", key: "rsc" },
        { type: "header", key: "next-router-prefetch" },
      ],
    },
  ],
};
