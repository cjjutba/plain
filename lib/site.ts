/** Where the site and the registry are served. Override with NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://plain.cjjutba.dev";
export const REGISTRY_URL = `${SITE_URL}/r/{name}.json`;

/** The MCP server in app/mcp/route.ts. Streamable HTTP, no key and no sign-in. */
export const MCP_URL = `${SITE_URL}/mcp`;

/** Where people can reach the maker of Plain. The showcase sends them there. */
export const CONTACT_URL = "https://cjjutba.dev";

/** The version the changelog and the MCP server report. package.json and the changelog have to match it. */
export const KIT_VERSION = "0.7.0";

/** The release line the changelog and the home page show: 0.7 for 0.7.0. */
export const KIT_RELEASE = KIT_VERSION.split(".").slice(0, 2).join(".");
