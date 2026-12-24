/** True on a Vercel preview: staging (the main branch) and every pull request. */
export const IS_PREVIEW = process.env.NEXT_PUBLIC_VERCEL_ENV === "preview";

const BRANCH_HOST = IS_PREVIEW ? process.env.NEXT_PUBLIC_VERCEL_BRANCH_URL : undefined;

/* Staging also has a short address: a domain of the Vercel project, tied to the main branch. */
const PREVIEW_HOST =
  BRANCH_HOST === "plain-git-main-christianjeraldjutbas-projects.vercel.app" ? "plain-kit-staging.vercel.app" : BRANCH_HOST;

/** Where the site and the registry are served. Staging uses its short address and any other preview its own branch URL. Override with NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? (PREVIEW_HOST ? `https://${PREVIEW_HOST}` : "https://plain.cjjutba.dev");
export const REGISTRY_URL = `${SITE_URL}/r/{name}.json`;

/** The MCP server in app/mcp/route.ts. Streamable HTTP, no key and no sign-in. */
export const MCP_URL = `${SITE_URL}/mcp`;

/**
 * Plain Pro running somewhere this site may show it, such as http://localhost:3001
 * on your own computer. With it, the Pro pages show the real screens and not
 * their pictures. `pnpm dev:pro` starts both and sets it. On staging it is "/pro-live", which
 * lib/pro-live.ts answers. Never set in production.
 */
export const PRO_URL = process.env.NEXT_PUBLIC_PRO_URL;

/** Where people can reach the maker of Plain. The showcase sends them there. */
export const CONTACT_URL = "https://cjjutba.dev";

/** The version the MCP server reports. package.json and the newest release have to match it. 0.0.0 means there is no release yet. */
export const KIT_VERSION = "0.0.0";

/** The id of the main part of every page, where the skip link goes. */
export const CONTENT_ID = "content";

/** The four rules the home page and the introduction both list. */
export const FOUR_RULES = [
  ["No gradients, no glow.", "Surfaces are white, grey or black. Depth comes from a 1px border and a soft shadow."],
  ["Colour means state.", "Green is done, amber needs attention, red is destructive. The rest is grey. Label dots are the only decoration."],
  ["One main action.", "A view has one ink button. Every other button is grey or outlined."],
  ["Mono only for data.", "IDs, dates, times, file names and keys. Everything else is Instrument Sans."],
];
