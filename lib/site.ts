/** Where the site and the registry are served. Override with NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://plain.cjjutba.dev";
export const REGISTRY_URL = `${SITE_URL}/r/{name}.json`;
