/*
 * Makes the site ready for Cloudflare: pnpm build:cloudflare.
 *
 * 1. next build, with PLAIN_STATIC=1, writes every page to out/.
 * 2. This adds what the Next.js server does elsewhere: the markdown pages, the
 *    search list, llms.txt, the redirects and the headers.
 * 3. The MCP server is bundled into .cloudflare/, with the sources it prints.
 *
 * docs/CLOUDFLARE.md says how to run and publish it.
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

import { build } from "esbuild";

import { drawingsOf } from "../components/docs/icon-outlines";
import nextConfig from "../next.config";
import { blockMarkdown, componentMarkdown, iconMarkdown, llmsText, screenMarkdown } from "../lib/agent";
import { BLOCKS } from "../lib/blocks";
import { COMPONENTS } from "../lib/catalog";
import { ICONS, ICON_CATEGORIES } from "../lib/icons";
import { library } from "../lib/library";
import { SCREENS } from "../lib/screens";
import { IS_PREVIEW, SITE_URL } from "../lib/site";

const OUT = "out";
const WORKER = ".cloudflare";

/** What Cloudflare allows on the free plan. */
const MAX_FILES = 20_000;
const MAX_FILE_MB = 25;

type Redirect = { source: string; destination: string; permanent?: boolean };

/** `/a/:name(x|y)` is one line for x and one for y, and `:path*` is a splat. */
export function redirectLines(redirects: Redirect[]) {
  return redirects.flatMap(({ source, destination, permanent }) => {
    const choice = /:(\w+)\(([\w|-]+)\)/.exec(source);
    const pairs = choice
      ? choice[2].split("|").map((value) => [source.replace(choice[0], value), destination.replaceAll(`:${choice[1]}`, value)])
      : [[source.replace(/:\w+\*$/, "*"), destination]];
    return pairs.map(([from, to]) => {
      if (/[():]/.test(from) || to.includes(":")) throw new Error(`_redirects can't say ${source}. Write it another way in next.config.ts.`);
      return `${from} ${to} ${permanent ? 308 : 307}`;
    });
  });
}

function write(path: string, text: string) {
  const file = join(OUT, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}

function markdown() {
  const pages = [
    ["components", COMPONENTS, componentMarkdown],
    ["blocks", BLOCKS, blockMarkdown],
    ["screens", SCREENS, screenMarkdown],
    ["icons", ICONS, iconMarkdown],
  ] as const;
  for (const [section, items, print] of pages) {
    for (const { name } of items) {
      const text = print(name);
      if (!text) throw new Error(`${section}/${name} has no markdown`);
      write(`${section}/${name}.md`, text);
    }
  }
}

/** Fewer pages than this are not worth a rule. Cloudflare reads 100 rules with a pattern. */
const MANY = 20;

/*
 * Next writes the frame and the sidebar of a page as files next to it, for the links that
 * lead there. Every page of a kind gets the same ones, thousands of files in all. Where
 * they are the same to the byte, one stays, and a rule sends the address of each page to it.
 */
export function shareParts(out: string) {
  const kinds = new Map<string, string[]>();
  for (const file of readdirSync(out, { recursive: true, encoding: "utf8" }).map((path) => path.replaceAll("\\", "/"))) {
    const [name, ...folders] = file.split("/").reverse();
    if (folders.length < 2 || !/^__next\..*\.txt$/.test(name) || name === "__next._tree.txt" || name.endsWith(".__PAGE__.txt")) continue;
    const kind = `/${folders.at(-1)}${folders.slice(1).map((_, at) => `/:p${at}`).join("")}/${name}`;
    kinds.set(kind, [...(kinds.get(kind) ?? []), file]);
  }
  const rules: string[] = [];
  for (const [kind, files] of kinds) {
    if (files.length < MANY) continue;
    const hashes = new Set(files.map((file) => createHash("sha256").update(readFileSync(join(out, file))).digest("hex")));
    if (hashes.size > 1) continue;
    const kept = `parts/${[...hashes][0].slice(0, 16)}.txt`;
    mkdirSync(join(out, "parts"), { recursive: true });
    renameSync(join(out, files[0]), join(out, kept));
    for (const file of files.slice(1)) rmSync(join(out, file));
    rules.push(`${kind} /${kept} 200`);
  }
  return rules;
}

/* The headers of next.config.ts that have no pattern are for every path. The rest are said again here, in Cloudflare's words. */
async function headers(files: string[]) {
  const everywhere = (await nextConfig.headers!()).find((rule) => rule.source === "/:path*")!.headers;
  const lines = (path: string, values: { key: string; value: string }[]) => [path, ...values.map(({ key, value }) => `  ${key}: ${value}`)].join("\n");
  const type = (value: string) => [{ key: "Content-Type", value }];
  /* The pictures of shared links have no ending, so nothing else says what they are. */
  const pictures = new Set(files.filter((file) => /(^|\/)opengraph-image[^/.]*$/.test(file)).map((file) => `/${file}`.replace(/^\/(\w+)\/[^/]+\//, "/$1/:name/")));
  return [
    lines("/*", IS_PREVIEW ? [...everywhere, { key: "X-Robots-Tag", value: "noindex" }] : everywhere),
    lines("/_next/static/*", [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }]),
    ...["pro", "shots", "people"].map((folder) => lines(`/${folder}/*`, [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }])),
    ...["components", "blocks", "screens", "icons"].map((section) =>
      lines(`/${section}/:name.md`, [...type("text/markdown; charset=utf-8"), { key: "Link", value: `<${SITE_URL}/${section}/:name>; rel="canonical"` }]),
    ),
    lines("/api/library", type("application/json")),
    lines("/api/icons/*", type("application/json")),
    ...[...pictures].map((path) => lines(path, type("image/png"))),
  ].join("\n\n");
}

async function worker() {
  rmSync(WORKER, { recursive: true, force: true });
  await build({
    entryPoints: ["cloudflare-worker.ts"],
    outfile: join(WORKER, "worker.js"),
    bundle: true,
    minify: true,
    format: "esm",
    platform: "node",
    target: "es2024",
    jsx: "automatic",
    conditions: ["workerd", "worker", "browser"],
    define: {
      "process.env.NODE_ENV": '"production"',
      ...Object.fromEntries(["NEXT_PUBLIC_SITE_URL", "NEXT_PUBLIC_PREVIEW", "NEXT_PUBLIC_ACCOUNTS"].map((name) => [`process.env.${name}`, JSON.stringify(process.env[name] ?? "")])),
    },
  });
  for (const folder of ["components/ui", "components/blocks", "components/screens", "components/icons"]) cpSync(folder, join(WORKER, folder), { recursive: true });
  for (const file of nextConfig.outputFileTracingIncludes!["/mcp"].filter((file) => /^\.\/lib|\.css$/.test(file))) {
    if (file.includes("*")) cpSync("lib", join(WORKER, "lib"), { recursive: true, filter: (path) => path === "lib" || /^lib[/\\][^/\\]+\.tsx?$/.test(path) });
    else cpSync(file, join(WORKER, file));
  }
}

async function main() {
  if (!process.argv.includes("--skip-next")) {
    const next = spawnSync("pnpm", ["exec", "next", "build"], { stdio: "inherit", env: { ...process.env, PLAIN_STATIC: "1" } });
    if (next.status !== 0) process.exit(next.status ?? 1);
  }
  /* An export writes a page that is off as a file, which would answer 200. */
  if (!IS_PREVIEW && process.env.NEXT_PUBLIC_ACCOUNTS !== "1") for (const page of ["account", "privacy", "signin", "welcome"]) for (const file of [page, `${page}.html`, `${page}.txt`]) rmSync(join(OUT, file), { recursive: true, force: true });
  markdown();
  write("api/library", JSON.stringify(library()));
  for (const { id } of ICON_CATEGORIES) write(`api/icons/${id}`, JSON.stringify(drawingsOf(id)));
  write("llms.txt", llmsText());
  write("_redirects", `${[...redirectLines(await nextConfig.redirects!()), ...shareParts(OUT)].join("\n")}\n`);
  const entries = readdirSync(OUT, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile());
  const files = entries.map((entry) => join(entry.parentPath, entry.name).slice(OUT.length + 1).replaceAll("\\", "/"));
  write("_headers", `${await headers(files)}\n`);
  await worker();
  const big = files.filter((file) => statSync(join(OUT, file)).size > MAX_FILE_MB * 1024 * 1024);
  if (big.length > 0) throw new Error(`Cloudflare takes no file over ${MAX_FILE_MB} MB: ${big.join(", ")}`);
  if (files.length > MAX_FILES) throw new Error(`${files.length} files, and Cloudflare takes ${MAX_FILES}`);
  console.log(`Ready for Cloudflare: ${files.length} files in ${OUT}/, and the MCP server in ${WORKER}/`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
