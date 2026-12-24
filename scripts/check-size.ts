/*
 * Checks how much JavaScript each page downloads before it works: the scripts
 * its built HTML asks for, gzipped, with the code of a demo on the page. Run
 * pnpm build first. What the browser fetches ahead for the next page is not
 * counted.
 *
 * The limits stop a page from growing by accident. The goal is where the site is
 * going. docs/TARGETS.md explains both.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const GOAL = 200;

/** KB for every page under an address. The first match counts. Lower one when its pages get smaller. They are loose until the screens in progress land (docs/TARGETS.md). */
const LIMITS: [address: string, kb: number][] = [
  ["/components/", 335],
  ["/blocks/", 275],
  ["/screens/", 275],
  ["/view/", 365],
  ["/try/", 200],
  ["/icons/", 275],
  ["/icons", 200],
  ["/", 290],
];

const PAGES = ".next/server/app";

if (!existsSync(PAGES)) {
  console.error(`${PAGES} is missing. Run pnpm build first.`);
  process.exit(1);
}

const sizes = new Map<string, number>();
function size(chunk: string) {
  const known = sizes.get(chunk);
  if (known !== undefined) return known;
  const bytes = gzipSync(readFileSync(join(".next", chunk))).length;
  sizes.set(chunk, bytes);
  return bytes;
}

/** Every script the page runs or preloads. Browsers that know modules skip the noModule one. */
function scripts(html: string) {
  const tags = html.match(/<(?:script|link)\b[^>]*>/g) ?? [];
  return new Set(tags.filter((tag) => !/\bnomodule\b/i.test(tag)).flatMap((tag) => tag.match(/static\/chunks\/[^"?]+\.js/) ?? []));
}

const pages = readdirSync(PAGES, { recursive: true, encoding: "utf8" })
  .map((file) => file.replaceAll("\\", "/"))
  /* Not pages people open: the empty shell of a dynamic page, [name].html, and Next's own, such as _not-found.html. */
  .filter((file) => file.endsWith(".html") && !file.includes("[") && !file.startsWith("_"))
  .map((file) => {
    const address = `/${file.slice(0, -".html".length)}`.replace(/^\/index$/, "/");
    const chunks = scripts(readFileSync(join(PAGES, file), "utf8"));
    return { address, scripts: chunks.size, kb: [...chunks].reduce((sum, chunk) => sum + size(chunk), 0) / 1024 };
  })
  .sort((a, b) => b.kb - a.kb);

const limitOf = (address: string) => LIMITS.findIndex(([start]) => address.startsWith(start));

const problems: string[] = [];
console.log("KB of gzipped JavaScript on first load, the largest page of each group");
LIMITS.forEach(([start, limit], index) => {
  const group = pages.filter((page) => limitOf(page.address) === index);
  if (!group.length) return problems.push(`No built page is under ${start}, which has a limit`);
  console.log(`${group[0].kb.toFixed(1).padStart(7)} of ${limit}  ${group[0].address}${group.length > 1 ? `  (${group.length} pages)` : ""}`);
  for (const page of group.filter((page) => page.kb > limit)) problems.push(`${page.address} downloads ${page.kb.toFixed(1)} KB of JavaScript. Its limit is ${limit} KB`);
});
for (const page of pages.filter((page) => !page.scripts)) problems.push(`${page.address} has no scripts, so this check can no longer read the built pages`);
console.log(`${pages.filter((page) => page.kb <= GOAL).length} of ${pages.length} pages are within the goal of ${GOAL} KB.`);

if (problems.length) {
  console.error(`\n${problems.map((p) => `- ${p}`).join("\n")}\n\nMake the page smaller, or say in the pull request why the limit in scripts/check-size.ts has to go up.`);
  process.exit(1);
}
