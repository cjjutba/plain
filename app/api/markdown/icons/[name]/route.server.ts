import { iconMarkdown } from "@/lib/agent";
import { ahead } from "@/lib/ahead";
import { ICONS } from "@/lib/icons";

/* An icon page as markdown. next.config.ts rewrites /icons/<name>.md here. */
export function generateStaticParams() {
  return ahead(ICONS.map((i) => ({ name: i.name })));
}

export async function GET(_request: Request, { params }: RouteContext<"/api/markdown/icons/[name]">) {
  const { name } = await params;
  const doc = iconMarkdown(name);
  if (!doc) return new Response(`No icon named "${name}".\n`, { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return new Response(doc, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
