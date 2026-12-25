import { drawingsOf } from "@/components/docs/icon-outlines";
import { ICON_CATEGORIES } from "@/lib/icons";

/* The drawings of one category. /icons asks for them when someone gets near it, so the page does not carry them all. */
export function generateStaticParams() {
  return ICON_CATEGORIES.map((c) => ({ category: c.id }));
}

export async function GET(_request: Request, { params }: RouteContext<"/api/icons/[category]">) {
  const { category } = await params;
  const found = ICON_CATEGORIES.find((c) => c.id === category);
  return found ? Response.json(drawingsOf(found.id)) : Response.json({ error: `No category named "${category}".` }, { status: 404 });
}
