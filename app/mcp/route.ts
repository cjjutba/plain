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
import { createMcpHandler } from "@modelcontextprotocol/server";

import { createServer } from "@/lib/mcp";

const handler = createMcpHandler(createServer, {
  onerror: (error) => console.error("[mcp]", error),
});

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "*",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, Mcp-Protocol-Version, WWW-Authenticate",
  "Access-Control-Max-Age": "86400",
};

async function serve(request: Request) {
  const response = await handler.fetch(request);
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
