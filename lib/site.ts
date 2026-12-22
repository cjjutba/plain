/** Where the site and the registry are served. Override with NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://plain.cjjutba.dev";
export const REGISTRY_URL = `${SITE_URL}/r/{name}.json`;

/** The MCP server in app/mcp/route.ts. Streamable HTTP, no key and no sign-in. */
export const MCP_URL = `${SITE_URL}/mcp`;

/** Where people can reach the maker of Plain. The showcase sends them there. */
export const CONTACT_URL = "https://cjjutba.dev";

/** The version the changelog and the MCP server report. */
export const KIT_VERSION = "0.6.0";
