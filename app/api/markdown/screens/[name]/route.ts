import { screenMarkdown } from "@/lib/agent";
import { SCREENS } from "@/lib/screens";

/* A screen page as markdown. next.config.ts rewrites /screens/<name>.md here. */
export function generateStaticParams() {
  return SCREENS.map((s) => ({ name: s.name }));
}

export async function GET(_request: Request, { params }: RouteContext<"/api/markdown/screens/[name]">) {
  const { name } = await params;
  const doc = screenMarkdown(name);
  if (!doc) return new Response(`No screen named "${name}".\n`, { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return new Response(doc, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
