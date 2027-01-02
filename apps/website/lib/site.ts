const ON_VERCEL_PREVIEW = process.env.NEXT_PUBLIC_VERCEL_ENV === "preview";

/** True on a copy that is not the live site: a Vercel preview, or a Cloudflare build with NEXT_PUBLIC_PREVIEW=1. Search engines are asked to stay away. */
export const IS_PREVIEW = ON_VERCEL_PREVIEW || process.env.NEXT_PUBLIC_PREVIEW === "1";

const PREVIEW_HOST = ON_VERCEL_PREVIEW ? process.env.NEXT_PUBLIC_VERCEL_BRANCH_URL : undefined;

/** Where the site and the registry are served. A Vercel preview uses its own branch URL. Staging sets its address with NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || (PREVIEW_HOST ? `https://${PREVIEW_HOST}` : "https://plainui.dev");
export const REGISTRY_URL = `${SITE_URL}/r/{name}.json`;

/** The MCP server in app/mcp/route.server.ts. Streamable HTTP, no key and no sign-in. */
export const MCP_URL = `${SITE_URL}/mcp`;

/**
 * Plain Pro running somewhere this site may show it: https://demos.plainui.dev online, or
 * http://localhost:3001 on your own computer. With it, the Pro pages show the real screens and not
 * their pictures. `pnpm dev:pro` starts both and sets it.
 */
export const PRO_URL = process.env.NEXT_PUBLIC_PRO_URL;
/** Plain Pro next to the site on one computer (pnpm dev:pro). */
export const PRO_LOCAL = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(PRO_URL ?? "");


/** The version the MCP server reports. package.json and the newest release have to match it. 0.0.0 means there is no release yet. */
export const KIT_VERSION = "1.2.1";

/** Until the first release the site says nothing about releases: no number, no changelog and no tag to pin. */
export const RELEASED = !/^0\.0\.0$/.test(KIT_VERSION);

/** The changelog is on the site once there is a release. Staging has it before that, with what the next release brings and no number. */
export const CHANGELOG = RELEASED || IS_PREVIEW;

/** Where people write to us. Mail to it is passed on to an inbox that is never named here. */
export const SUPPORT_EMAIL = "support@plainui.dev";

/** The id of the main part of every page, where the skip link goes. */
export const CONTENT_ID = "content";

/** The four rules the home page and the introduction both list. */
export const FOUR_RULES = [
  ["No gradients, no glow.", "Surfaces are white, grey or black. Depth comes from a 1px border and a soft shadow. A gradient is only for a background."],
  ["Colour means state.", "Green is done, amber needs attention, red is destructive. The rest is grey. Label dots are the only decoration."],
  ["One main action.", "A view has one ink button. Every other button is grey or outlined."],
  ["Mono only for data.", "IDs, dates, times, file names and keys. Everything else is Instrument Sans."],
];
