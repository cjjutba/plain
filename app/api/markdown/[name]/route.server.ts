import { componentMarkdown } from "@/lib/agent";
import { COMPONENTS } from "@/lib/catalog";

/*
 * A component page as markdown. next.config.ts rewrites
 * /components/<name>.md here, so an agent can add ".md" to any component URL.
 * One file per component is written at build time.
 */
export function generateStaticParams() {
  return COMPONENTS.map((c) => ({ name: c.name }));
}

export async function GET(_request: Request, { params }: RouteContext<"/api/markdown/[name]">) {
  const { name } = await params;
  const doc = componentMarkdown(name);
  if (!doc) return new Response(`No component named "${name}".\n`, { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return new Response(doc, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
