import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

import { everything } from "./changed";
import { BLOCK_VIEWS, COMPONENT_PAGES, SCREEN_VIEWS, SITE, type Opened } from "./pages";
import { SIZES, expect, open, pick, settled, test } from "./test";

/*
 * Opens everything on a desktop in light and on a phone in dark. The nightly run
 * does both sizes in both modes. Each has to load without an error, show words
 * and pictures, and never scroll sideways. On a desktop in Chromium a scan reads
 * the page too.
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

/*
 * The scan looks for what a machine can see: roles, names, labels and contrast,
 * against WCAG 2.2 A and AA. It can't tell if a page makes sense to someone who
 * only hears it. It reads the page and not the browser, so Chromium does it for
 * all three.
 */
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/** All that dark mode can change. */
const COLOURS = ["color-contrast", "link-in-text-block"];

/*
 * Left out everywhere. The first is still an experiment in axe, and takes the
 * initials in an avatar for a label. The second asks 24px of every small part
 * of a dense calendar or board, and can't see that the same thing has a larger
 * control next to it.
 */
const LEFT_OUT = ["label-content-name-mismatch", "target-size"];

/** What we know about and have not fixed. The test fails when an entry is no longer needed, so the list only gets shorter. */
const KNOWN: Record<string, string[]> = {
  /* Links by colour alone, which is part of the look. */
  "plum-chat-screen": ["link-in-text-block"],
  "midnight-onboarding-screen": ["link-in-text-block"],
};

/** What the scan finds on the page, or only in its colours. */
async function violations(page: Page, name: string, rules?: string[]) {
  /* What is in a frame has a page of its own, and is scanned there. */
  const scan = new AxeBuilder({ page }).exclude("iframe");
  const { violations } = await (rules ? scan.withRules(rules) : scan.withTags(TAGS).disableRules(LEFT_OUT)).analyze();
  const known = (KNOWN[name.split("?")[0]] ?? []).filter((id) => !rules || rules.includes(id));
  return [
    ...violations
      .filter(({ id }) => !known.includes(id))
      .flatMap(({ id, help, nodes }) => nodes.map((node) => `${id}: ${help}. ${node.target.join(" ")} ${node.any[0]?.message ?? node.all[0]?.message ?? node.none[0]?.message ?? ""}`)),
    ...known.filter((id) => !violations.some((one) => one.id === id)).map((id) => `${id} is fixed, so take it out of KNOWN`),
  ];
}

function opens(what: string, list: Opened[], address: (path: string, mode: string) => string) {
  for (const [size, viewport] of Object.entries(SIZES)) {
    for (const mode of ["light", "dark"]) {
      if (!everything && (size === "desktop") !== (mode === "light")) continue;
      test.describe(`${what}, ${size}, ${mode}`, () => {
        test.use({ viewport, hasTouch: size === "phone", contextOptions: { reducedMotion: "reduce" } });
        for (const { name, path, later } of list) {
          test(name, async ({ page, browserName }) => {
            await pick(page, mode);
            await open(page, address(path, mode));
            await settled(page);
            expect(await page.evaluate(() => document.documentElement.classList.contains("dark"))).toBe(mode === "dark");
            /* A panel or a list may still be on its way in. What is wrong for good stays wrong. */
            await expect.poll(() => faults(page, path)).toEqual([]);
            if (browserName !== "chromium" || size !== "desktop" || later) return;
            expect(await violations(page, name)).toEqual([]);
            if (mode === "dark" || everything) return;
            /* The page is not opened again for the colours of dark, only at night. */
            await page.evaluate(() => {
              document.documentElement.classList.add("dark");
              document.documentElement.style.colorScheme = "dark";
            });
            await settled(page);
            expect(await violations(page, name, COLOURS), "In dark").toEqual([]);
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
opens("Component", COMPONENT_PAGES, same);
opens("Block", BLOCK_VIEWS, pinned);
opens("Screen", SCREEN_VIEWS, pinned);
