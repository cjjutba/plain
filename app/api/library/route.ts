import { library } from "@/lib/library";

/* Everything Plain has, for the search. It is fetched when someone starts to search, so no page carries it. */
export function GET() {
  return Response.json(library());
}
