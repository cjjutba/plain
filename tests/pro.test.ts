/*
 * What the site knows about Plain Pro. This repository is public and Plain Pro
 * is not, so some of these tests keep its code out.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";

import { expect, test } from "vitest";

import nextConfig from "@/next.config";
import { proxy } from "@/proxy";
import sitemap from "@/app/sitemap";
import { find as search } from "@/lib/find";
import { library } from "@/lib/library";
import { hasSmall, PRO_PRODUCTS, PRO_SCREENS, PRO_SETS, findProduct, pictureName, picturesOf, piecesOf, type ProLinks } from "@/lib/pro";
import { SCREENS, SCREEN_CATEGORIES } from "@/lib/screens";
import { PRODUCT_LOGOS } from "@/lib/product-logos";
import { KINDS, SHOWCASE, moreLike } from "@/lib/showcase";
import { NextRequest } from "next/server";

const catalogue = JSON.parse(readFileSync("content/pro/catalogue.json", "utf8"));

test("the catalogue holds names and descriptions, and nothing else of Plain Pro", () => {
  const allowed = new Set(["products", "sets", "name", "slug", "title", "description", "summary", "href", "cover", "flows", "groups", "id", "text", "words", "parts", "kind", "label", "screens", "mode", "param", "views"]);
  const walk = (value: unknown): void => {
    if (typeof value === "string") {
      expect(value.length, value).toBeLessThan(400);
      expect(value).not.toMatch(/\bimport\b.*\bfrom\b|=>|className|<\/|\{\{/);
    } else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === "object")
      for (const [key, inner] of Object.entries(value)) {
        expect(allowed).toContain(key);
        walk(inner);
      }
  };
  walk(catalogue);
  expect(readdirSync("content/pro").sort()).toEqual(["addresses.json", "catalogue.json", "links", "pictures.json"]);
});

test("the links on the pictures of a product stay inside them, and lead to its other pages", () => {
  expect(readdirSync("content/pro/links").sort()).toEqual(PRO_PRODUCTS.map((product) => `${product.name}.json`).sort());
  const size = { wide: [1440, 900], phone: [390, 780] };
  for (const product of PRO_PRODUCTS) {
    const links: ProLinks = JSON.parse(readFileSync(`content/pro/links/${product.name}.json`, "utf8"));
    const pages = new Set(piecesOf(product).filter(({ kind }) => kind === "flow" || kind === "screen").map((piece) => piece.picture));
    expect(Object.keys(links).length, product.name).toBeGreaterThan(pages.size / 2);
    const { start } = SHOWCASE[product.slug];
    expect(links[start ? pictureName(`${product.name}-flow-${start}`) : product.cover]?.wide, `the preview of ${product.name} starts on a page with links`).toBeDefined();
    for (const [name, spots] of Object.entries(links)) {
      expect(pages).toContain(name);
      for (const kind of ["wide", "phone"] as const)
        for (const [x, y, width, height, to, ...rest] of spots[kind] ?? []) {
          expect(pages).toContain(to);
          expect(to).not.toBe(name);
          expect(rest).toEqual([]);
          expect(Math.min(x, y)).toBeGreaterThanOrEqual(0);
          expect(x + width).toBeLessThanOrEqual(size[kind][0] + 1);
          expect(y + height).toBeLessThanOrEqual(size[kind][1] + 1);
        }
    }
  }
});

/* A video and its still, light and dark. They are made by hand, so pictures.json does not have them. */
const IS_VIDEO = /-video-(light|dark)\.(mp4|avif)$/;

test("a product with a video has all four of its files, and no other video is there", () => {
  const wanted = PRO_PRODUCTS.filter((product) => SHOWCASE[product.slug].video).flatMap(({ name }) => ["dark.avif", "dark.mp4", "light.avif", "light.mp4"].map((end) => `${name}-video-${end}`));
  const files = readdirSync("public/pro").filter((file) => IS_VIDEO.test(file));
  expect(files.sort()).toEqual(wanted.sort());
  /* Everyone who opens the page gets one. */
  for (const file of files) expect(statSync(`public/pro/${file}`).size, file).toBeLessThan(file.endsWith(".mp4") ? 8_000_000 : 300_000);
});

test("only pictures and videos of Pro are public, and no Pro name is in the registry", () => {
  const files = readdirSync("public/pro");
  for (const file of files) {
    expect(file).toMatch(/^[a-z0-9-]+\.avif$|^[a-z]+-video-(light|dark)\.mp4$/);
    /* Both kinds say so in their first bytes. */
    expect(readFileSync(`public/pro/${file}`).subarray(4, 12).toString()).toMatch(file.endsWith(".mp4") ? /^ftyp/ : /^ftypavif$/);
  }
  const registry = new Set(readdirSync("public/r").map((file) => file.replace(".json", "")));
  for (const name of [...PRO_SCREENS.map((s) => s.name), ...PRO_PRODUCTS.flatMap((p) => p.groups.flatMap((g) => g.parts.map((part) => part.name)))]) {
    expect(registry).not.toContain(name);
    expect(existsSync(`components/screens/${name}.tsx`)).toBe(false);
  }
});

test("everything in the catalogue has its pictures, and no picture is left over", () => {
  const kept: Record<string, [number, number] | string> = JSON.parse(readFileSync("content/pro/pictures.json", "utf8"));
  /* A name instead of a size: a flow that shows the picture of the screen it starts on, or a part that is called like the video of its product. */
  const same = Object.entries(kept).filter(([, size]) => typeof size === "string");
  for (const [name, of] of same) {
    expect(name).toMatch(/^[a-z]+-(flow-.+|video)$/);
    expect(picturesOf(name).light, name).toEqual(picturesOf(of as string).light);
  }
  const sizes = Object.fromEntries(Object.entries(kept).filter(([, size]) => typeof size !== "string")) as Record<string, [number, number]>;
  const names = [...PRO_SCREENS.map((s) => s.name), ...PRO_PRODUCTS.flatMap((p) => piecesOf(p).map((piece) => piece.picture))];
  for (const name of names) {
    const { light, dark } = picturesOf(name);
    expect(light, name).toBeDefined();
    expect(dark, name).toBeDefined();
  }
  for (const screen of PRO_SCREENS) expect(picturesOf(screen.name).phone, screen.name).toBeDefined();
  for (const product of PRO_PRODUCTS)
    for (const { kind, picture } of piecesOf(product)) if (kind === "flow" || kind === "screen") expect(picturesOf(picture).phoneDark, picture).toBeDefined();
  const small = Object.keys(sizes).filter((file) => hasSmall(file, sizes[file][0])).map((file) => `${file}-small`);
  expect(small.length).toBeGreaterThan(200);
  const pictures = readdirSync("public/pro").filter((file) => !IS_VIDEO.test(file));
  expect(pictures.map((file) => file.replace(".avif", "")).sort()).toEqual([...Object.keys(sizes), ...small].sort());
  expect(pictures.filter((file) => statSync(`public/pro/${file}`).size > 200_000)).toEqual([]);
});

test("names and addresses are each used once", () => {
  const free = new Set(SCREENS.map((s) => s.name));
  for (const screen of PRO_SCREENS) expect(free).not.toContain(screen.name);
  /* The old address of a set is still a redirect, so no product can take it. */
  const tops = [...PRO_PRODUCTS.map((p) => p.slug), ...PRO_SETS.map((s) => s.id)];
  expect(new Set(tops).size).toBe(tops.length);
  for (const product of PRO_PRODUCTS) {
    const slugs = piecesOf(product).map((piece) => piece.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const parts = new Set(product.groups.flatMap((g) => g.parts.map((part) => part.name)));
    for (const flow of product.flows) for (const name of flow.parts) expect(parts, flow.title).toContain(name);
    expect(parts).toContain(product.cover);
  }
  expect(findProduct("nope")).toBeUndefined();
});

test("every page the search leads to is one the site answers", () => {
  const pages = new Set(sitemap().map(({ url }) => new URL(url).pathname));
  for (const { href, kind } of library()) {
    /* A skill is a place on the page of all of them. */
    expect(pages).toContain(href.replace(/^(\/skills)#[\w-]+$/, "$1"));
    /* The docs have no name to check. */
    if (kind !== "doc") expect(proxy(new NextRequest(`http://localhost${href}`)).status, href).toBe(200);
  }
  for (const wrong of ["/products/nope", "/products/billing", "/products/ai-assistant-app/nope", "/products/billing/till-checkout-screen", "/screens/nope", "/view/till-checkout-screen", "/try/till-checkout-screen", "/view/ai-assistant-app"])
    expect(proxy(new NextRequest(`http://localhost${wrong}`)).status, wrong).toBe(404);
});

test("the page of a product ends with six others, the closest ones first", () => {
  for (const { slug } of PRO_PRODUCTS) {
    const more = moreLike(slug).map((card) => card.slug);
    expect(new Set(more).size, slug).toBe(6);
    expect(more).not.toContain(slug);
  }
  expect(moreLike("business-account-app")[0].slug).toBe("payments-app");
  expect(moreLike("payments-app")[0].slug).toBe("business-account-app");
});

test("every product has a window for its preview", () => {
  for (const { slug } of PRO_PRODUCTS) expect(proxy(new NextRequest(`http://localhost/try/${slug}`)).status, slug).toBe(200);
});

test("the old address of every set goes to its group on the screens page", async () => {
  const rules = (await nextConfig.redirects!()).filter((rule) => rule.source.startsWith("/products/:set"));
  expect(rules).toEqual([{ source: `/products/:set(${PRO_SETS.map((s) => s.id).join("|")})`, destination: "/screens/:set", permanent: true }]);
});

test("a group of screens never has the name of one, and every group has a page", () => {
  const groups = [
    ...[...SCREEN_CATEGORIES, ...PRO_SETS].map(({ id }) => `/screens/${id}`),
    ...PRO_PRODUCTS.map(({ slug }) => `/blocks/${slug}`),
  ];
  const taken = [...SCREENS, ...PRO_SCREENS].map(({ name }) => `/screens/${name}`);
  expect(new Set([...groups, ...taken]).size).toBe(groups.length + taken.length);
  for (const href of groups) expect(proxy(new NextRequest(`http://localhost${href}`)).status, href).toBe(200);
});

test("only what comes with Pro is marked as Pro", () => {
  const pro = new Set([...PRO_SCREENS.map((s) => `/screens/${s.name}`), ...PRO_SETS.map((s) => `/screens/${s.id}`)]);
  for (const entry of library()) expect(entry.pro, entry.href).toBe(/^\/(products\/|skills)/.test(entry.href) || pro.has(entry.href));
});

test("only the products count as products, a set of screens does not", () => {
  const titles = (kind: string) => library().filter((entry) => entry.kind === kind).map((entry) => entry.title);
  expect(titles("product")).toEqual(PRO_PRODUCTS.map((p) => p.title));
  expect(titles("set")).toEqual([...SCREEN_CATEGORIES, ...PRO_SETS].map((s) => s.label));
});

test("every product is of a kind on the products page and has its date, and no kind has only one", () => {
  for (const { slug } of PRO_PRODUCTS) {
    expect(SHOWCASE[slug].kinds.length, slug).toBeGreaterThan(0);
    expect(Date.parse(SHOWCASE[slug].added), slug).not.toBeNaN();
  }
  for (const { id } of KINDS) expect(PRO_PRODUCTS.filter(({ slug }) => SHOWCASE[slug].kinds.includes(id)).length, id).toBeGreaterThan(1);
});

test("every product has a logo in two parts that no other product has", () => {
  expect(Object.keys(PRODUCT_LOGOS).toSorted()).toEqual(PRO_PRODUCTS.map((p) => p.slug).toSorted());
  const logos = Object.values(PRODUCT_LOGOS);
  for (const { shapes } of logos) for (const part of ["currentColor", "var(--stone)"]) expect(shapes).toContain(`"${part}"`);
  expect(new Set(logos.map(({ shapes }) => shapes)).size).toBe(logos.length);
  expect(new Set(logos.map(({ tile }) => tile)).size).toBe(logos.length);
});

test("every product has its line and its pictures on the products page", () => {
  const slugs = PRO_PRODUCTS.map((p) => p.slug);
  expect(Object.keys(SHOWCASE)).toEqual(slugs);
  for (const product of PRO_PRODUCTS) {
    const { line, cover } = SHOWCASE[product.slug];
    expect(line.split(" ").length).toBeLessThanOrEqual(8);
    const { light, dark, phone } = picturesOf(`${product.name}-flow-${cover}`);
    expect(light ?? dark, product.slug).toBeDefined();
    expect(phone, product.slug).toBeDefined();
  }
});

test("a search for one step finds it in the product and on its own", () => {
  const entries = library();
  const find = (words: string) => search(entries, words).hits.map((hit) => hit.entry);
  expect(find("ai assistant")[0]).toMatchObject({ kind: "product", title: "AI assistant app" });
  for (const words of ["onboarding", "sign in", "Sign up", "login"]) {
    const found = find(words);
    expect(found.some((entry) => entry.pro && entry.kind === "flow"), words).toBe(true);
    expect(found.some((entry) => !entry.pro && entry.kind === "screen"), words).toBe(true);
  }
  expect(find("zzzz")).toEqual([]);
});
