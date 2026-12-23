/** True on a Vercel preview: staging (the main branch) and every pull request. */
export const IS_PREVIEW = process.env.NEXT_PUBLIC_VERCEL_ENV === "preview";

const PREVIEW_HOST = IS_PREVIEW ? process.env.NEXT_PUBLIC_VERCEL_BRANCH_URL : undefined;

/** Where the site and the registry are served. A preview uses its own branch URL. Override with NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? (PREVIEW_HOST ? `https://${PREVIEW_HOST}` : "https://plain.cjjutba.dev");
export const REGISTRY_URL = `${SITE_URL}/r/{name}.json`;

/** The MCP server in app/mcp/route.ts. Streamable HTTP, no key and no sign-in. */
export const MCP_URL = `${SITE_URL}/mcp`;

/** Where people can reach the maker of Plain. The showcase sends them there. */
export const CONTACT_URL = "https://cjjutba.dev";

/** The version the changelog and the MCP server report. package.json and the changelog have to match it. */
export const KIT_VERSION = "0.7.0";

/** The release line the changelog and the home page show: 0.7 for 0.7.0. */
export const KIT_RELEASE = KIT_VERSION.split(".").slice(0, 2).join(".");

/** The id of the main part of every page, where the skip link goes. */
export const CONTENT_ID = "content";

/** The four rules the home page and the introduction both list. */
export const FOUR_RULES = [
  ["No gradients, no glow.", "Surfaces are white, grey or black. Depth comes from a 1px border and a soft shadow."],
  ["Colour means state.", "Green is done, amber needs attention, red is destructive. The rest is grey. Label dots are the only decoration."],
  ["One main action.", "A view has one ink button. Every other button is grey or outlined."],
  ["Mono only for data.", "IDs, dates, times, file names and keys. Everything else is Instrument Sans."],
];
