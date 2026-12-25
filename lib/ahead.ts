/*
 * Which pages of a long list the build makes ahead. The site makes every one. A
 * build that is only for the browser tests of a pull request makes a few, and the server makes the
 * others when a test opens them. The Build job in ci.yml still makes them all.
 */
export function ahead<T>(pages: T[]) {
  return process.env.PLAIN_QUICK_BUILD === "1" ? pages.slice(0, 3) : pages;
}
