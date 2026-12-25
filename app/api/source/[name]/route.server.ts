import { readFileSync } from "node:fs";
import { join } from "node:path";

import { highlight } from "@/lib/highlight";
import { SCREENS, findScreen } from "@/lib/screens";

/*
 * The file of a free screen as highlighted markup, for its Code tab. It is up to 370 KB,
 * so the page asks for it when someone wants it. An agent reads it in /screens/<name>.md.
 */
export function generateStaticParams() {
  return SCREENS.map((s) => ({ name: s.name }));
}

export async function GET(_request: Request, { params }: RouteContext<"/api/source/[name]">) {
  const { name } = await params;
  const headers = { "Content-Type": "text/plain; charset=utf-8" };
  if (!findScreen(name)) return new Response(`No screen named "${name}".\n`, { status: 404, headers });
  return new Response(await highlight(readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), `components/screens/${name}.tsx`), "utf8")), { headers });
}
