/*
 * The only code that runs on Cloudflare. Pages, pictures and registry files are
 * sent as they are and never come here: wrangler.jsonc lists the one path that
 * does. The kit's sources ride along as files, which node:fs reads under /bundle.
 */
import { DELETE, GET, OPTIONS, POST } from "@/app/mcp/route.server";

const methods: Record<string, (request: Request) => Response | Promise<Response>> = { DELETE, GET, OPTIONS, POST };

const worker = {
  fetch(request: Request) {
    const answer = methods[request.method === "HEAD" ? "GET" : request.method];
    return answer ? answer(request) : new Response(null, { status: 405, headers: { Allow: Object.keys(methods).join(", ") } });
  },
};

export default worker;
