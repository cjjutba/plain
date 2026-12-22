import { blockMarkdown } from "@/lib/agent";
import { BLOCKS } from "@/lib/blocks";

/* A block page as markdown. next.config.ts rewrites /blocks/<name>.md here. */
export function generateStaticParams() {
  return BLOCKS.map((b) => ({ name: b.name }));
}

export async function GET(_request: Request, { params }: RouteContext<"/api/markdown/blocks/[name]">) {
  const { name } = await params;
  const doc = blockMarkdown(name);
  if (!doc) return new Response(`No block named "${name}".\n`, { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return new Response(doc, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
