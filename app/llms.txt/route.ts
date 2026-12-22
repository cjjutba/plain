import { llmsText } from "@/lib/agent";

/* The index a language model reads first: what Plain is, and a link to every page as markdown. */
export function GET() {
  return new Response(llmsText(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
