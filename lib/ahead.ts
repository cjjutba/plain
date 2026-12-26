/*
 * Which pages of a long list the build makes ahead. The site makes every one. The
 * builds that check a pull request make a few, and the server makes the others
 * when a test opens them. main and a release make them all.
 */
export function ahead<T>(pages: T[]) {
  return process.env.PLAIN_QUICK_BUILD === "1" ? pages.slice(0, 3) : pages;
}

/**
 * On Cloudflare the pages of a kind share no outline, so a link that comes into view would load a
 * whole page. The links of a long list don't there, and LoadNear loads the one someone rests on.
 */
export const WHOLE_PAGES = process.env.NEXT_PUBLIC_STATIC === "1";
