/*
 * Which pages of a long list the build makes ahead. The site makes every one. The
 * builds that check a pull request make a few, and the server makes the others
 * when a test opens them. main and a release make them all.
 */
export function ahead<T>(pages: T[]) {
  return process.env.PLAIN_QUICK_BUILD === "1" ? pages.slice(0, 3) : pages;
}
