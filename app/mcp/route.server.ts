/*
 * The Plain MCP server, at /mcp. Streamable HTTP, with no state and no key.
 *
 * createMcpHandler builds a fresh server for each request from createServer()
 * in lib/mcp.ts. It answers the current protocol revision and falls back to
 * stateless serving for older clients, so one URL works for all of them.
 *
 * Everything it returns is public (the same text as the docs), so any origin
 * may call it. That lets browser clients such as the MCP inspector connect.
 */
import { createMcpHandler, readRequestBody } from "@modelcontextprotocol/server";

import { createServer } from "@/lib/mcp";

/* No answer takes more than a moment, so nothing should hold a function for longer. */
export const maxDuration = 30;

/* The largest real request, an install of 40 names, is about 3 KB. */
const MAX_BODY = 64 * 1024;

const handler = createMcpHandler(createServer, {
  onerror: (error) => console.error("[mcp]", error),
  maxRequestBodySize: MAX_BODY,
});

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "*",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, Mcp-Protocol-Version, WWW-Authenticate",
  "Access-Control-Max-Age": "86400",
};

const rpcError = (status: number, code: number, message: string) =>
  Response.json({ jsonrpc: "2.0", error: { code, message }, id: null }, { status });

/*
 * Reads the body once, within the size limit, and turns away batches before
 * the SDK sees them. Batching left the protocol in 2025-06-18, and one batch
 * can ask for a hundred answers at once.
 */
async function guard(request: Request) {
  if (request.method !== "POST") return request;
  const read = await readRequestBody(request, MAX_BODY).catch(() => undefined);
  if (!read) return rpcError(400, -32700, "Parse error: the request body could not be read");
  if (read.tooLarge) return rpcError(413, -32000, `Payload Too Large: Request body must not exceed ${MAX_BODY} bytes`);
  if (/^\s*\[/.test(read.text)) return rpcError(400, -32600, "Invalid Request: batches are not supported. Send one JSON-RPC message per request.");
  const headers = new Headers(request.headers);
  headers.delete("content-length");
  return new Request(request.url, { method: "POST", headers, body: read.text, signal: request.signal });
}

async function serve(request: Request) {
  const checked = await guard(request);
  const response = checked instanceof Response ? checked : await handler.fetch(checked);
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(CORS)) headers.set(key, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export const POST = serve;
export const DELETE = serve;

/* A person who opens the URL in a browser gets the setup page. A client gets the protocol's own answer. */
export async function GET(request: Request) {
  if (request.headers.get("accept")?.includes("text/html")) return Response.redirect(new URL("/docs/mcp", request.url), 302);
  return serve(request);
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
