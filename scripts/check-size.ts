/*
 * Checks how much JavaScript each page downloads before it works: the scripts
 * its built HTML asks for, gzipped, with the code of a demo on the page. It
 * also checks the styles, because nothing shows until they are here. Run
 * pnpm build first. What the browser fetches ahead for the next page is not
 * counted.
 *
 * The limits stop a page from growing by accident. The goal is where the site is
 * going. docs/TARGETS.md explains both.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

import { COMPONENTS } from "../lib/catalog";
import { packOf } from "../lib/packs";
import { SCREENS } from "../lib/screens";

const GOAL = 200;

/** KB for every page under an address. The first match counts. Lower one when its pages get smaller. docs/TARGETS.md says when to bring them closer. */
const LIMITS: [address: string, kb: number][] = [
  ["/components/", 335],
  ["/blocks/", 275],
  ["/screens/", 275],
  ["/view/", 365],
  ["/try/", 200],
  ["/icons/", 275],
  ["/icons", 205],
  ["/", 290],
];

/** The same for styles. Only /view has the classes of the screens and the blocks (app/site.css). */
const STYLE_LIMITS: [address: string, kb: number][] = [
  ["/view/", 195],
  ["/", 42],
];

/** Cloudflare takes 20,000 files for free. This one is lower, so there is time to act before a build is refused. */
const FILE_LIMIT = 18_000;
/** What the static build writes for a page: the page, its data, and two parts that links fetch ahead. */
const FILES_PER_PAGE = 4;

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

/** Every stylesheet the page waits for. */
function styles(html: string) {
  const tags = html.match(/<link\b[^>]*\brel="stylesheet"[^>]*>/g) ?? [];
  return new Set(tags.flatMap((tag) => tag.match(/static\/chunks\/[^"?]+\.css/) ?? []));
}

const total = (chunks: Set<string>) => [...chunks].reduce((sum, chunk) => sum + size(chunk), 0) / 1024;

const pages = readdirSync(PAGES, { recursive: true, encoding: "utf8" })
  .map((file) => file.replaceAll("\\", "/"))
  /* Not pages people open: the empty shell of a dynamic page, [name].html, and Next's own, such as _not-found.html. */
  .filter((file) => file.endsWith(".html") && !file.includes("[") && !file.startsWith("_"))
  .map((file) => {
    const address = `/${file.slice(0, -".html".length)}`.replace(/^\/index$/, "/");
    const html = readFileSync(join(PAGES, file), "utf8");
    const code = scripts(html);
    const looks = styles(html);
    return { address, scripts: code.size, kb: total(code), sheets: looks.size, styleKb: total(looks) };
  });

const limitOf = (limits: typeof LIMITS, address: string) => limits.findIndex(([start]) => address.startsWith(start));

const problems: string[] = [];
function check(what: string, limits: typeof LIMITS, kbOf: (page: (typeof pages)[number]) => number) {
  console.log(`KB of gzipped ${what} on first load, the largest page of each group`);
  limits.forEach(([start, limit], index) => {
    const group = pages.filter((page) => limitOf(limits, page.address) === index).sort((a, b) => kbOf(b) - kbOf(a));
    if (!group.length) return problems.push(`No built page is under ${start}, which has a limit`);
    console.log(`${kbOf(group[0]).toFixed(1).padStart(7)} of ${limit}  ${group[0].address}${group.length > 1 ? `  (${group.length} pages)` : ""}`);
    for (const page of group.filter((page) => kbOf(page) > limit)) problems.push(`${page.address} downloads ${kbOf(page).toFixed(1)} KB of ${what}. Its limit is ${limit} KB`);
  });
}
check("JavaScript", LIMITS, (page) => page.kb);
check("styles", STYLE_LIMITS, (page) => page.styleKb);
for (const page of pages.filter((page) => !page.scripts)) problems.push(`${page.address} has no scripts, so this check can no longer read the built pages`);
for (const page of pages.filter((page) => !page.sheets)) problems.push(`${page.address} has no stylesheet, so this check can no longer read the built pages`);
console.log(`${pages.filter((page) => page.kb <= GOAL).length} of ${pages.length} pages are within the goal of ${GOAL} KB.`);

/* Counted from this build, because CI doesn't make the one for Cloudflare. It comes within one in a hundred. A quick build has too few pages to tell. */
const filesIn = (folder: string, keep?: (name: string) => boolean) => readdirSync(folder, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile() && (!keep || keep(entry.name))).length;
/* A screen has its code as a file too. */
const markdown = COMPONENTS.length + SCREENS.length * 2;
/* The files of an icon and of a part of a product are in packs, eight pages in one. */
const packed = pages.map((page) => page.address).filter(packOf);
const packs = new Set(packed.map(packOf)).size;
/* The picture an icon has for shared links is in its pack too. */
const icons = packed.filter((address) => address.startsWith("/icons/")).length;
const files = (pages.length - packed.length) * FILES_PER_PAGE + packs + markdown + filesIn("public", (name) => !packOf(`/r/${name}`)) + filesIn(".next/static") + filesIn(PAGES, (name) => /^opengraph-image.*\.body$/.test(name)) - icons;
const quick = process.env.PLAIN_QUICK_BUILD === "1";
console.log(quick ? "A quick build, so the files on Cloudflare are not counted. main counts them." : `About ${files} files on Cloudflare, of ${FILE_LIMIT}.`);
if (!quick && files > FILE_LIMIT) problems.push(`The site is about ${files} files on Cloudflare, over ${FILE_LIMIT}. The free plan takes 20,000. docs/CLOUDFLARE.md says what makes them`);

if (problems.length) {
  console.error(`\n${problems.map((p) => `- ${p}`).join("\n")}\n\nMake it smaller, or say in the pull request why the limit in scripts/check-size.ts has to go up.`);
  process.exit(1);
}
