/*
 * The only code that runs on Cloudflare. Pages, pictures and registry files are
 * sent as they are and never come here: wrangler.jsonc lists the paths that
 * do. The kit's sources ride along as files, which node:fs reads under /bundle.
 */
import { DELETE, GET, OPTIONS, POST } from "@/app/mcp/route.server";
import { forwardedPath } from "@/lib/accounts";

const methods: Record<string, (request: Request) => Response | Promise<Response>> = { DELETE, GET, OPTIONS, POST };

type Env = { ACCOUNTS: { fetch: (request: Request) => Promise<Response> } };

const worker = {
  fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    const forwarded = forwardedPath(url.pathname);
    if (forwarded) {
      url.pathname = forwarded;
      /* A redirect to the payment page or to Google is for the browser to follow. */
      return env.ACCOUNTS.fetch(new Request(url, new Request(request, { redirect: "manual" })));
    }
    const answer = methods[request.method === "HEAD" ? "GET" : request.method];
    return answer ? answer(request) : new Response(null, { status: 405, headers: { Allow: Object.keys(methods).join(", ") } });
  },
};

export default worker;
