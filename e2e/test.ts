import { expect, test as base, type Frame, type Locator, type Page } from "@playwright/test";

/** Desktop and phone, as wide as the ones DESIGN.md is checked at. */
export const SIZES = {
  desktop: { width: 1280, height: 800 },
  phone: { width: 390, height: 844 },
} as const;

/** Every test fails when the page logs an error, throws, or asks our server for something that is not there. */
export const test = base.extend<{ problems: string[] }>({
  problems: [
    async ({ page, baseURL, browserName }, use) => {
      const problems: string[] = [];
      page.on("pageerror", (error) => {
        /* Safari's engine reports a page Next was fetching ahead as an error when the reader leaves first. */
        if (browserName === "webkit" && /[?&]_rsc=\S+ due to access control checks\.$/.test(error.message)) return;
        problems.push(`The page threw: ${error.message}`);
      });
      page.on("console", (message) => {
        /* Firefox reports a font as failed when the reader leaves while it loads. The number means stopped by the page: a font that is missing or broken has another. */
        if (browserName === "firefox" && /downloadable font: download failed .* status=2152398850 /.test(message.text())) return;
        if (message.type() === "error") problems.push(`The console says: ${message.text()}`);
      });
      page.on("response", (response) => {
        if (response.status() >= 400 && response.url().startsWith(baseURL!)) problems.push(`${response.status()} for ${response.url()}`);
      });
      await use(problems);
      expect(problems, "Errors in the page").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/**
 * Waits until React runs the page: a click before that does nothing, on a slow
 * machine more than on a quick one. React tags a part while it still works on it,
 * so a tag is not enough: the part has to be in the tree React has finished. What
 * a part listens for on the window, such as the keys of the search, comes right
 * after that, before the next timer behind a frame. A screen in a frame starts by
 * itself, so wait for that frame too before a click in it.
 */
export async function ready(page: Page | Frame) {
  await page.waitForFunction(() => {
    type Fiber = { stateNode: unknown; child: Fiber | null; sibling: Fiber | null };
    const key = Object.keys(document).find((one) => one.startsWith("__reactContainer$"));
    if (!key) return false;
    const { current } = (document as unknown as Record<string, { stateNode: { current: Fiber } }>)[key].stateNode;
    const finished = new Set<unknown>();
    const left: Fiber[] = [current];
    for (let one = left.pop(); one; one = left.pop()) {
      finished.add(one.stateNode);
      if (one.sibling) left.push(one.sibling);
      if (one.child) left.push(one.child);
    }
    const parts = [...document.querySelectorAll("main, h1, button, input, textarea, a[href], [data-slot]")].filter((part) => part.checkVisibility() && !part.closest("[data-sonner-toaster]"));
    return parts.length > 0 && parts.every((part) => finished.has(part));
  });
  await page.evaluate(() => new Promise<void>((next) => requestAnimationFrame(() => setTimeout(next))));
}

/** Opens the page in one mode, as someone who picked it before. */
export function pick(page: Page, mode: string) {
  return page.addInitScript((look) => {
    /* The scan opens frames that have no storage. */
    if (origin !== "null") localStorage.setItem("plain-look", look);
  }, JSON.stringify({ mode, density: "comfortable" }));
}

export async function open(page: Page, path: string) {
  await page.goto(path);
  await ready(page);
}

/** Waits for what fades or slides in to be there. Loops, such as a spinner, never end and are left out. */
export async function settled(page: Page) {
  await page.waitForFunction(() => document.getAnimations().every((one) => one.playState !== "running" || one.effect?.getComputedTiming().endTime === Infinity));
}

/** A person at the page: one who only has a keyboard, or one who points at things. */
export type Person = {
  /** Presses a button, a link or a choice. */
  press: (target: Locator, key?: "Enter" | "Space") => Promise<void>;
  /** Goes to a field and types in it, over what is there. */
  type: (field: Locator, text: string) => Promise<void>;
};

export const PEOPLE = {
  keyboard: (page: Page): Person => {
    /*
     * Tab until it has focus, or Shift and Tab when it is further up the page. A part
     * that Tab never reaches fails here, and so does one that shows no focus.
     */
    async function reach(target: Locator) {
      await expect(target).toBeVisible();
      await expect(target).toBeEnabled();
      /* One question for each press, because a long way through a page takes many and each question takes time. */
      const next = () => target.evaluate((part) => (part === document.activeElement ? null : document.activeElement!.compareDocumentPosition(part) & Node.DOCUMENT_POSITION_PRECEDING ? "Shift+Tab" : "Tab"));
      for (let presses = 0, key = await next(); key; presses++, key = await next()) {
        if (presses === 80) throw new Error(`Tab never reached ${target}`);
        await page.keyboard.press(key);
      }
      expect(await target.evaluate((part) => part.matches(":focus-visible")), `${target} shows its focus`).toBe(true);
    }
    return {
      press: async (target, key = "Enter") => {
        await reach(target);
        await page.keyboard.press(key);
      },
      type: async (field, text) => {
        await reach(field);
        await page.keyboard.press("ControlOrMeta+a");
        await page.keyboard.type(text);
      },
    };
  },
  pointer: (): Person => ({
    press: (target) => target.click(),
    type: async (field, text) => {
      await field.click();
      await field.fill(text);
    },
  }),
};
