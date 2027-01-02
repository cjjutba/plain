/*
 * Makes the small pictures the search shows, for everything lib/library.ts lists.
 * Most are small copies of pictures that are here already. Those of the free
 * components and of the free gradients are taken from their pages, so the site has to run for them.
 *
 *   pnpm search:pictures                 the missing ones, from localhost:3000
 *   pnpm search:pictures button          these again, after a change to how they look. A screen brings its views
 *   pnpm search:pictures --all           every one again
 *   pnpm search:pictures --url http://localhost:4000
 */
import { existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { basename, join } from "node:path";

import { chromium } from "@playwright/test";
import sharp, { type Sharp } from "sharp";

import { COMPONENTS } from "@/lib/catalog";
import { GRADIENTS } from "@/lib/gradients";
import { library } from "@/lib/library";
import type { Mode } from "@/lib/look";
import { THUMB_SIZE, thumbFile } from "@/lib/thumbs";

import { fourAtOnce, siteUrl } from "./pictures";

const args = process.argv.slice(2);
const URL = siteUrl(args, 3000);
const every = args.includes("--all");
const asked = new Set(args);

/* The colour of a page in each mode, for the room around a part. */
const PAGE = { light: "#ffffff", dark: "#000000" };
const FOLDER = "public/thumbs";
/* What is drawn on its card, and has no picture yet. */
const gradients = new Set(GRADIENTS.filter(({ pro }) => !pro).map(({ name }) => `gradient-${name}`));
const drawn = new Set([...COMPONENTS.map((item) => item.name), ...gradients]);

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
  const queue = all.filter(({ name, file }) => every || (asked.size ? asked.has(name) || asked.has(name.split("--")[0]) : !existsSync(file)));
  console.log(`${queue.length} of ${all.length} pictures to make`);

  const failed: string[] = [];
  const shots = queue.filter(({ name }) => drawn.has(name));
  const copies = queue.filter(({ name }) => !drawn.has(name));
  const copy = async ({ name, mode, page, file }: (typeof queue)[number]) => {
    /* A view has one picture, with no mode in its name. */
    const source = [`public/pro/gradients/${name.replace(/^gradient-/, "")}.avif`, `public/pro/${name}-${mode}.avif`, `public/pro/${name}.avif`, `public/shots/${name}-${mode}.avif`, `public/skill-pictures/${name}-with.avif`].find((path) => existsSync(path));
    if (!source) return failed.push(`${name}: no picture to make it from`);
    await shrink(source, file, mode, page);
  };
  await fourAtOnce(copies, (one) => copy(one).catch((error: Error) => failed.push(`${one.file}: ${error.message}`)));

  if (shots.length) {
    const browser = await chromium.launch();
    await Promise.all(
      (["light", "dark"] as const).map(async (mode) => {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, reducedMotion: "reduce", locale: "en-US", timezoneId: "America/New_York" });
        await context.addInitScript((look) => localStorage.setItem("plain-look", look), JSON.stringify({ mode }));
        const page = await context.newPage();
        for (const { name, file } of shots.filter((one) => one.mode === mode)) {
          try {
            /* The list draws a few cards at a time, so the search brings this one. */
            await page.goto(gradients.has(name) ? `${URL}/gradients` : `${URL}/components?q=${name.replaceAll("-", "+")}`);
            /* The site is dark while lib/light-mode.ts is off. */
            await page.evaluate((dark) => document.documentElement.classList.toggle("dark", dark), mode === "dark");
            await page.addStyleTag({ content: "[data-react-grab], nextjs-portal, header { display: none !important } [data-item-box] { border-radius: 0 !important } [data-item-box]::after { display: none !important }" });
            /* The part of the card above its name. */
            const stage = page.locator(`[data-item="${name.replace(/^gradient-/, "")}"] ${gradients.has(name) ? "" : "[data-item-box]"}`.trim());
            await stage.scrollIntoViewIfNeeded();
            await page.waitForFunction((box) => box!.querySelector("[data-item-thing] > :not([hidden])") !== null, await stage.elementHandle());
            await page.waitForTimeout(500);
            /* The card can end between two pixels, so its last ones are left out. */
            const whole = sharp(await stage.screenshot());
            const { width, height } = await whole.metadata();
            const shot = await whole.extract({ left: 3, top: 3, width: width - 6, height: height - 6 }).toBuffer();
            /* It is not as wide as the picture, so its own colour goes on at the sides. */
            const [r, g, b] = await sharp(shot).extract({ left: 0, top: 0, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
            await save(sharp(shot).resize({ ...THUMB_SIZE, fit: "contain", background: gradients.has(name) ? PAGE[mode] : { r, g, b } }), file);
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
