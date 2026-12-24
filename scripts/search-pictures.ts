/*
 * Makes the small pictures the search shows, for everything lib/library.ts lists.
 * Most are small copies of pictures that are here already. Those of the free
 * components are taken from the components page, so the site has to run for them.
 *
 *   pnpm search:pictures                 the missing ones, from localhost:3000
 *   pnpm search:pictures button          these again, after a change to how they look
 *   pnpm search:pictures --all           every one again
 *   pnpm search:pictures --url http://localhost:4000
 */
import { existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { basename, join } from "node:path";

import { chromium } from "@playwright/test";
import sharp, { type Sharp } from "sharp";

import { COMPONENTS } from "@/lib/catalog";
import { library } from "@/lib/library";
import type { Mode } from "@/lib/look";
import { THUMB_SIZE, thumbFile } from "@/lib/thumbs";

const args = process.argv.slice(2);
const at = args.indexOf("--url");
const URL = at < 0 ? "http://localhost:3000" : args.splice(at, 2)[1];
const every = args.includes("--all");
const asked = new Set(args);

/* The colour of a page in each mode, for the room around a part. */
const PAGE = { light: "#ffffff", dark: "#000000" };
const FOLDER = "public/thumbs";
const free = new Set(COMPONENTS.map((item) => item.name));

const save = (picture: Sharp, file: string) => picture.avif({ quality: 50, effort: 3 }).toFile(file);

/** A page keeps its top. A part of one is cut free of the room around it, or it would be a dot. */
async function shrink(source: string, file: string, mode: Mode, page: boolean) {
  if (page) return save(sharp(source).resize({ ...THUMB_SIZE, fit: "cover", position: "top" }), file);
  const part = await sharp(source).trim({ threshold: 6 }).toBuffer().catch(() => sharp(source).toBuffer());
  const inner = await sharp(part).resize({ width: THUMB_SIZE.width - 48, height: THUMB_SIZE.height - 48, fit: "inside" }).toBuffer();
  return save(sharp({ create: { ...THUMB_SIZE, channels: 3, background: PAGE[mode] } }).composite([{ input: inner }]), file);
}

async function run() {
  mkdirSync(FOLDER, { recursive: true });
  const wanted = library().flatMap(({ thumb, views, kind }) => {
    if (!thumb) return [];
    const modes: Mode[] = thumb.mode ? [thumb.mode] : ["light", "dark"];
    const page = kind !== "block" && kind !== "component";
    return [...modes.map((mode) => ({ name: thumb.name, mode, page })), ...(views ?? []).flatMap((view) => (view.thumb ? [{ name: view.thumb.name, mode: view.thumb.mode!, page: true }] : []))];
  });
  /* A set shows the picture of one of its screens, so that one is listed twice. */
  const all = [...new Map(wanted.map((one) => [thumbFile(one.name, one.mode), one])).entries()].map(([src, one]) => ({ ...one, file: join("public", src) }));
  const queue = all.filter(({ name, file }) => every || (asked.size ? asked.has(name) : !existsSync(file)));
  console.log(`${queue.length} of ${all.length} pictures to make`);

  const failed: string[] = [];
  const shots = queue.filter(({ name }) => free.has(name));
  const copies = queue.filter(({ name }) => !free.has(name));
  const copy = async ({ name, mode, page, file }: (typeof queue)[number]) => {
    /* A view has one picture, with no mode in its name. */
    const source = [`public/pro/${name}-${mode}.avif`, `public/pro/${name}.avif`, `public/shots/${name}-${mode}.avif`].find((path) => existsSync(path));
    if (!source) return failed.push(`${name}: no picture to make it from`);
    await shrink(source, file, mode, page);
  };
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let one = copies.shift(); one; one = copies.shift()) await copy(one).catch((error: Error) => failed.push(`${one!.file}: ${error.message}`));
    }),
  );

  if (shots.length) {
    const browser = await chromium.launch();
    await Promise.all(
      (["light", "dark"] as const).map(async (mode) => {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, reducedMotion: "reduce", locale: "en-US", timezoneId: "America/New_York" });
        await context.addInitScript((look) => localStorage.setItem("plain-look", look), JSON.stringify({ mode }));
        const page = await context.newPage();
        await page.goto(`${URL}/components`);
        await page.addStyleTag({ content: "[data-react-grab], nextjs-portal, header { display: none !important }" });
        for (const { name, file } of shots.filter((one) => one.mode === mode)) {
          try {
            /* The part of the card above its name. */
            const stage = page.locator("div:has(> a)").filter({ has: page.locator(`> a[href="/components/${name}"]`) }).locator("> div").first();
            await stage.scrollIntoViewIfNeeded();
            await page.waitForFunction((box) => box!.querySelector(":scope > :not([hidden])") !== null, await stage.elementHandle());
            await page.waitForTimeout(500);
            await save(sharp(await stage.screenshot()).resize({ ...THUMB_SIZE, fit: "contain", background: PAGE[mode] }), file);
          } catch (error) {
            failed.push(`${file}: ${(error as Error).message.split("\n")[0]}`);
          }
        }
        await context.close();
      }),
    );
    await browser.close();
  }

  const known = new Set(all.map(({ file }) => basename(file)));
  for (const file of readdirSync(FOLDER)) if (!known.has(file)) rmSync(join(FOLDER, file));
  if (failed.length) {
    console.error(failed.join("\n"));
    process.exitCode = 1;
  }
}

void run();
