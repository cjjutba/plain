/*
 * Takes the pictures of the free screens and the blocks that the site shows,
 * from this site running on this computer. It takes the ones that are missing.
 *
 *   pnpm screen:pictures                    the missing ones, from localhost:3000
 *   pnpm screen:pictures wave-auth-screen   these again, after a change to how they look
 *   pnpm screen:pictures --url http://localhost:4000
 */
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

import { chromium, type Page } from "@playwright/test";
import sharp from "sharp";

import { flows } from "@/components/site/flows";
import { BLOCKS, type Block } from "@/lib/blocks";
<<<<<<< HEAD
import { SCALE, SMALL } from "@/lib/pro";
import { SCREENS, type Screen } from "@/lib/screens";
import { SHOT_SIZES, WALK, blockSize, shotFile, shotModes, smallFile, stepFile } from "@/lib/shots";
=======
import { SCREENS, type Screen } from "@/lib/screens";
import { SHOT_SIZES, WALK, blockSize, shotFile, shotModes, stepFile } from "@/lib/shots";
>>>>>>> origin/main

const FOLDER = "public/shots";
const AT_ONCE = 4;

const args = process.argv.slice(2);
const at = args.indexOf("--url");
const URL = at < 0 ? "http://localhost:3000" : args.splice(at, 2)[1];
const asked = new Set(args);

/* The menu that picks a step is not part of the screen, and neither are the tools of the dev server. */
const HIDE = '[data-react-grab], nextjs-portal, div:has(> [aria-label="View to show"]), div:has(> [aria-label="Step to show"]) { display: none !important }';

/* What plays when it opens is taken at its end, which this gets to. */
const READY: Record<string, (page: Page) => Promise<unknown>> = {
  "agent-steps": (page) => page.getByRole("button", { name: /^Worked for/ }).click(),
};

<<<<<<< HEAD
type Shot = { /** For naming it on the command line. */ of: string; file: string; path: string; size: { width: number; height: number }; /** Pixels in the picture for each one of the page. */ scale: number; /** Whether the cards get a small copy of it. */ small?: boolean };

const shotsOfScreen = ({ name, mode }: Screen): Shot[] =>
  shotModes(mode).flatMap((look) => (["wide", "phone"] as const).map((size) => ({ of: name, file: join("public", shotFile(name, look, size)), path: `/view/${name}?mode=${look}`, size: SHOT_SIZES[size], scale: size === "phone" ? 2 : SCALE, small: size === "wide" })));
=======
type Shot = { /** For naming it on the command line. */ of: string; file: string; path: string; size: { width: number; height: number }; /** Pixels in the picture for each one of the page. */ scale: number };

const shotsOfScreen = ({ name, mode }: Screen): Shot[] =>
  shotModes(mode).flatMap((look) => (["wide", "phone"] as const).map((size) => ({ of: name, file: join("public", shotFile(name, look, size)), path: `/view/${name}?mode=${look}`, size: SHOT_SIZES[size], scale: size === "phone" ? 2 : 1.4 })));
>>>>>>> origin/main

/* A small block is taken sharper, because its card is nearly as wide as it is. */
const shotsOfBlock = ({ name, thumb }: Block): Shot[] =>
  shotModes().map((look) => ({ of: name, file: join("public", shotFile(name, look, "wide")), path: `/view/${name}?mode=${look}`, size: blockSize(thumb), scale: thumb > 1000 ? 1.4 : 2 }));

const steps = flows()
  .filter((flow) => flow.name === WALK)
  .flatMap(({ name, mode, steps }) => steps.map((step): Shot => ({ of: name, file: join("public", stepFile(step)), path: `/view/${name}?mode=${mode}&step=${step}`, size: SHOT_SIZES.phone, scale: 2 })));

const all = [...SCREENS.flatMap(shotsOfScreen), ...BLOCKS.flatMap(shotsOfBlock), ...steps];
<<<<<<< HEAD

const shrink = (file: string) => sharp(file).resize({ width: SMALL }).avif({ quality: 50, effort: 3 }).toFile(smallFile(file));
=======
>>>>>>> origin/main

async function run() {
  mkdirSync(FOLDER, { recursive: true });
  const queue = all.filter((shot) => (asked.size ? asked.has(shot.of) : !existsSync(shot.file)));
  console.log(`${queue.length} of ${all.length} pictures to take`);
  const browser = await chromium.launch();
  const failed: string[] = [];
<<<<<<< HEAD
  const take = async ({ of, file, path, size, scale, small }: Shot) => {
=======
  const take = async ({ of, file, path, size, scale }: Shot) => {
>>>>>>> origin/main
    const context = await browser.newContext({ viewport: size, deviceScaleFactor: scale, reducedMotion: "reduce", locale: "en-US", timezoneId: "America/New_York" });
    try {
      const page = await context.newPage();
      const problems: string[] = [];
      page.on("pageerror", (error) => problems.push(error.message));
      page.on("response", (response) => {
        if (response.status() >= 400) problems.push(`${response.status()} for ${response.url()}`);
      });
      await page.goto(URL + path);
      await page.evaluate(() => document.fonts.ready.then(() => {}));
      await page.waitForTimeout(1800);
      await READY[of]?.(page);
      if (READY[of]) await page.waitForTimeout(800);
      await page.addStyleTag({ content: HIDE });
      await page.evaluate(() => {
        if (!document.querySelector("[role=dialog]")) (document.activeElement as HTMLElement | null)?.blur();
      });
      const png = await page.screenshot();
      if (problems.length) throw new Error(problems[0]);
      const picture = await sharp(png).avif({ quality: 50, effort: 3 }).toBuffer();
      /* One colour from edge to edge packs into almost nothing. */
      if (picture.length < 2500) throw new Error("the page is empty");
      writeFileSync(file, picture);
      if (small) await shrink(file);
    } finally {
      await context.close();
    }
  };
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      for (let shot = queue.shift(); shot; shot = queue.shift()) await take(shot).catch((error: Error) => failed.push(`${shot!.file}: ${error.message.split("\n")[0]}`));
    }),
  );
  await browser.close();
  for (const { file, small } of all) if (small && existsSync(file) && !existsSync(smallFile(file))) await shrink(file);
  /* A screen that is gone takes its pictures with it. */
  const known = new Set(all.flatMap(({ file, small }) => (small ? [file, smallFile(file)] : [file])).map((file) => basename(file)));
  for (const file of readdirSync(FOLDER)) if (!known.has(file)) rmSync(join(FOLDER, file));
  if (failed.length) {
    console.error(failed.join("\n"));
    process.exitCode = 1;
  }
}

void run();
