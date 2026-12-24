/*
 * Fills the Pro catalogue of this site from Plain Pro, which is a private
 * repository. Plain Pro is the one source: a screen, a product or a part that
 * is new there shows up here with no page to edit.
 *
 *   pnpm pro:sync                 reads ../plain-pro
 *   pnpm pro:sync <folder>        reads another checkout
 *
 * This repository is public, so only the words listed below are copied: names,
 * titles, descriptions, search words and the names of the views. Never code,
 * props, usage or registry files. tests/pro.test.ts holds it to that.
 *
 * The pictures are a second step, because they need Plain Pro running:
 * scripts/pro-pictures.ts.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

import type { ProCatalogue, ProFlow, ProPart, ProProduct, ProScreen, ProSet } from "@/lib/pro";
import { proFolder } from "@/lib/pro-folder";
import { SCREENS } from "@/lib/screens";

const OUT = "content/pro/catalogue.json";

/* What Plain Pro has in its own lists. Only the fields read here are named. */
type TheirScreen = Pick<ProScreen, "name" | "title" | "description" | "mode"> & { category: string };
type TheirPart = Pick<ProPart, "name" | "title" | "description" | "words">;
type TheirProduct = {
  name: string;
  title: string;
  description: string;
  href: string;
  flows: ProFlow[];
  groups: { id: string; title: string; text: string; kind: "component" | "block" | "screen"; parts: TheirPart[] }[];
};

/* The screen that says most about a product. Without a line here, it is the one its first flow starts on. */
const COVERS: Record<string, string> = { loft: "loft-chat-screen" };

/* The same for a set. The sets come in this order, what most products need first, and a new one after them. */
const SET_COVERS: Record<string, string> = {
  billing: "brick-checkout-screen",
  booking: "mirror-booking-screen",
  money: "cobalt-stocks-screen",
  applications: "wharf-visa-screen",
  studio: "vibe-images-screen",
  console: "strata-deploy-screen",
};

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function load<T>(folder: string, file: string): Promise<Partial<T>> {
  const path = join(folder, file);
  return existsSync(path) ? import(pathToFileURL(path).href) : {};
}

/** The steps or views a demo can open, read from its source, the way e2e/pages.ts does for the free ones. */
function views(folder: string, screen: string): Pick<ProScreen, "param" | "views"> {
  const path = join(folder, "components/docs/screen-demos", `${screen}.tsx`);
  const list = existsSync(path) ? readFileSync(path, "utf8").match(/^const (STEPS|VIEWS)\b[^=]*= \[\n([\s\S]*?)^\]/m) : null;
  if (!list) throw new Error(`Can't read the views of ${screen} in ${path}`);
  return {
    param: list[1] === "STEPS" ? "step" : "view",
    views: [...list[2].matchAll(/^ {2}\{ value: "([^"]+)", label: "((?:[^"\\]|\\.)*)"/gm)].map(([, id, label]) => ({ id, label: label.replace(/^\d+\. /, "").replaceAll('\\"', '"') })),
  };
}

async function setsOf(folder: string): Promise<ProSet[]> {
  const theirs = await load<{ SCREENS: TheirScreen[]; SCREEN_CATEGORIES: { id: string; label: string; text: string }[] }>(folder, "lib/screens.ts");
  const free = new Set(SCREENS.map((screen) => screen.name));
  const pro = (theirs.SCREENS ?? []).filter((screen) => !free.has(screen.name));
  return (theirs.SCREEN_CATEGORIES ?? []).flatMap(({ id, label, text }) => {
    const screens = pro.filter((screen) => screen.category === id).map(({ name, title, description, mode }) => ({ name, title, description, mode: mode ?? ("light" as const), ...views(folder, name) }));
    const cover = screens.some((screen) => screen.name === SET_COVERS[id]) ? SET_COVERS[id] : screens[0]?.name;
    return cover ? [{ id, label, text, cover, screens }] : [];
  });
}

async function productsOf(folder: string): Promise<ProProduct[]> {
  const { PRODUCTS = [] } = await load<{ PRODUCTS: TheirProduct[] }>(folder, "lib/products.ts");
  return PRODUCTS.map((product) => ({
    name: product.name,
    slug: slug(product.title),
    title: product.title,
    description: product.description,
    href: product.href,
    cover: COVERS[product.name] ?? product.flows[0].parts[0],
    flows: product.flows.map(({ id, title, text, words, parts, href }) => ({ id, title, text, words, parts, href })),
    groups: product.groups.map(({ id, title, text, kind, parts }) => ({
      id,
      title,
      text,
      kind,
      parts: parts.map(({ name, title, description, words }) => ({ name, slug: name.replace(`${product.name}-`, ""), title, description, words })),
    })),
  }));
}

/** Later folders add to earlier ones, for work that is still on its own branch. */
async function sync() {
  const folders = process.argv.slice(2).length ? process.argv.slice(2).map((folder) => resolve(folder)) : [proFolder()];
  const catalogue: ProCatalogue = { products: [], sets: [] };
  for (const folder of folders) {
    if (!existsSync(join(folder, "package.json"))) throw new Error(`There is no Plain Pro in ${folder}. Give its folder: pnpm pro:sync <folder>`);
    for (const product of await productsOf(folder)) if (!catalogue.products.some((one) => one.name === product.name)) catalogue.products.push(product);
    for (const set of await setsOf(folder)) if (!catalogue.sets.some((one) => one.id === set.id)) catalogue.sets.push(set);
  }
  const order = Object.keys(SET_COVERS);
  const place = (set: ProSet) => (order.includes(set.id) ? order.indexOf(set.id) : order.length);
  catalogue.sets.sort((a, b) => place(a) - place(b));
  if (!catalogue.sets.length || !catalogue.products.length) throw new Error(`Found ${catalogue.sets.length} sets and ${catalogue.products.length} products in ${folders.join(", ")}. Nothing was written`);

  const before = existsSync(OUT) ? readFileSync(OUT, "utf8") : "";
  const after = `${JSON.stringify(catalogue, null, 1)}\n`;
  writeFileSync(OUT, after);
  const screens = catalogue.sets.reduce((sum, set) => sum + set.screens.length, 0);
  console.log(`${catalogue.products.length} products and ${screens} screens in ${catalogue.sets.length} sets. ${before === after ? "Nothing changed." : `Wrote ${OUT}. Now run pnpm pro:pictures for the ones that have none.`}`);
}

void sync();
