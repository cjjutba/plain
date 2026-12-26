/*
 * The only code that runs on Cloudflare. Pages, pictures and registry files are
 * sent as they are and never come here: wrangler.jsonc lists the paths that
 * do. The files of the icons and of the parts of a product are the exception: they are
 * kept in packs (lib/packs.ts). So are the videos, which Safari asks for in parts (lib/ranges.ts). The kit's sources ride along as files, which node:fs reads under /bundle.
 */
import { DELETE, GET, OPTIONS, POST } from "@/app/mcp/route.server";
import { forwardedPath } from "@/lib/accounts";
import { answerFromPack } from "@/lib/packs";
import { answerPart } from "@/lib/ranges";

const methods: Record<string, (request: Request) => Response | Promise<Response>> = { DELETE, GET, OPTIONS, POST };

type Service = { fetch: (request: Request) => Promise<Response> };
type Env = { ACCOUNTS: Service; ASSETS: Service };

const worker = {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    const forwarded = forwardedPath(url.pathname);
    if (forwarded) {
      url.pathname = forwarded;
      /* A redirect to the payment page or to Google is for the browser to follow. */
      return env.ACCOUNTS.fetch(new Request(url, new Request(request, { redirect: "manual" })));
    }
    if (url.pathname.endsWith(".mp4")) return answerPart(request, (one) => env.ASSETS.fetch(one));
    /* What is not in a pack, such as the page of a whole product, is answered as on any other address. */
    if (/^\/(icons\/|products\/[^/]+\/|r\/icon-)/.test(url.pathname)) return (await answerFromPack(request, (path) => env.ASSETS.fetch(new Request(new URL(path, url))))) ?? env.ASSETS.fetch(request);
    const answer = methods[request.method === "HEAD" ? "GET" : request.method];
    return answer ? answer(request) : new Response(null, { status: 405, headers: { Allow: Object.keys(methods).join(", ") } });
  },
};

export default worker;
