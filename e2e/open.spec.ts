import type { Page } from "@playwright/test";

import { everything } from "./changed";
import { BLOCK_VIEWS, SCREEN_VIEWS, SITE, type Opened } from "./pages";
import { SIZES, expect, open, pick, settled, test } from "./test";

/*
 * Opens everything at two sizes in both modes. Each has to load without an
 * error, show words and pictures, and never scroll sideways.
 */

/** What is wrong with the page as it stands. */
function faults(page: Page, path: string) {
  /* A page that is still loading shows its shell and grey bars, so one word is enough there. */
  return page.evaluate((least) => {
    const found: string[] = [];
    const wide = document.documentElement.clientWidth;

    const over = document.documentElement.scrollWidth - wide;
    if (over > 0) {
      const names = [...document.body.querySelectorAll("*")]
        .filter((part) => part.getBoundingClientRect().right > wide + 1)
        .slice(-3)
        .map((part) => `<${part.tagName.toLowerCase()} class="${part.getAttribute("class") ?? ""}">`);
      found.push(`It scrolls sideways by ${over}px. Past the edge: ${names.join(", ")}`);
    }

    let words = "";
    const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      const text = texts.currentNode;
      const parent = text.parentElement!;
      /* The menu on a demo is not part of the screen. */
      if (!text.textContent!.trim() || parent.closest("script, style, [aria-label='Step to show'], [aria-label='View to show']")) continue;
      if (!parent.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      const range = document.createRange();
      range.selectNodeContents(text);
      const box = range.getBoundingClientRect();
      /* The site's pages cut off what is too wide, so nothing scrolls. Words lost that way are found here. */
      if (box.width > 0 && (box.right > wide + 1 || box.left < -1)) {
        let edge: Element | null = parent;
        while (edge && getComputedStyle(edge).overflowX === "visible") edge = edge.parentElement;
        if (edge && getComputedStyle(edge).overflowX === "clip" && edge.clientWidth === wide) found.push(`Cut off at the side: "${text.textContent!.trim().slice(0, 60)}"`);
      }
      if (box.width > 0 && box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < wide) words += text.textContent!.trim();
    }
    if (words.length < least) found.push(`It is blank. The only words in view are "${words}"`);

    for (const image of document.images) if (image.complete && image.naturalWidth === 0 && image.checkVisibility()) found.push(`A picture did not load: ${image.currentSrc.slice(0, 120)}`);
    /* A fallback is a font of the reader's own computer, which may not have it. */
    for (const font of document.fonts) if (font.status === "error" && !font.family.includes("Fallback")) found.push(`The font ${font.family} did not load`);
    return found;
  }, path.includes("loading") ? 1 : 12);
}

function opens(what: string, list: Opened[], address: (path: string, mode: string) => string) {
  /* On a pull request a later step opens twice, not four times. The nightly run does all four. */
  const runs = ({ later }: Opened, size: string, mode: string) => everything || !later || (size === "desktop") === (mode === "light");
  for (const [size, viewport] of Object.entries(SIZES)) {
    for (const mode of ["light", "dark"]) {
      test.describe(`${what}, ${size}, ${mode}`, () => {
        test.use({ viewport, hasTouch: size === "phone", contextOptions: { reducedMotion: "reduce" } });
        for (const { name, path } of list.filter((one) => runs(one, size, mode))) {
          test(name, async ({ page }) => {
            await pick(page, mode);
            await open(page, address(path, mode));
            await settled(page);
            expect(await page.evaluate(() => document.documentElement.classList.contains("dark"))).toBe(mode === "dark");
            /* A panel or a list may still be on its way in. What is wrong for good stays wrong. */
            await expect.poll(() => faults(page, path)).toEqual([]);
          });
        }
      });
    }
  }
}

const same = (path: string) => path;
/* A screen with a look of its own says which mode it opens in, so ask for the other one too. */
const pinned = (path: string, mode: string) => `${path}${path.includes("?") ? "&" : "?"}mode=${mode}`;

opens("Site", SITE, same);
opens("Block", BLOCK_VIEWS, pinned);
opens("Screen", SCREEN_VIEWS, pinned);
