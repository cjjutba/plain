import { findItem } from "@/lib/registry";
import { SCREENS } from "@/lib/screens";
import { wholeScreen } from "@/lib/whole-screen";

/* A screen with all its parts in one file, for the shadcn CLI. next.config.ts rewrites /r/<name>-screen.json here. */
export function generateStaticParams() {
  return SCREENS.map((s) => ({ name: s.name }));
}

export async function GET(_request: Request, { params }: RouteContext<"/api/registry/[name]">) {
  const { name } = await params;
  return findItem(name) ? Response.json(wholeScreen(name)) : Response.json({ error: `No item named "${name}".` }, { status: 404 });
}
