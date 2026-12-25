import { cardFiles } from "@/lib/cards";
import { library } from "@/lib/library";

/* The cards of the library home, a small file at a time. */
const FILES = cardFiles(library());

export function generateStaticParams() {
  return [...FILES.keys()].map((file) => ({ file }));
}

export async function GET(_request: Request, { params }: RouteContext<"/api/cards/[file]">) {
  const found = FILES.get((await params).file);
  return found ? Response.json(found) : Response.json({ error: "There are no more cards." }, { status: 404 });
}
