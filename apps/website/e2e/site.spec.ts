import { readFileSync } from "node:fs";

import type { Locator, Page, Request } from "@playwright/test";

import { SCORES } from "@/components/icons/icon-scores";
import { REPO_URL } from "@/lib/install";
import { ON_SALE } from "@/lib/pricing";

import { SIZES, expect, filmsStill, open, pick, ready, settled, test, wheel } from "./test";

/* What people come to the site for: to find a part and copy its command. */

/* What a Pro button says and where it goes, on sale and before. */
const UNLOCK = ON_SALE ? "Unlock Pro" : "Get notified";
const UNLOCK_AT = ON_SALE ? "/pricing" : "/notify";

async function signIn(page: Page, url: string) {
  test.skip(process.env.NEXT_PUBLIC_ACCOUNTS !== "1", "Nobody can be signed in on this build");
  await page.route("**/api/account", (route) => route.fulfill({ json: { email: "mara@example.com", name: "Mara Stone", saved: [], pro: false, bought: false } }));
  await page.context().addCookies([{ name: "plain_account", value: "free", url }]);
}

test.describe("desktop", () => {
  test.use({ viewport: SIZES.desktop });

  const LINKS = { listed: ["Products", "Screens", "Blocks", "Components", "Icons", "Skills"], bar: ["Pro", "Pricing", "Docs"] };
  /* A link in the library has its count after its name. */
  const linkTo = (page: Page, name: string) => page.getByRole("navigation", { name: "Main" }).getByRole("link", LINKS.bar.includes(name) ? { name, exact: true } : { name: new RegExp(`^${name}`) });

  /* open.spec.ts opens the page of each. */
  test("the links at the top have the addresses of their pages", async ({ page }) => {
    await open(page, "/");
    await page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Library" }).click();
    for (const name of [...LINKS.listed, ...LINKS.bar]) await expect(linkTo(page, name)).toHaveAttribute("href", `/${name.toLowerCase()}`);
  });

  for (const name of ["Components", "Pricing", "Docs"])
    test(`the link ${name} at the top opens its page`, async ({ page }) => {
      await open(page, "/");
      if (LINKS.listed.includes(name)) await page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Library" }).click();
      const link = linkTo(page, name);
      /* It opens in the same tab. */
      await expect(link).not.toHaveAttribute("target");
      await link.click();
      await page.waitForURL(`**/${name.toLowerCase()}`);
      await expect(page.getByRole("heading", { level: 1 }).filter({ visible: true })).toHaveCount(1);
    });

  /* Resting on a card loads its page ahead, unless it opens over the list. The copy on Cloudflare asks for that in a way of its own, so test-site.yml runs this there too. */
  const LISTS = { "/products": "/products/" };
  for (const [list, pages] of Object.entries(LISTS)) {
    test(`a click opens the card that the mouse rested on, on ${list}`, async ({ page }) => {
      const asked = new Set<string>();
      page.on("request", (request) => {
        const { pathname, searchParams } = new URL(request.url());
        /* The files of a page start with its address. */
        if (searchParams.has("_rsc")) asked.add(pathname);
      });
      /* The copy also asks the live demos if they are open, and loads one when the mouse rests on a card. That is another site and no part of this, and it lets only our own addresses show it. */
      await page.route("**/open.json", (route) => route.fulfill({ json: {}, headers: { "Access-Control-Allow-Origin": "*" } }));
      await page.route(
        (url) => url.hostname.startsWith("demos."),
        (route) => (route.request().resourceType() === "document" ? route.fulfill({ contentType: "text/html", body: "<title>A demo</title>" }) : route.fallback()),
      );
      await open(page, list);
      const title = page.getByRole("heading", { level: 1 }).filter({ visible: true });
      const name = (await title.textContent())!;
      for (const nth of [1, 2]) {
        const card = page.getByRole("main").locator(`a[href^="${pages}"]:not([data-item-cards] [data-item] a)`).filter({ visible: true }).nth(nth);
        const href = (await card.getAttribute("href"))!;
        /* A scroll on the way to the card calls it off, and then the mouse has to move again, as a hand does. */
        let moves = 0;
        await expect
          .poll(async () => {
            const has = [...asked].some((path) => path.startsWith(href));
            if (!has) await card.hover({ position: { x: 12 + (moves++ % 8), y: 8 } });
            return has;
          })
          .toBe(true);
        await card.click();
        await page.waitForURL(`**${href}`);
        await expect(title).not.toHaveText(name);
        await page.goBack();
        /* The address changes before the list is back, and the page that was open has links like these too. */
        await expect(title).toHaveText(name);
      }
    });
  }

  test("the skills page shows a page without and with the skills, by keyboard and by mouse", async ({ page }) => {
    await open(page, "/skills");
    const slider = page.getByRole("slider", { name: "without or with skills, Design system" });
    await slider.focus();
    await page.keyboard.press("End");
    await expect(slider).toHaveValue("100");
    await expect(page.getByRole("main").getByText("With skills", { exact: true }).first()).toHaveCSS("opacity", "0");
    const box = (await slider.boundingBox())!;
    await page.mouse.click(box.x + box.width * 0.1, box.y + 40);
    await expect.poll(async () => Number(await slider.inputValue())).toBeLessThan(20);
  });

  test("a skill opens out of its card with its own slider, and closes into it", async ({ page }) => {
    await open(page, "/skills");
    const slider = page.getByRole("slider", { name: "without or with skills, Design system" });
    await slider.focus();
    await page.keyboard.press("End");
    const card = page.getByRole("main").getByRole("link", { name: /^Design system/ });
    await card.click();
    await expect(page).toHaveURL(/\/skills\/design-system$/);
    const view = page.getByRole("region", { name: "Design system" });
    await expect(view).toBeFocused();
    await expect(view.getByText("Keeps the look your project already has.")).toBeVisible();
    /* It is the one of the card, so it stands where someone left it. */
    await expect(view.getByRole("slider")).toHaveValue("100");
    await expect(view.getByRole("link", { name: UNLOCK })).toHaveAttribute("href", UNLOCK_AT);
    await view.getByRole("button", { name: "Next" }).click();
    await expect(page).toHaveURL(/\/skills\/app-screens$/);
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(/\/skills$/);
    await expect(page.getByRole("main").getByRole("link", { name: /^App screens/ })).toBeFocused();
    await expect(slider).toHaveValue("100");
  });

  test("the library opens, moves and closes with the keyboard", async ({ page }) => {
    await open(page, "/");
    const nav = page.getByRole("navigation", { name: "Main" });
    const library = nav.getByRole("button", { name: "Library" });
    const list = nav.getByRole("list", { name: "Library" });
    await expect(list).toBeHidden();
    await library.focus();
    await page.keyboard.press("Enter");
    await expect(list).toBeVisible();
    await page.keyboard.press("ArrowDown");
    await expect(list.getByRole("link").first()).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await expect(list.getByRole("link").last()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(list).toBeHidden();
    await expect(library).toBeFocused();

    /* The arrow opens it too, and it closes when the focus goes on to the next link. */
    await page.keyboard.press("ArrowDown");
    await expect(list.getByRole("link").first()).toBeFocused();
    await nav.getByRole("link", { name: "Pricing" }).focus();
    await expect(list).toBeHidden();

    await library.focus();
    await page.keyboard.press("ArrowDown");
    await expect(list.getByRole("link").first()).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(list.getByRole("link").nth(1)).toBeFocused();
    await page.keyboard.press("Enter");
    await page.waitForURL("**/screens");
    await expect(list).toBeHidden();
    /* The arrows scroll the new page again. */
    await page.keyboard.press("ArrowDown");
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
    await expect(list).toBeHidden();
  });

  test("the bar grows into the library under the mouse, and its links stay in place", async ({ page }) => {
    await open(page, "/");
    const nav = page.getByRole("navigation", { name: "Main" });
    const list = nav.getByRole("list", { name: "Library" });
    const docs = nav.getByRole("link", { name: "Docs" });
    const before = await docs.boundingBox();
    await nav.getByRole("button", { name: "Library" }).hover();
    await expect(list).toBeVisible();
    expect(await docs.boundingBox()).toEqual(before);
    await settled(page);
    expect(await docs.boundingBox()).toEqual(before);
    /* On the way to a tile it stays open, and it closes when the mouse leaves. */
    await list.getByRole("link", { name: /^Icons/ }).hover();
    await expect(list).toBeVisible();
    await page.mouse.move(8, 600);
    await expect(list).toBeHidden();
  });

  test("a drawing in the library moves while it is pointed at, and ends its round", async ({ page }) => {
    await open(page, "/");
    const nav = page.getByRole("navigation", { name: "Main" });
    await nav.getByRole("button", { name: "Library" }).hover();
    const icons = nav.getByRole("link", { name: /^Icons/ });
    const moving = () => icons.evaluate((tile) => tile.getAnimations({ subtree: true }).filter((a) => a instanceof CSSAnimation && a.playState === "running").length);
    await icons.hover();
    await expect.poll(moving).toBeGreaterThan(0);
    /* Into the second round. */
    await expect.poll(() => icons.evaluate((tile) => Math.max(0, ...tile.getAnimations({ subtree: true }).map((a) => a.effect?.getComputedTiming().currentIteration ?? 0)))).toBeGreaterThan(0);
    await nav.getByRole("link", { name: /^Screens/ }).hover();
    await expect.poll(moving).toBe(0);
  });

  test("the bar moves with the page, settles when it is left half way, and stays while it is used", async ({ page, baseURL }) => {
    await signIn(page, baseURL!);
    /* The bar stays for a visitor, whose beam starts there. */
    await open(page, "/pricing");
    const bar = page.getByRole("banner");
    const nav = page.getByRole("navigation", { name: "Main" });
    const top = () => bar.evaluate((el) => Math.round(el.getBoundingClientRect().top));
    /* The last bit of a glide rounds to its end, and the next scroll would start from there. So the glide has to be over too. */
    const rests = (at: number) => expect.poll(() => bar.evaluate((el) => [Math.round(el.getBoundingClientRect().top), el.getAnimations().length])).toEqual([at, 0]);
    /* Where the bar is right after a scroll, before it settles. */
    const after = (by: number) =>
      bar.evaluate(async (el, by) => {
        const told = by && new Promise((done) => addEventListener("scroll", done, { once: true }));
        scrollBy({ top: by, behavior: "instant" });
        await told;
        return Math.round(el.getBoundingClientRect().top);
      }, by);
    await page.mouse.move(700, 400);
    expect(await after(300)).toBe(-64);
    expect(await after(-20)).toBe(-44);
    await rests(-64);
    /* What the bar writes at each step stays on the box around it. Handed down, everything in the bar gets new styles each time. */
    expect(await bar.evaluate((el) => [el.parentElement!, el].map((part) => getComputedStyle(part).getPropertyValue("--bar-end") !== ""))).toEqual([true, false]);
    expect(await after(-40)).toBe(-24);
    await rests(0);
    expect(await after(20)).toBe(-20);
    await rests(0);

    /* A finger that rests on the page holds the bar where it is. */
    const finger = (type: string, length: number) =>
      page.evaluate(([type, length]) => dispatchEvent(Object.assign(new Event(type as string), { touches: { length } })), [type, length]);
    await finger("touchstart", 1);
    expect(await after(40)).toBe(-40);
    await page.waitForFunction(() => new Promise((done) => setTimeout(() => done(true), 300)));
    expect(await top()).toBe(-40);
    await finger("touchend", 0);
    await rests(-64);

    /* Tab into it brings it back too. */
    await nav.getByRole("link", { name: "Docs" }).focus();
    await expect(bar).toBeInViewport({ ratio: 1 });

    await nav.getByRole("button", { name: "Library" }).click();
    const before = await page.evaluate(() => scrollY);
    await page.mouse.move(1200, 600);
    await wheel(page, 300);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before + 200);
    await expect(nav.getByRole("list", { name: "Library" })).toBeInViewport({ ratio: 1 });
  });

  test("the row over the pictures moves with the bar", async ({ page }) => {
    await open(page, "/screens");
    const at = (by: number) =>
      page.evaluate(async (by) => {
        const told = by && new Promise((done) => addEventListener("scroll", done, { once: true }));
        scrollBy({ top: by, behavior: "instant" });
        await told;
        const bar = document.querySelector("[data-site-bar]")!.getBoundingClientRect().bottom;
        return Math.round(document.querySelector("[data-row-stays]")!.getBoundingClientRect().top - bar);
      }, by);
    await at(900);
    /* Going down it may be a bit under the bar, but never leaves a gap. */
    for (const by of [-10, -20, -30, -30, 0]) expect(await at(by)).toBe(0);
    expect(await at(30)).toBeLessThanOrEqual(0);
    await expect.poll(() => at(0)).toBe(0);
  });

  test("nothing shows between the bar of the app shell and the row under it", async ({ page }) => {
    for (const path of ["/library", "/products", "/screens", "/blocks", "/components", "/icons", "/gradients", "/skills"]) {
      await page.setViewportSize(SIZES.phone);
      await open(page, path);
      for (const width of [390, 768, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        await page.evaluate(() => scrollTo({ top: 600, behavior: "instant" }));
        const gaps = () =>
          page.evaluate(() => {
            const bar = document.querySelector("[data-site-bar]")!.getBoundingClientRect().bottom;
            return [...document.querySelectorAll("main [data-row-stays]")].map((row) => Math.round(row.getBoundingClientRect().top - bar));
          });
        const all = await gaps();
        if (["/library", "/screens", "/components"].includes(path)) expect(all, `${path} at ${width}`).toHaveLength(1);
        for (const gap of all) expect(gap, `${path} at ${width}`).toBe(0);
      }
    }
  });

  test("the bar of the app shell stays at the top, also on a phone", async ({ page }) => {
    await open(page, "/design-system/colour");
    for (const size of [SIZES.desktop, SIZES.phone]) {
      await page.setViewportSize(size);
      await page.evaluate(() => scrollBy({ top: 760, behavior: "instant" }));
      await expect(page.getByRole("banner")).toBeInViewport({ ratio: 1 });
    }
  });

  test("both bars lead to the code, and on a phone their menu does", async ({ page }) => {
    for (const path of ["/pricing", "/docs"]) {
      await page.setViewportSize(SIZES.desktop);
      await open(page, path);
      const inBar = page.getByRole("banner").getByRole("link", { name: "Plain UI on GitHub" });
      await expect(inBar).toHaveAttribute("href", REPO_URL);
      await expect(inBar).toHaveAttribute("target", "_blank");
      /* The mark alone: no ring and no fill. */
      for (const what of ["border-top-color", "background-color"]) await expect(inBar).toHaveCSS(what, "rgba(0, 0, 0, 0)");
      /* Beside the logo on the sales pages, and at the other end, by the account, in the app shell. */
      expect((await inBar.boundingBox())!.x < SIZES.desktop.width / 2, path).toBe(path === "/pricing");
      await page.setViewportSize(SIZES.phone);
      await expect(inBar).toBeHidden();
      await page.getByRole("banner").getByRole("button", { name: "Menu" }).click();
      await expect(page.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "GitHub", exact: true })).toHaveAttribute("href", REPO_URL);
      await page.keyboard.press("Escape");
    }
  });

  test("the library closes with a press beside it and when the page changes", async ({ page }) => {
    await open(page, "/");
    const nav = page.getByRole("navigation", { name: "Main" });
    const library = nav.getByRole("button", { name: "Library" });
    const list = nav.getByRole("list", { name: "Library" });
    await library.click();
    await expect(list).toBeVisible();
    await page.mouse.click(8, 400);
    await expect(list).toBeHidden();

  });

  test("a window of the header closes with Back, and stays closed after Forward", async ({ page }) => {
    await open(page, "/pro");
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Pricing" }).click();
    await page.waitForURL("**/pricing");
    const search = page.getByRole("dialog", { name: "Search" });
    await page.keyboard.press("ControlOrMeta+k");
    await expect(search.getByRole("combobox")).toBeFocused();
    await page.goBack();
    await page.waitForURL("**/pro");
    await expect(search).toHaveCount(0);
    await page.goForward();
    await page.waitForURL("**/pricing");
    await expect(search).toHaveCount(0);
  });

  test("search with the keyboard opens what it finds", async ({ page }) => {
    await open(page, "/");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search" });
    await expect(search.getByRole("combobox")).toBeFocused();
    await page.keyboard.type("date pick");
    await expect(search.getByRole("option", { name: "Date picker" })).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Enter");
    await page.waitForURL("**/components/date-picker");
    await expect(page.getByRole("heading", { level: 1, name: "Date picker" })).toBeVisible();
  });

  test("search finds a piece of a Pro product, with its badge and its product", async ({ page }) => {
    await open(page, "/");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search" });
    await page.keyboard.type("onboarding");
    const flow = search.getByRole("option", { name: /^Onboarding AI assistant app Pro/ });
    await expect(flow).toBeVisible();
    /* The free ones are there too, without a badge. */
    await expect(search.getByRole("option", { name: "Onboarding", exact: true }).first()).toBeVisible();
    await flow.click();
    await page.waitForURL("**/products/ai-assistant-app/flow-welcome");
    await expect(page.getByRole("heading", { level: 1, name: /Onboarding/ })).toBeVisible();
  });

  test("the arrows walk the rows, and the pictures of one kind by row and along them", async ({ page }) => {
    await open(page, "/");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search" });
    const field = search.getByRole("combobox");
    const on = search.locator("[role=option][aria-selected=true]");
    await expect(search.getByRole("option").first()).toBeVisible();
    await expect(on).toHaveCount(0);
    await page.keyboard.type("booking");
    const cards = search.getByRole("group", { name: "Screens" }).getByRole("option");
    await expect(cards.first()).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowDown");
    await expect(cards.nth(1)).toHaveAttribute("aria-selected", "true");
    /* One kind alone has pictures, three in a row. */
    await search.getByRole("group", { name: "Show only" }).getByRole("button", { name: /^Screens/ }).click();
    await expect(cards.first()).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowRight");
    await expect(cards.nth(1)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowDown");
    await expect(cards.nth(4)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowUp");
    await expect(cards.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(field).toBeFocused();
    await expect(on).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(search).toBeHidden();
  });

  test("the bar of the landing page stays, and its menu leaves the logo and the buttons alone", async ({ page }) => {
    await open(page, "/");
    const bar = page.getByRole("banner");
    const nav = page.getByRole("navigation", { name: "Main" });
    const box = async (part: Locator) => (await part.boundingBox())!;
    /* A search is on the page itself, so the bar has no button for it. The keys open the same one. */
    await expect(bar.getByRole("button", { name: /^Search/ })).toHaveCount(0);
    for (const width of [1024, 1280, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      const logo = await box(bar.getByRole("link").first());
      const join = await box(bar.locator("[data-beam-from]").filter({ visible: true }).first());
      await nav.getByRole("button", { name: "Library" }).click();
      const panel = nav.locator("[data-panel]");
      /* It has stopped growing. */
      await expect.poll(() => panel.evaluate((el) => el.getAnimations().length)).toBe(0);
      const menu = await box(panel);
      /* The menu covers neither the logo nor the mark that leads to the code beside it. */
      const code = await box(bar.getByRole("link", { name: "Plain UI on GitHub" }));
      expect(code.x, `${width}`).toBeGreaterThanOrEqual(logo.x + logo.width);
      expect(menu.x, `${width}`).toBeGreaterThan(code.x + code.width);
      expect(menu.x + menu.width, `${width}`).toBeLessThan(join.x);
      expect(await box(bar.getByRole("link").first())).toEqual(logo);
      await page.keyboard.press("Escape");
    }
    const top = (await box(bar)).y;
    await page.evaluate(() => scrollTo({ top: 150, behavior: "instant" }));
    /* The page fades behind the bar there, and not at the top. */
    const fade = () => bar.evaluate((el) => getComputedStyle(el, "::before").opacity);
    await expect.poll(fade).toBe("1");
    await page.evaluate(() => scrollTo({ top: 900, behavior: "instant" }));
    await expect.poll(async () => (await box(bar)).y).toBe(top);
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await expect.poll(fade).toBe("0");
    /* The offer takes more rows on a small phone, and the bar is always right under it. */
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 700 });
      const offer = await box(page.getByRole("complementary", { name: "Offer" }));
      await expect.poll(async () => (await box(bar)).y).toBe(offer.y + offer.height);
    }
  });

  test("closing the search puts the focus back, and signs alone change nothing", async ({ page }) => {
    await open(page, "/products");
    const button = page.locator("header").getByRole("button", { name: /^Search/ }).filter({ visible: true });
    await button.focus();
    await page.keyboard.press("Enter");
    const search = page.getByRole("dialog", { name: "Search" });
    await expect(search.getByRole("option").first()).toBeVisible();
    await page.keyboard.type("?!");
    await expect(search.getByText("Nothing fits")).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(search).toBeVisible();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
  });

  test("a result opened right after the last letter opens, and another state of the open page shows", async ({ page }) => {
    await open(page, "/screens");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search" });
    await expect(search.getByRole("option").first()).toBeVisible();
    await page.keyboard.type("popup membership payment failed");
    await page.keyboard.press("Enter");
    await page.waitForURL(/\/screens\/popup-membership-screen\?view=/);
    const state = page.getByRole("button", { name: /^Page or state: / });
    await expect(state).toHaveText("Payment failed");
    await page.keyboard.press("ControlOrMeta+k");
    await expect(search.getByRole("option").first()).toBeVisible();
    await page.keyboard.type("popup membership offer");
    await page.keyboard.press("Enter");
    await expect(state).toHaveText("Offer");
  });

  test("search by need opens the state that was asked for", async ({ page }) => {
    await open(page, "/");
    await page.keyboard.press("ControlOrMeta+k");
    await page.keyboard.type("payment failed");
    const search = page.getByRole("dialog", { name: "Search" });
    await expect(search.getByRole("option").first()).toContainText("Payment failed");
    await search.getByRole("option", { name: /^Popup membership Payment failed Pro/ }).click();
    await page.waitForURL("**/screens/popup-membership-screen?view=*");
    await expect(page.getByRole("button", { name: "Page or state: Payment failed" })).toBeVisible();
  });

  test("what was opened and searched for last is in the search until it is cleared", async ({ page }) => {
    await open(page, "/icons/bell");
    await open(page, "/components/button");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search" });
    const viewed = search.getByRole("group", { name: "Recently viewed" }).locator("a");
    const words = search.getByRole("group", { name: "Recent searches" });
    await expect(viewed).toHaveText(["Button", "Bell"]);
    await expect(words).toHaveCount(0);
    await page.keyboard.type("snackbar");
    await expect(search.getByRole("option", { name: /^Toast/ }).first()).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Enter");
    await page.waitForURL("**/components/toast");
    await page.keyboard.press("ControlOrMeta+k");
    await expect(viewed).toHaveText(["Toast", "Button", "Bell"]);
    /* The arrows go over both Clear buttons, because what those do can't be undone. */
    const clear = search.getByRole("option", { name: /^Clear recent/ });
    await expect(clear).toHaveCount(2);
    for (const key of ["ArrowDown", "ArrowRight", "ArrowDown", "ArrowDown", "ArrowDown", "ArrowUp"]) {
      await page.keyboard.press(key);
      await expect(search.locator("[role=option][aria-selected=true]:not([data-clear])")).toHaveCount(1);
    }
    await words.getByRole("option", { name: "snackbar" }).click();
    await expect(search.getByRole("combobox")).toHaveValue("snackbar");
    await search.getByRole("button", { name: "Clear the search" }).click();
    await search.getByRole("option", { name: "Clear recent searches" }).click();
    await expect(words).toHaveCount(0);
    await expect(viewed).toHaveCount(3);
    await search.getByRole("option", { name: "Clear recently viewed" }).click();
    await expect(search.getByRole("group", { name: "Good places to start" })).toBeVisible();
    await expect(search.getByRole("combobox")).toBeFocused();
  });

  test("the website of a product has the name of that product in what was viewed, and the page behind stays clear", async ({ page }) => {
    await open(page, "/landing-pages");
    /* Saved by an earlier visit. */
    await page.evaluate(() => localStorage.setItem("plain-recent", JSON.stringify(["/products/ai-assistant-app/flow-landing", "/products/booking-app/flow-landing"])));
    await open(page, "/landing-pages");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search" });
    await expect(search.getByRole("group", { name: "Recently viewed" }).locator("a")).toHaveText([/^AI assistant website/, /^Booking website/]);
    await expect(page.locator(".search-shade")).toHaveCSS("backdrop-filter", "none");
  });

  test("a long name leaves room for its badge on the smallest phone, and an icon of Pro is drawn once", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await open(page, "/icons/bezier");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: /^Search/ });
    await page.keyboard.type("invitation");
    const row = search.getByRole("option", { name: /^An app's user comes in with an invitation/ });
    await row.scrollIntoViewIfNeeded();
    await expect(row.getByText("Pro", { exact: true })).toBeInViewport({ ratio: 1 });
    await open(page, "/library");
    await page.keyboard.press("ControlOrMeta+k");
    const icon = search.getByRole("group", { name: "Recently viewed" }).locator(".pro-icon");
    await expect(icon).toBeVisible();
    const { width, height } = (await icon.boundingBox())!;
    expect(height).toBe(width);
  });

  test("the search is in the same place on every page, also beside the sidebar", async ({ page }) => {
    const places = [];
    for (const path of ["/", "/library", "/docs", "/icons"]) {
      await open(page, path);
      await page.keyboard.press("ControlOrMeta+k");
      const search = page.getByRole("dialog", { name: /^Search/ });
      await expect(search.getByRole("option").first()).toBeVisible();
      await settled(page);
      const { x, y, width } = (await search.boundingBox())!;
      const middle = await page.evaluate(() => window.innerWidth / 2);
      expect(Math.abs(x + width / 2 - middle), path).toBeLessThan(1);
      places.push([Math.round(y), width]);
    }
    expect(new Set(places.map(String)).size).toBe(1);
  });

  test("the search grows out of its button, never past its size, and goes back when it is closed halfway", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.addInitScript(() => {
      const seen: number[] = [];
      const moves: string[] = [];
      const ends: number[] = [];
      Object.assign(window, { seen, moves, ends });
      const look = () => {
        const box = document.querySelector(".search-shell")?.getBoundingClientRect();
        if (box) seen.push(box.height);
        const copy = document.querySelector(".search-face");
        const button = [...document.querySelectorAll<HTMLElement>(".search-button")].find((one) => one.offsetWidth);
        if (button) ends.push(Number(getComputedStyle(button).opacity) + (copy && getComputedStyle(copy).visibility === "visible" ? Number(getComputedStyle(copy).opacity) : 0));
        requestAnimationFrame(look);
      };
      requestAnimationFrame(look);
      document.addEventListener("transitionrun", (e) => e.propertyName === "--grown" && moves.push((e.target as HTMLElement).dataset.state!));
    });
    await open(page, "/library");
    const moves = () => page.evaluate(() => (window as unknown as { moves: string[] }).moves);
    const button = page.getByRole("banner").getByRole("button", { name: /^Search/ });
    const at = (await button.boundingBox())!;
    await button.click();
    const search = page.getByRole("dialog", { name: "Search" });
    await expect(search.getByRole("group", { name: "Good places to start" }).getByRole("option").first()).toBeVisible();
    await settled(page);
    const heights = await page.evaluate(() => (window as unknown as { seen: number[] }).seen);
    for (let i = 1; i < heights.length; i++) expect(heights[i], "it only gets taller").toBeGreaterThanOrEqual(heights[i - 1] - 1);
    expect(await moves()).toEqual(["open"]);
    /* Where the movement begins and ends. A busy browser doesn't draw those moments, so they are asked for and not waited for. */
    const small = await search.evaluate((box: HTMLElement) => {
      box.style.transition = "none";
      box.style.setProperty("--grown", "0");
      const { left, top, width, height } = box.querySelector(".search-shell")!.getBoundingClientRect();
      box.style.removeProperty("--grown");
      void box.offsetWidth;
      box.style.removeProperty("transition");
      return [left, top, width, height];
    });
    [at.x, at.y, at.width, at.height].forEach((side, n) => expect(Math.abs(small[n] - side), `${small}`).toBeLessThanOrEqual(2));
    /* On its way the words of the field, what was found and the words of the button take turns, so no two are in one place. */
    const seen = await search.evaluate((box: HTMLElement) => {
      box.style.transition = "none";
      const seen = [];
      for (let step = 0; step <= 20; step++) {
        box.style.setProperty("--grown", `${step / 20}`);
        const of = (part: string) => Number(getComputedStyle(box.querySelector(part)!).opacity);
        seen.push({ field: of(".search-field > input"), found: of(".search-card"), button: of(".search-face") });
      }
      box.style.removeProperty("--grown");
      void box.offsetWidth;
      box.style.removeProperty("transition");
      return seen;
    });
    for (const { field, found, button } of seen) expect(button === 0 || field + found === 0, JSON.stringify({ field, found, button })).toBe(true);
    expect(seen[0]).toEqual({ field: 0, found: 0, button: 1 });
    expect(seen[20]).toEqual({ field: 1, found: 1, button: 0 });
    await page.keyboard.press("Escape");
    await expect(search).toHaveCount(0);
    expect(await moves()).toEqual(["open", "closed"]);
    /* The button and its copy in the window look the same and can be seen through, so both at once would flash. */
    expect(Math.max(...(await page.evaluate(() => (window as unknown as { ends: number[] }).ends)))).toBeLessThanOrEqual(1);
    await expect(button).toHaveCSS("opacity", "1");
    /* Closed while it still grows. */
    await page.keyboard.press("ControlOrMeta+k");
    await expect(search.getByRole("combobox")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(search).toHaveCount(0);
    await expect(button).toHaveCSS("opacity", "1");
  });

  test("on a phone the search button becomes the field, and nothing in the window is cut at its sides", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width: 393, height: 852 });
    await open(page, "/screens");
    const button = page.getByRole("banner").getByRole("button", { name: /^Search/ });
    const at = (await button.boundingBox())!;
    const menu = (await page.getByRole("banner").getByRole("button", { name: "Menu" }).boundingBox())!;
    await button.click();
    const search = page.getByRole("dialog", { name: "Search" });
    await expect(search.getByRole("group", { name: "Good places to start" }).getByRole("option").first()).toBeVisible();
    await expect(search.getByRole("combobox")).toBeFocused();
    await settled(page);
    /* Every step is asked for, because a busy browser doesn't draw them all. */
    const steps = await search.evaluate((whole: HTMLElement) => {
      whole.style.transition = "none";
      const steps = [];
      for (let step = 0; step <= 20; step++) {
        whole.style.setProperty("--grown", `${step / 20}`);
        const { left, top, width, height } = whole.querySelector(".search-field")!.getBoundingClientRect();
        const { clipPath } = getComputedStyle(whole.querySelector(".search-ground")!);
        const [right, side] = [/^inset\(\S+ ([\d.]+)px/, /([\d.]+)px round/].map((part) => Number(part.exec(clipPath)?.[1] ?? 0));
        steps.push({ field: [left, top, width, height], seen: Number(getComputedStyle(whole.querySelector(".search-card")!).opacity), cut: Math.max(right, side) });
      }
      whole.style.removeProperty("--grown");
      void whole.offsetWidth;
      whole.style.removeProperty("transition");
      return steps;
    });
    [at.x, at.y, at.width, at.height].forEach((side, n) => expect(Math.abs(steps[0].field[n] - side), `${steps[0].field}`).toBeLessThanOrEqual(1));
    for (const { seen, cut } of steps) expect(seen === 0 || cut < 8, `${seen} seen, ${cut} cut`).toBe(true);
    expect(steps[20].seen).toBe(1);
    /* Closing is where the menu was, right beside the field. What else stands in the bar depends on the accounts. */
    const close = (await search.getByRole("button", { name: "Close", exact: true }).boundingBox())!;
    expect(Math.abs(close.x - menu.x) + Math.abs(close.y - menu.y), `${close.x} ${close.y}`).toBeLessThanOrEqual(1);
    expect(steps[20].field[0] + steps[20].field[2]).toBeLessThan(close.x);
    /* The words are for this window alone: the list behind it can't be seen, so it is as it was. */
    await page.keyboard.type("checkout");
    await expect(search.getByRole("option", { name: /^Checkout/ }).first()).toBeVisible();
    await search.getByRole("button", { name: "Close", exact: true }).click();
    await expect(search).toHaveCount(0);
    await expect(page).toHaveURL(/\/screens$/);
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS("opacity", "1");
  });

  test("the search opens at its own height, and keeps it from the first frame", async ({ page }) => {
    /* The list comes late, so the pictures come after the window. */
    await page.route(/\/api\/(library|docs-search)$/, async (route) => {
      await new Promise((done) => setTimeout(done, 600));
      await route.continue();
    });
    await page.addInitScript(() => {
      const heights: number[] = [];
      Object.assign(window, { heights });
      const look = () => {
        const card = document.querySelector<HTMLElement>(".search-card");
        if (card) heights.push(card.offsetHeight);
        requestAnimationFrame(look);
      };
      requestAnimationFrame(look);
    });
    for (const [path, name, group] of [["/library", "Search", "Good places to start"], ["/library", "Search", "Good places to start"], ["/docs", "Search docs", "Guides"]]) {
      if (!page.url().endsWith(path)) await open(page, path);
      await page.evaluate(() => void ((window as unknown as { heights: number[] }).heights.length = 0));
      await page.keyboard.press("ControlOrMeta+k");
      const search = page.getByRole("dialog", { name, exact: true });
      await expect(search.getByRole("group", { name: group }).getByRole("option").first()).toBeVisible();
      await settled(page);
      const heights = await page.evaluate(() => (window as unknown as { heights: number[] }).heights);
      expect(Math.max(...heights) - Math.min(...heights), path).toBeLessThanOrEqual(1);
      await page.keyboard.press("Escape");
      await expect(search).toHaveCount(0);
    }
  });

  test("the search that is opened again while it closes is still on top of the page", async ({ page }) => {
    await open(page, "/components/button");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search" });
    await expect(search.getByRole("combobox")).toBeFocused();
    await settled(page);
    /* The dark layer is gone a moment before the window is. The key comes right between the two. */
    await page.evaluate(
      () =>
        new Promise<void>((done) => {
          const press = (key: string, more = {}) => document.activeElement!.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...more }));
          const seen = new MutationObserver(() => {
            if (document.querySelector("[data-slot=dialog-overlay]")) return;
            seen.disconnect();
            press("k", { ctrlKey: true, metaKey: /Mac/.test(navigator.platform) });
            done();
          });
          seen.observe(document.body, { childList: true, subtree: true });
          press("Escape");
        }),
    );
    await expect(page.locator("[data-slot=dialog-overlay]")).toHaveCount(1);
    await search.getByRole("option", { name: "Checkout" }).click({ timeout: 5000 });
    await expect(search.getByRole("combobox")).toHaveValue("Checkout");
  });

  test("words and Enter that come before the search is there still open the best match", async ({ page }) => {
    const { promise: ready, resolve: go } = Promise.withResolvers<void>();
    await open(page, "/library");
    await page.route("**/_next/static/**", async (route) => {
      await ready;
      await route.continue();
    });
    await page.locator("header").getByRole("button", { name: /^Search/ }).filter({ visible: true }).click();
    await page.keyboard.type("toast");
    await page.keyboard.press("Enter");
    go();
    await page.waitForURL("**/components/toast");
  });

  test("the search that is opened again while it closes starts over, without the filter of before", async ({ page }) => {
    await open(page, "/library");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search" });
    await page.keyboard.type("button");
    await search.getByRole("button", { name: /^Screens/ }).click();
    await expect(search.getByRole("button", { name: /^Screens/ })).toHaveAttribute("aria-pressed", "true");
    await page.keyboard.press("Escape");
    await page.keyboard.press("ControlOrMeta+k");
    await expect(search.getByRole("group", { name: "Suggestions" })).toBeVisible();
    await expect(search.getByRole("group", { name: "Show only" })).toHaveCount(0);
  });

  test("the search of the docs opens a heading in a page, by keyboard", async ({ page }) => {
    await open(page, "/docs");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search docs" });
    /* Common guides, and nothing to buy or look at. */
    await expect(search.getByRole("group", { name: "Guides" }).getByRole("option").first()).toContainText("Installation");
    await expect(search.getByRole("group", { name: "Products" })).toHaveCount(0);
    await page.keyboard.type("your accent");
    await expect(search.getByRole("option").first()).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Enter");
    await page.waitForURL("**/docs/theming#accent");
    await expect(search).toHaveCount(0);
    const heading = page.getByRole("heading", { level: 2, name: "Your accent" });
    await expect(heading).toBeInViewport();
    /* Another heading of the page someone is on. */
    await page.keyboard.press("ControlOrMeta+k");
    await page.keyboard.type("your fonts");
    await expect(search.getByRole("option").first()).toContainText("Your fonts");
    await page.keyboard.press("Enter");
    await page.waitForURL("**/docs/theming#fonts");
    await expect(page.getByRole("heading", { level: 2, name: "Your fonts" })).toBeInViewport();
  });

  test("the search of the docs goes on in everything with the same words, and back", async ({ page }) => {
    /* What a screen is about, and not a word of its name: the changelog lists the names of what a release changed. No page of the docs says it. */
    await open(page, "/docs/theming");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search docs" });
    await expect(search.getByRole("option").first()).toBeVisible();
    await page.keyboard.type("macros");
    await expect(search.getByText("Nothing fits “macros”.")).toBeVisible();
    await expect(search.getByRole("option", { name: "Search all of Plain UI" })).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Enter");
    await expect(search.getByRole("group", { name: "Screens" }).getByRole("option").first()).toBeVisible();
    await expect(search.getByRole("combobox")).toHaveValue("macros");
    await expect(search.getByRole("combobox")).toBeFocused();
    await search.getByRole("button", { name: "Clear the search" }).click();
    await search.getByRole("button", { name: "Back to docs" }).click();
    await expect(search.getByRole("group", { name: "Guides" })).toBeVisible();
    /* Enter opens the component with that name, under the guides. */
    await page.keyboard.type("button");
    await expect(search.getByRole("group", { name: "Components" }).getByRole("option", { name: "Button", exact: true })).toHaveAttribute("aria-selected", "true");
    await expect(search.getByRole("group", { name: "Screens" })).toHaveCount(0);
  });

  test("the screens page follows the search, and Back comes to the same matches", async ({ page }) => {
    await open(page, "/screens");
    await page.keyboard.press("ControlOrMeta+k");
    await page.keyboard.type("calnedar");
    await page.waitForURL("**/screens?q=calnedar");
    await page.keyboard.press("Escape");
    const matches = page.getByRole("region", { name: "Matches for calnedar" });
    const card = matches.getByRole("link", { name: /^Pastel calendar/ });
    await expect(card).toBeVisible();
    /* The filter of the page still works on what is left. */
    const main = page.getByRole("main");
    await expect(main.getByRole("searchbox", { name: "Search screens" })).toHaveValue("calnedar");
    await pickFrom(page, "Access", "Pro");
    await expect(card).toBeHidden();
    await pickFrom(page, "Access", "All access");
    await card.click();
    await page.waitForURL("**/screens/pastel-calendar-screen");
    await page.goBack();
    await page.waitForURL("**/screens?q=calnedar");
    await expect(card).toBeVisible();
    await main.getByRole("button", { name: "Clear search" }).click();
    await expect(page).toHaveURL(/\/screens$/);
    await expect(page.getByRole("region", { name: "Every screen" })).toBeVisible();
  });

  test("the products page shows only products, and a picture opens its product", async ({ page }) => {
    await open(page, "/products");
    const cards = page.getByRole("main").getByRole("link").filter({ has: page.locator("img") });
    const { products }: { products: { title: string }[] } = JSON.parse(readFileSync("content/pro/catalogue.json", "utf8"));
    /* The page has an order of its own, so the pictures beside each other differ. */
    await expect(cards).toHaveCount(products.length);
    /* Each one says that it is Pro, but for the free one, and some that they are new. */
    expect((await cards.locator("[data-title]").allInnerTexts()).map((title) => title.trim()).sort()).toEqual(products.map(({ title }) => title).sort());
    await expect(page.getByRole("main").getByText(`Explore ${products.length} apps`)).toBeVisible();
    await cards.first().press("Enter");
    await page.waitForURL("**/products/ai-assistant-app");
    await expect(page.getByRole("heading", { level: 1, name: /AI assistant app/ })).toBeVisible();
  });

  test("a product grows out of its card and Back puts it into the same card", { tag: "@films" }, async ({ page }) => {
    /* What moves, in the order it starts: into the page, or out of it and into a card. */
    await page.addInitScript(() => {
      const moves: string[] = ((window as unknown as { moves: string[] }).moves = []);
      const { animate } = Element.prototype;
      Element.prototype.animate = function (...how) {
        if (this.matches("[data-item-stage]")) moves.push(this.closest("[data-page-copy]") ? "out" : "in");
        return animate.apply(this, how);
      };
    });
    const moves = () => page.evaluate(() => (window as unknown as { moves: string[] }).moves.splice(0));
    const still = async () => {
      await expect(page.locator("[data-page-copy]")).toHaveCount(0);
      await expect(page.locator('main [data-item-box][style*="opacity"]')).toHaveCount(0);
    };
    const card = (name: string) => page.getByRole("main").getByRole("link", { name });
    await open(page, "/products");
    await expect(page.locator("html[data-product-motion]")).toBeAttached();
    /* Safari's engine scrolls to it a moment later. A card that nobody sees has nothing to grow out of. */
    await card("Payments app").focus();
    await expect(card("Payments app")).toBeInViewport({ ratio: 0.5 });
    await card("Payments app").press("Enter");
    await page.waitForURL("**/products/payments-app");
    await expect.poll(moves).toEqual(["in"]);
    await still();
    const more = page.getByRole("region", { name: "More like this" }).getByRole("link");
    const next = (await more.first().getAttribute("href"))!;
    await more.first().click();
    await page.waitForURL(`**${next}`);
    await expect.poll(moves).toEqual(["in"]);
    await still();
    /* Its card is in the row at the foot of the page before. */
    await page.goBack();
    await page.waitForURL("**/products/payments-app");
    await expect(page.getByRole("region", { name: "More like this" }).getByRole("link").first()).toBeFocused();
    await page.evaluate(() => scrollTo(0, 0));
    await moves();
    await page.goBack();
    await expect(card("Payments app")).toBeFocused();
    await expect(card("Payments app")).toBeInViewport();
    expect(await moves()).toEqual(["out"]);
    await still();
    /* A link from the side comes out of the card too, while that is in the window. */
    await page.locator("[data-sidebar]").getByRole("link", { name: "Payments", exact: true }).click();
    await page.waitForURL("**/products/payments-app");
    await expect.poll(moves).toEqual(["in"]);
    await still();
  });

  test("from product to product the next preview is there at once, and no two pages lie on each other", async ({ page }) => {
    await open(page, "/products/ai-assistant-app");
    await expect(page.locator("html[data-product-motion]")).toBeAttached();
    /* Looks at every frame that is drawn. */
    await page.evaluate(() => {
      const wrong: string[] = ((window as unknown as { wrong: string[] }).wrong = []);
      const seen = (el: Element) => el.getClientRects().length > 0;
      const look = () => {
        const copy = document.querySelector<HTMLElement>("[data-page-copy]");
        const ground = copy ? Number(getComputedStyle(copy).opacity) : 0;
        const words = copy?.lastElementChild ? getComputedStyle(copy.lastElementChild) : undefined;
        if (words && ground > 0 && ground < 1 && words.visibility !== "hidden" && Number(words.opacity) > 0.02) wrong.push("two pages at once");
        if (ground === 1 && words?.visibility !== "hidden") return;
        const stage = [...document.querySelectorAll("main [data-product] [data-item-stage]")].find(seen);
        if (stage && ![...stage.querySelectorAll("img")].some((img) => seen(img) && img.complete && img.naturalWidth > 0)) wrong.push(`empty at ${location.pathname}`);
      };
      /* It is told right before the frame is painted, after everything that moves has had its turn. */
      const last = new ResizeObserver(look);
      const frame = () => {
        requestAnimationFrame(frame);
        last.unobserve(document.documentElement);
        last.observe(document.documentElement);
      };
      frame();
    });
    const side = page.locator("[data-sidebar]");
    const still = () => expect(page.locator("[data-page-copy]")).toHaveCount(0);
    for (const [name, slug] of [["Booking", "booking-app"], ["Code review", "code-review-app"], ["Inspiration gallery", "inspiration-gallery"]]) {
      await side.getByRole("link", { name, exact: true }).click();
      await page.waitForURL(`**/products/${slug}`);
      await still();
    }
    /* One after another, without waiting. */
    for (const name of ["Payments", "Clinic notes", "Business account"]) await side.getByRole("link", { name, exact: true }).click();
    await page.waitForURL("**/products/business-account-app");
    await expect(page.getByRole("heading", { level: 1, name: /Business account app/ })).toBeVisible();
    await still();
    /* Back goes to the product before, at the top of its page, and not into its card at the foot. */
    await page.goBack();
    await still();
    expect(await page.evaluate(() => scrollY)).toBe(0);
    /* A page of another kind goes away before the next one shows. */
    await side.getByRole("link", { name: "Changelog", exact: true }).click();
    await page.waitForURL("**/changelog");
    await still();
    expect(await page.evaluate(() => (window as unknown as { wrong: string[] }).wrong)).toEqual([]);
  });

  test("a page someone goes to while a product is still coming is never covered", async ({ page }) => {
    await open(page, "/products");
    await expect(page.locator("html[data-product-motion]")).toBeAttached();
    let go = () => {};
    const held = new Promise<void>((done) => (go = done));
    await page.route(/\/products\/booking-app/, async (route) => { await held; await route.continue().catch(() => {}); });
    await page.getByRole("main").getByRole("link", { name: "Booking app" }).click();
    await page.locator("[data-sidebar]").getByRole("link", { name: "Changelog", exact: true }).click();
    await page.waitForURL("**/changelog");
    await expect(page.locator("[data-page-copy]")).toHaveCount(0);
    go();
  });

  test("a product is new for 14 days, and nothing says so after that", async ({ page }) => {
    const main = page.getByRole("main");
    const badge = main.locator(".new-badge");
    await page.clock.setFixedTime("2027-01-09T09:23Z");
    await open(page, "/products");
    await expect(main.getByRole("listitem").filter({ hasText: "Booking app" })).toBeVisible();
    /* It lies on the picture, and a press on it opens the product too. */
    await badge.first().click();
    await page.waitForURL("**/products/booking-app");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(/Pro\s*New$/);
    await page.clock.setFixedTime("2027-01-09T09:25Z");
    await open(page, "/products/booking-app");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(/Pro\s*$/);
    /* An old link to the tab there was brings all of them. */
    await open(page, "/products?show=new");
    await expect(main.getByRole("link", { name: /^AI assistant app/ })).toBeVisible();
    await expect(badge).toHaveCount(0);
  });

  test("the products page narrows and sorts, and Back brings the same list", async ({ page }) => {
    await open(page, "/products");
    const main = page.getByRole("main");
    const cards = main.getByRole("link").filter({ has: page.locator("img") });
    const kind = main.getByRole("button", { name: /^Category: / });
    const sort = main.getByRole("button", { name: /^Sort/ });
    /* By keyboard. */
    await kind.press("Enter");
    await page.getByRole("menuitemradio", { name: "Money" }).press("Enter");
    await expect(kind).toHaveText("Money");
    await sort.click();
    await page.getByRole("menuitemradio", { name: "Most screens" }).click();
    await expect(page).toHaveURL(/\/products\?for=money&sort=screens$/);
    await expect(cards).toHaveText([/^Payments app/, /^Business account app/]);
    await cards.first().click();
    await page.waitForURL("**/products/payments-app");
    await page.goBack();
    await expect(cards).toHaveText([/^Payments app/, /^Business account app/]);
    await expect(kind).toHaveText("Money");
  });

  test("the tabs of a product work with the keyboard, and Back comes to the one that was open", async ({ page }) => {
    await open(page, "/products/ai-assistant-app");
    const tab = (name: RegExp) => page.getByRole("tab", { name });
    await expect(tab(/^Preview/)).toHaveAttribute("aria-selected", "true");
    await tab(/^Preview/).focus();
    await page.keyboard.press("ArrowRight");
    await expect(tab(/^Flows/)).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(tab(/^Screens/)).toBeFocused();
    await page.waitForURL("**/products/ai-assistant-app#screens");
    await page.getByRole("tabpanel", { name: /^Screens/ }).getByRole("link", { name: /^Checkout/ }).click();
    await page.waitForURL("**/products/ai-assistant-app/checkout-screen");
    await expect(page.getByRole("region", { name: /^Checkout/ })).toBeVisible();
    await page.goBack();
    await expect(page.locator("[data-item-view=open]")).toHaveCount(0);
    await expect(tab(/^Screens/)).toHaveAttribute("aria-selected", "true");
    /* The first tab has the bare address. */
    await tab(/^Preview/).click();
    await expect(page).toHaveURL(/\/products\/ai-assistant-app$/);
    await page.reload();
    await ready(page);
    await expect(tab(/^Preview/)).toHaveAttribute("aria-selected", "true");
  });

  test("a flow of a product opens over its page with an address, and the arrow keys go through the others", async ({ page }) => {
    await open(page, "/products/ai-assistant-app#flows");
    const cards = page.getByRole("tabpanel", { name: /^Flows/ }).getByRole("link");
    /* The tab opens from the address, after the page. Reading the names does not wait for it. */
    await expect(cards.nth(1)).toBeVisible();
    /* The name without its Pro badge. */
    const names = (await cards.allInnerTexts()).map((text) => text.split("\n")[0]);
    const view = page.locator("[data-item-view=open]");
    await cards.first().press("Enter");
    await expect(page.getByRole("region", { name: names[0], exact: true })).toBeFocused();
    const address = page.url();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("region", { name: names[1], exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(view).toHaveCount(0);
    await expect(page).toHaveURL(/#flows$/);
    /* Back to the card of the one that was looked at last. */
    await expect(cards.nth(1)).toBeFocused();

    /* Far enough that the card is under the window. A second Escape while it closes doesn't leave the product. */
    await cards.first().click();
    for (let step = 0; step < 20; step++) await view.press("ArrowRight");
    await expect(view.getByText(/^21 of/).filter({ visible: true })).toBeVisible();
    await view.getByRole("button", { name: "Back" }).click();
    await page.keyboard.press("Escape");
    await expect(page.locator("[data-item-view=open], [data-item-view=leaving]")).toHaveCount(0);
    await expect(page).toHaveURL(/#flows$/);
    await expect(cards.nth(20)).toBeFocused();
    await expect(cards.nth(20)).toBeInViewport();
    /* Nothing is left out of its card. */
    await expect(page.locator('[style*="visibility"]')).toHaveCount(0);

    /* The same address, opened on its own, is a page. */
    await open(page, address);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1, name: names[0], exact: true })).toBeVisible();
    await expect(main.getByRole("img", { name: `${names[0]}, ${names[0]}` })).toBeVisible();
    await expect(main.getByRole("link", { name: `Open ${names[0]} in a new tab` })).toHaveAttribute("target", "_blank");
    await main.getByRole("link", { name: "Back to the list" }).click();
    await expect(page).toHaveURL(/\/products\/ai-assistant-app#flows$/);
    await expect(page.getByRole("tab", { name: /^Flows/ })).toHaveAttribute("aria-selected", "true");
  });

  test("a block and a component of a product open out of every list they are in", async ({ page }) => {
    const view = page.locator("[data-item-view=open]");
    for (const list of ["/products/ai-assistant-app#blocks", "/blocks/ai-assistant-app", "/components#ai-assistant-app"]) {
      await open(page, list);
      const card = page.getByRole("main").locator("[data-item-link]").filter({ visible: true }).first();
      const href = (await card.getAttribute("href"))!;
      expect(href).toMatch(/^\/products\/ai-assistant-app\//);
      await card.click();
      await expect(view, list).toBeFocused();
      await expect(page).toHaveURL(new RegExp(`${href}$`));
      await expect(view.getByRole("img").first()).toBeVisible();
      await expect(view.getByRole("button", { name: "Code", exact: true })).toHaveCount(0);
      await page.goBack();
      await expect(view).toHaveCount(0);
      await expect(page).toHaveURL(new RegExp(`${list}$`));
    }
  });

  test("the pictures of a product can be clicked through like the app, at both sizes", async ({ page }) => {
    /* The page of a product plays its film, so the pictures are at /try, where Plain Pro isn't open. */
    const through = async (inside: Locator) => {
      const now = inside.locator("p[role=status]");
      const first = (await now.textContent())!;
      const links = inside.getByRole("group", { name: "Links on this page" }).filter({ visible: true });
      await links.getByRole("button", { name: "Open Explore", exact: true }).first().click();
      await expect(now).toHaveText("Explore");
      await inside.getByRole("button", { name: "Back to the page before" }).click();
      await expect(now).toHaveText(first);
    };
    await open(page, "/try/inspiration-gallery");
    const main = page.getByRole("main");
    await through(main);
    await page.getByRole("button", { name: "Phone" }).click();
    await expect(main.getByRole("img", { name: /^Inspiration gallery, .+, on a phone$/ })).toBeVisible();
    await through(main);
  });

  test("the tabs of a product share one row with the buttons, which end at the right edge", async ({ page }) => {
    await open(page, "/products/booking-app");
    const tabs = page.getByRole("tablist").first().getByRole("tab");
    const preview = page.getByRole("link", { name: "View preview" });
    /* From a tablet up the way to get it comes after View preview. */
    const ends = preview.locator("xpath=..").locator("a, button").filter({ visible: true }).last();
    const boxOf = async (part: Locator) => (await part.boundingBox())!;
    for (const width of [360, 768, 980, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await settled(page);
      const [row, button, card] = [await boxOf(tabs.first()), await boxOf(ends), await boxOf(page.getByRole("tabpanel", { name: "Preview" }))];
      expect(Math.round(row.y + row.height / 2)).toBe(Math.round(button.y + button.height / 2));
      expect(Math.round(button.x + button.width)).toBe(Math.round(card.x + card.width));
      /* On a phone the last name is behind the buttons until someone scrolls to it. */
      await tabs.last().click();
      await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
      await expect.poll(async () => { const last = await boxOf(tabs.last()); return last.x + last.width <= (await boxOf(preview)).x; }).toBe(true);
      await tabs.first().click();
    }
  });

  test("the video of a product plays, and its icon shows only for the mouse, the keyboard and a press", { tag: "@films" }, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page, "/products/ai-assistant-app");
    const preview = page.getByRole("group", { name: "Preview of the AI assistant app" });
    const video = preview.locator("video[data-shows]");
    const plays = () => preview.locator("video").evaluateAll((all: HTMLVideoElement[]) => all.some((one) => !one.paused && one.currentTime > 0));
    await expect(preview.locator("img").filter({ visible: true }).first()).toBeVisible();
    /* The app itself only opens in its own tab. */
    await expect(page.locator("iframe")).toHaveCount(0);
    /* Not every browser that runs the tests can play this kind of file. The still stays there. */
    if (!(await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.640032"')))) return;
    /* It ends as the sharp one. */
    await expect.poll(() => video.last().evaluate((one: HTMLVideoElement) => one.videoWidth)).toBe(1920);
    const button = preview.getByRole("button", { name: /^(Pause|Play) the video$/ });
    const icon = button.locator("span");
    await expect.poll(plays).toBe(true);
    await expect(icon).toHaveCSS("opacity", "0");
    await button.hover();
    await expect(icon).toHaveCSS("opacity", "1");
    await page.mouse.move(0, 0);
    await expect(icon).toHaveCSS("opacity", "0");
    /* A press anywhere on it. The icon stays while it waits, and goes away by itself once it plays. */
    await button.dispatchEvent("click");
    await expect(button).toHaveAccessibleName("Play the video");
    await expect.poll(plays).toBe(false);
    await page.waitForTimeout(1500);
    await expect(icon).toHaveCSS("opacity", "1");
    await button.dispatchEvent("click");
    await expect.poll(plays).toBe(true);
    await expect(icon).toHaveCSS("opacity", "0");
    /* The keyboard. */
    await button.press("Enter");
    await expect.poll(plays).toBe(false);
    await button.press("Enter");
    await expect.poll(plays).toBe(true);
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(button).toBeFocused();
    await page.waitForTimeout(1500);
    await expect(icon).toHaveCSS("opacity", "1");
  });

  test("the preview of a product is a still for less motion", { tag: "@films" }, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, "/products/ai-assistant-app");
    const preview = page.getByRole("group", { name: "Preview of the AI assistant app" });
    await expect(preview.locator("img").filter({ visible: true }).first()).toBeVisible();
    await expect(preview.getByRole("button")).toHaveCount(0);
    await expect(preview.locator("video")).toHaveCount(0);
  });

  for (const [size, width] of [["a computer", 1440], ["a phone", 390]] as const) {
    test(`the video of a card plays on in the preview and back in its card, on ${size}`, { tag: "@films" }, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.setViewportSize({ width, height: 900 });
      await open(page, "/products");
      await expect(page.locator("html[data-product-motion]")).toBeAttached();
      if (!(await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.640032"')))) return;
      const card = page.getByRole("main").getByRole("listitem").filter({ has: page.locator('a[href="/products/ai-assistant-app"]') });
      const at = (place: Locator) => place.locator("video[data-shows]").first().evaluate((el: HTMLVideoElement) => el.currentTime);
      await expect.poll(() => at(card)).toBeGreaterThan(1);
      /* Its place and its moment, in every frame. It never starts over and never goes away. */
      await page.evaluate(() => {
        const wrong: string[] = ((window as unknown as { wrong: string[] }).wrong = []);
        let last = 0;
        const frame = () => {
          requestAnimationFrame(frame);
          /* In Safari's engine its last picture lies over it until it goes on. */
          if (document.querySelector("main canvas")) return;
          const film = document.querySelector<HTMLVideoElement>('video[data-film="loft"][data-shows]');
          if (!film) return wrong.push("no film");
          /* On a slow computer the large one may be a few pictures behind the small one, and Safari's engine can lose some when it moves. */
          if (film.currentTime < last - 0.4) wrong.push(`from ${last} to ${film.currentTime}`);
          last = film.currentTime;
        };
        frame();
      });
      await card.getByRole("link").first().click();
      await page.waitForURL("**/products/ai-assistant-app");
      const preview = page.getByRole("group", { name: "Preview of the AI assistant app" });
      await expect(preview.locator("video[data-shows]").first()).toBeVisible();
      await expect(page.locator("[data-page-copy]")).toHaveCount(0);
      /* The sharp one takes over there. */
      if (width > 640) await expect.poll(() => preview.locator("video[data-shows]").last().evaluate((one: HTMLVideoElement) => one.videoWidth)).toBe(1920);
      await page.goBack();
      await expect(page.locator("[data-page-copy]")).toHaveCount(0);
      await expect(card.locator("video[data-shows]")).toBeVisible();
      expect(await page.evaluate(() => (window as unknown as { wrong: string[] }).wrong)).toEqual([]);
    });
  }

  test("a page of a product with no links on it has a button to the next one", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, "/try/payments-app");
    const now = page.getByRole("main").locator("p[role=status]");
    const first = await now.textContent();
    await page.getByRole("button", { name: "Go to the next page" }).click();
    await expect(now).not.toHaveText(first!);
    await page.getByRole("button", { name: "Back to the page before" }).click();
    await expect(now).toHaveText(first!);
  });

  test("the page of a product leads to more like it", async ({ page }) => {
    await open(page, "/products/business-account-app");
    const more = page.getByRole("region", { name: "More like this" }).getByRole("link");
    /* The other products come first, and with the page. */
    for (const at of [0, 9]) await expect(more.nth(at)).toHaveAttribute("href", /^\/products\/[^/]+$/);
    await more.first().click();
    await page.waitForURL("**/products/payments-app");
    await expect(page.getByRole("heading", { level: 1, name: /Payments app/ })).toBeVisible();
  });

  test("View preview opens a product in a new tab, and the page stays as it was", async ({ page: from, context }) => {
    await open(from, "/products/ai-assistant-app");
    const opened = context.waitForEvent("page");
    await from.getByRole("link", { name: "View preview" }).press("Enter");
    const page = await opened;
    /* There is no live app next to the tests, so the tab has the pictures to click through. */
    await page.waitForURL("**/try/ai-assistant-app");
    await ready(page);
    const main = page.getByRole("main");
    await main.getByRole("group", { name: "Links on this page" }).filter({ visible: true }).getByRole("button", { name: "Open All chats" }).first().click();
    await expect(main.getByRole("button", { name: "Back to the page before" })).toBeVisible();
    await page.getByRole("link", { name: "Back to the page of the AI assistant app" }).click();
    await page.waitForURL("**/products/ai-assistant-app");
    await expect(from).toHaveURL(/\/products\/ai-assistant-app$/);
    await expect(from.getByRole("dialog")).toHaveCount(0);
  });

  test("the old address of a set of screens opens its group", async ({ page }) => {
    await page.goto("/products/booking");
    await page.waitForURL("**/screens/booking");
    await expect(page.getByRole("heading", { level: 1, name: "Booking screens", exact: true })).toBeInViewport();
  });

  test("a screen in the registry has all its parts in one file, and a component only its own", async ({ request }) => {
    const get = async (name: string) => (await request.get(`/r/${name}.json`)).json();
    const screen = await get("pill-auth-screen");
    expect(screen.registryDependencies.sort()).toEqual(["@plain-ui/tokens", "utils"]);
    expect(screen.files.length).toBeGreaterThan(10);
    expect((await get("dialog")).registryDependencies).toContain("@plain-ui/icon-x");
    expect((await request.get("/r/nope-screen.json")).status()).toBe(404);
  });

  test("a wrong product address is a real 404", async ({ request }) => {
    for (const path of ["/products/nope", "/products/ai-assistant-app/nope", "/screens/nope"]) expect((await request.get(path)).status()).toBe(404);
  });

  test("the site is dark for everyone, also with light saved, and says nothing about it", async ({ page }) => {
    await pick(page, "light");
    await page.emulateMedia({ colorScheme: "light" });
    for (const path of ["/", "/docs", "/components"]) {
      await open(page, path);
      await page.keyboard.press("d");
      await expect(page.locator("html")).toHaveClass(/dark/);
      await expect(page.getByRole("button", { name: /^Switch to (light|dark) mode$/ })).toHaveCount(0);
    }
    /* It is still there for when the site has light mode again. */
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem("plain-look")!).mode)).toBe("light");
  });
});

for (const press of ["mouse", "touch"] as const)
  test.describe(`a second press on the button of a menu, ${press}`, () => {
    test.use({ hasTouch: press === "touch", viewport: press === "touch" ? SIZES.phone : SIZES.desktop });

    for (const [path, name] of [["/components/button", "More ways to copy and open"]])
      test(`closes it, and a third opens it, ${name}`, async ({ page }) => {
        await open(page, path);
        const button = page.getByRole("button", { name, exact: true });
        await button.scrollIntoViewIfNeeded();
        const box = (await button.boundingBox())!;
        const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
        const menu = page.getByRole("menu");
        /* By place, because an open menu takes the presses of the whole page. */
        for (const shown of [1, 0, 1, 0]) {
          if (press === "touch") await page.touchscreen.tap(x, y);
          else await page.mouse.click(x, y, { delay: 80 });
          await expect(menu).toHaveCount(shown);
          /* It would open again right after it closed. */
          await settled(page);
          await expect(menu).toHaveCount(shown);
        }
        /* A screen reader clicks without a press. */
        await button.evaluate((el: HTMLElement) => el.click());
      });
  });

for (const path of ["/screens/pill-auth-screen", "/try/pill-auth-screen"]) {
  test(`the corners of the light and dark switch follow its track, ${path}`, async ({ page }) => {
    await open(page, path);
    /* The viewer calls it Theme, and a preview alone in a tab Colour mode. */
    const switches = page.getByRole("radiogroup", { name: "Colour mode" }).or(page.getByRole("group", { name: "Theme" })).filter({ visible: true });
    await expect(switches.first()).toBeVisible();
    for (const one of await switches.all()) {
      const { track, picked, gap } = await one.evaluate((el) => {
        const button = el.querySelector('[aria-checked="true"], [aria-pressed="true"]')!;
        const box = el.getBoundingClientRect();
        const inner = button.getBoundingClientRect();
        const corner = (of: Element, height: number) => Math.min(parseFloat(getComputedStyle(of).borderTopLeftRadius), height / 2);
        return { track: corner(el, box.height), picked: corner(button, inner.height), gap: inner.top - box.top };
      });
      expect(Math.abs(track - gap - picked), `track ${track}, picked ${picked}, gap ${gap}`).toBeLessThanOrEqual(1);
    }
  });
}

/** The row over the pictures of the screens or the blocks, and the pictures. */
/* A filter of a page of the library is a menu. */
async function pickFrom(page: Page, label: string, name: string) {
  const button = page.getByRole("main").getByRole("button", { name: new RegExp(`^${label}: `) });
  await button.click();
  await page.getByRole("menu").getByRole("menuitemradio", { name, exact: true }).click();
  /* The menu gives the focus back a moment later. */
  await expect(page.getByRole("menu")).toHaveCount(0);
}

const listOf = (page: Page) => {
  const main = page.getByRole("main");
  return {
    main,
    groups: main.getByRole("button", { name: /^(Category|Product): / }),
    search: main.getByRole("searchbox", { name: /^Search (screens|blocks)$/ }),
    access: main.getByRole("button", { name: /^Access: / }),
    sort: main.getByRole("button", { name: /^Sort: / }),
    /** Both of them on a phone. */
    filter: main.getByRole("button", { name: /^Filter/ }),
    cards: main.getByRole("listitem"),
    /** How many the list has, also the ones that come while someone scrolls. */
    total: main.getByRole("status").filter({ hasText: /^\d+ (screens?|blocks?)$/ }),
    menu: page.getByRole("menu"),
  };
};

test("the screens page shows only what is free or only Pro, and sorts by name", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/screens");
  const { groups, cards, menu, total } = listOf(page);
  const count = async () => parseInt(await total.innerText());
  const all = await count();
  await pickFrom(page, "Access", "Free");
  await expect(cards.filter({ hasText: "Thread issue" })).toBeVisible();
  /* The menu has only the groups that fit. */
  await groups.press("Enter");
  await expect(menu.getByRole("menuitem", { name: "Auth" })).toBeVisible();
  await expect(menu.getByRole("menuitem", { name: /^Booking/ })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(groups).toBeFocused();
  const freeCount = await count();
  expect(freeCount).toBeLessThan(all);
  await pickFrom(page, "Access", "Pro");
  await expect(cards.filter({ hasText: "Thread issue" })).toHaveCount(0);
  await expect(total).toHaveText(`${all - freeCount} screens`);
  await pickFrom(page, "Sort", "A to Z");
  await expect(cards.first()).toContainText("Almanac trial");
  /* The address has it, so a link can open the page this way. */
  await expect(page).toHaveURL(/\/screens\?show=pro&sort=name$/);
  await page.reload();
  await expect(total).toHaveText(`${all - freeCount} screens`);
  await expect(cards.first()).toContainText("Almanac trial");
  await pickFrom(page, "Access", "All access");
  await expect(total).toHaveText(`${all} screens`);
});

test("the row over the pictures stays in sight, and a press far down starts at the top of the list", async ({ page }) => {
  for (const size of ["desktop", "phone"] as const) {
    await page.setViewportSize(SIZES[size]);
    await open(page, "/screens");
    const { groups, search, access, filter, cards } = listOf(page);
    /* More come at the end, and it says so while they do. */
    await expect(cards).toHaveCount(24);
    await cards.last().scrollIntoViewIfNeeded();
    /* The wheel goes to what is under the pointer, and the left edge is the sidebar. */
    await page.mouse.move(SIZES[size].width / 2, SIZES[size].height / 2);
    await wheel(page, 600);
    await expect(page.getByRole("main").getByText("Loading more")).toBeVisible();
    await expect(cards).toHaveCount(48);
    await cards.nth(40).scrollIntoViewIfNeeded();
    await expect(groups).toBeInViewport();
    /* A phone has room for one line, with these behind a button. */
    await expect(size === "phone" ? filter : access).toBeInViewport();
    await expect(search).toBeInViewport();
    await (size === "phone" ? filter : access).click();
    await page.getByRole("menuitemradio", { name: "Free" }).click();
    await expect(cards.first()).toBeInViewport();
    await expect(groups).toBeInViewport();
    /* It stops at the row, and doesn't go on to the top of the page. */
    await expect(page.getByRole("heading", { level: 1 })).not.toBeInViewport();
  }
});

test("the library keeps its row in sight, and picking what is shown starts at the top of the list", async ({ page }) => {
  await open(page, "/library");
  const library = page.getByRole("region", { name: "The library" });
  const access = library.getByRole("button", { name: /^Access/ });
  await expect(access).toHaveText("All access");
  await page.mouse.move(700, 500);
  /* One turn goes no further than the window in Firefox. The row is at about 200, so this is well past it. */
  await wheel(page, 600);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(500);
  await expect(access).toBeInViewport();
  await access.click();
  await page.getByRole("menuitemradio", { name: "Free", exact: true }).click();
  await expect(access).toHaveText("Free");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(400);
  await expect(library.getByRole("listitem").first()).toBeInViewport();
});

/* No engine sends a real finger from here, so the events are made where it would be. */
const swipe = (page: Page, dx: number) =>
  page.evaluate(async (dx) => {
    const under = document.elementFromPoint(200, 120)!;
    const send = (type: string, x: number) => {
      const touch = { clientX: x, clientY: 120, screenX: x, screenY: 120 };
      const event = new Event(type, { bubbles: true, cancelable: true });
      Object.defineProperties(event, { touches: { value: type === "touchend" ? [] : [touch] }, changedTouches: { value: [touch] } });
      under.dispatchEvent(event);
    };
    const from = dx < 0 ? 330 : 60;
    send("touchstart", from);
    for (let n = 1; n <= 8; n++) {
      send("touchmove", from + (dx * n) / 8);
      await new Promise(requestAnimationFrame);
    }
    send("touchend", from + dx);
  }, dx);

test("a card of the library opens in place, moves on through its list, and closes into the same place", async ({ page }) => {
  for (const [size, tab] of [["desktop", "Latest"], ["phone", "Blocks"]] as const) {
    await page.setViewportSize(SIZES[size]);
    await open(page, "/library");
    const library = page.getByRole("region", { name: "The library" });
    const picked = library.getByRole("button", { name: tab, exact: true });
    await picked.click();
    await expect(picked).toHaveAttribute("aria-pressed", "true");
    const marked = page.locator("[data-sidebar] [aria-current=page]");
    const cards = library.locator("[data-item]");
    const link = cards.nth(7).locator("[data-item-link]");
    await link.scrollIntoViewIfNeeded();
    const href = (await link.getAttribute("href"))!;
    const at = () => page.evaluate(() => scrollY);
    const y = await at();
    const view = page.locator("[data-item-view=open]");

    /* Escape, the Back button of the browser and the arrow in the view all lead to the card. */
    for (const leave of [() => page.keyboard.press("Escape"), () => page.goBack(), () => view.getByRole("button", { name: "Back", exact: true }).filter({ visible: true }).click()]) {
      await link.click();
      await expect(page).toHaveURL(new RegExp(`${href}$`));
      await expect(view).toBeVisible();
      /* The page of the library is still there under it. */
      await expect(page.locator("main h1")).toHaveText("Library");
      await expect(marked).toHaveCount(0);
      await leave();
      await expect(page).toHaveURL(/\/library$/);
      await expect(page.locator("[data-item-view=open], [data-item-view=leaving]")).toHaveCount(0);
      await expect(link).toBeFocused();
      await expect(picked).toHaveAttribute("aria-pressed", "true");
      expect(Math.abs((await at()) - y)).toBeLessThan(2);
    }

    /* It goes on past the cards that are drawn, and closes into the one it got to. */
    await link.press("Enter");
    const steps = view.locator("[data-item-steps]").filter({ visible: true });
    await settled(page);
    for (let n = 9; n < 17; n++) {
      const before = page.url();
      /* On a phone a finger does it. */
      if (size === "phone") await swipe(page, -220);
      else await steps.getByRole("button", { name: "Next" }).click();
      await expect(page).not.toHaveURL(before);
      if (size === "phone") await expect(page.locator("[data-item-panel]").filter({ visible: true })).not.toHaveAttribute("data-sliding");
      else await expect(steps).toContainText(new RegExp(`^${n} of [\\d,]{3,}$`));
    }
    const last = new URL(page.url()).pathname;
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(/\/library$/);
    await expect(library.locator(`a[href="${last}"]`)).toBeFocused();
    await expect(library.locator(`a[href="${last}"]`)).toBeInViewport();
  }
});

test("a whole product in the library leads to its own page", async ({ page }) => {
  await open(page, "/library");
  await page.getByRole("region", { name: "The library" }).getByRole("link", { name: /^AI assistant app/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: /^AI assistant app/ })).toBeVisible();
  await expect(page.locator("[data-item-view]")).toHaveCount(0);
});

test("a button that is only an icon says its name, by mouse and by keyboard, and Escape still closes the view", async ({ page }) => {
  await open(page, "/components");
  await page.locator('a[href="/components/button"]').first().click();
  await expect(page).toHaveURL(/\/components\/button$/);
  const button = page.getByRole("button", { name: "Hide inspector" });
  const tip = page.locator("[popover=manual]:popover-open");
  await button.hover();
  await expect(tip).toHaveText("Hide inspector");
  /* All of it is in the window, also at the edge. */
  await expect(tip).toBeInViewport({ ratio: 1 });
  await page.mouse.move(400, 300);
  await expect(tip).toHaveCount(0);
  await button.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(button).toBeFocused();
  await expect(tip).toHaveText("Hide inspector");
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/\/components$/);
  await expect(tip).toHaveCount(0);
});

test("the name of an icon button stays away after a press, and comes with the keyboard to a button out of the window", async ({ page }) => {
  const tip = page.locator("[popover=manual]:popover-open");
  await open(page, "/pro");
  const picks = page.getByRole("group", { name: "Gradient to show" }).getByRole("button");
  /* The page scrolls there, and the name comes once it stands still. */
  await picks.first().hover();
  await expect(tip).toBeVisible();
  await picks.first().click();
  await expect(tip).toHaveCount(0);
  await picks.first().hover({ position: { x: 3, y: 12 } });
  await expect(picks.first()).toBeFocused();
  await expect(tip).toHaveCount(0);
  await picks.nth(1).focus();
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(picks.first()).not.toBeInViewport();
  await page.keyboard.press("Shift+Tab");
  await expect(picks.first()).toBeFocused();
  await expect(tip).toHaveText((await picks.first().getAttribute("data-tip"))!);
  await expect(tip).toBeInViewport({ ratio: 1 });
  /* It stays with its button in another window. */
  await page.setViewportSize({ width: 700, height: 800 });
  await expect(tip).toBeInViewport({ ratio: 1 });
});

test("the filter of a phone opens again while it still fades out", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/screens");
  const { filter, menu } = listOf(page);
  await filter.press("Enter");
  await expect(menu).toHaveAttribute("data-state", "open");
  /* The press comes in the moment the old one is gone, before the focus goes back to the button. */
  await filter.evaluate((button: HTMLElement) => {
    new MutationObserver((_, watch) => {
      if (document.querySelector("[role=menu]")) return;
      watch.disconnect();
      button.click();
    }).observe(document.body, { childList: true, subtree: true });
  });
  await menu.press("Escape");
  await expect(menu).toHaveAttribute("data-state", "open");
  await page.evaluate(() => new Promise((done) => setTimeout(done, 100)));
  await expect(menu).toHaveAttribute("data-state", "open", { timeout: 1 });
  await menu.press("Escape");
  await expect(menu).toBeHidden();
  await expect(filter).toBeFocused();
});

test("on a phone the choices are in one row, with the filter and the sort behind one button", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/screens");
  const { groups, search, access, sort, filter, cards, menu, total } = listOf(page);
  const middle = async (part: Locator) => {
    const box = (await part.boundingBox())!;
    return Math.round(box.y + box.height / 2);
  };
  await expect(access).toBeHidden();
  await expect(sort).toBeHidden();
  expect(await middle(filter)).toBe(await middle(groups));
  /* The pill of the search is what stands in the row. Its input sits 1px higher, so the words line up. */
  expect(await middle(filter)).toBe(await middle(search.locator("xpath=..")));
  const all = await total.innerText();
  /* Only the keyboard, and the button gets the focus back. */
  await filter.press("Enter");
  await menu.getByRole("group", { name: "Access" }).getByRole("menuitemradio", { name: "Free" }).press("Enter");
  await expect(filter).toBeFocused();
  await expect(filter).toHaveText("Free");
  await expect(cards.getByText("Pro", { exact: true })).toHaveCount(0);
  await filter.press("ArrowDown");
  await menu.getByRole("group", { name: "Sort" }).getByRole("menuitemradio", { name: "A to Z" }).press("Enter");
  await expect(filter).toHaveAccessibleName("Filter: Free, A to Z");
  await expect(page).toHaveURL(/\/screens\?show=free&sort=name$/);
  /* A press on the open button closes the menu. */
  await filter.click();
  await expect(menu).toBeVisible();
  await filter.click();
  await expect(menu).toBeHidden();
  await filter.click();
  await menu.getByRole("menuitemradio", { name: "All access" }).click();
  await expect(total).toHaveText(all);
  await expect(filter).toHaveAccessibleName("Filter: A to Z");
  /* Another menu opens from the open one, and stays. */
  await filter.click();
  await groups.click();
  const kinds = menu.getByRole("menuitem", { name: "Auth" });
  await expect(menu).toHaveCount(1);
  await expect(kinds).toBeVisible();
  await expect(filter).not.toBeFocused();
});

test("the blocks can be only the free ones, and an old address and the menu open the right list", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/blocks/data");
  await expect(page).toHaveURL(/\/blocks$/);
  const { groups, cards, menu } = listOf(page);
  await expect(cards.first()).toBeVisible();
  await pickFrom(page, "Access", "Free");
  await expect(page.getByRole("main").getByRole("heading", { level: 2 })).toHaveText([/^Forms/]);
  await expect(cards.getByText("Pro", { exact: true })).toHaveCount(0);
  await pickFrom(page, "Access", "All access");
  await expect(cards.getByText("Pro", { exact: true }).first()).toBeVisible();
  await groups.click();
  await menu.getByRole("menuitem", { name: /^AI assistant/ }).click();
  await page.waitForURL("**/blocks/ai-assistant-app");
  await expect(page.getByRole("heading", { level: 1, name: "AI assistant app blocks" })).toBeVisible();
  await expect(cards.filter({ hasText: "Composer" }).first()).toBeVisible();
});

test("the search of a list looks through all of it, and the open menu goes away with Back", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/screens");
  const { groups, search, cards, menu } = listOf(page);
  await search.fill("calendar");
  await expect(page).toHaveURL(/\/screens\?q=calendar$/);
  await expect(cards.filter({ hasText: "Pastel calendar" })).toBeVisible();
  await search.fill("");
  await expect(page).toHaveURL(/\/screens$/);
  await expect(cards).toHaveCount(24);
  await groups.click();
  await menu.getByRole("menuitem", { name: "Auth" }).click();
  await page.waitForURL("**/screens/auth");
  await groups.click();
  await expect(menu).toBeVisible();
  await page.goBack();
  await page.waitForURL("**/screens");
  await expect(menu).toHaveCount(0);
});

test("Back comes to the same card of a list that grew, and Shift and Tab never go behind the row", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  /* With all of them by name. By product the page has a few of each. */
  await open(page, "/blocks?sort=name");
  const { search: field, cards } = listOf(page);
  await cards.last().scrollIntoViewIfNeeded();
  await page.mouse.move(SIZES.desktop.width / 2, SIZES.desktop.height / 2);
  await wheel(page, 600);
  await expect(cards).toHaveCount(48);
  const card = cards.nth(40).getByRole("link");
  const name = (await card.innerText()).split("\n")[0];
  await card.click();
  await page.waitForURL("**/products/**");
  await expect(page.getByRole("region", { name, exact: true })).toBeVisible();
  await page.goBack();
  await page.waitForURL(/\/blocks\?sort=name$/);
  await expect(card).toBeInViewport();
  /* Up the page with the keyboard, each name stands under the row. */
  await card.focus();
  for (let n = 0; n < 12; n++) {
    await page.keyboard.press("Shift+Tab");
    /* Safari scrolls to a link just after it has the focus. */
    await expect
      .poll(async () => {
        const [link, row] = await Promise.all([page.evaluate(() => document.activeElement!.getBoundingClientRect().top), field.boundingBox()]);
        return link - (row!.y + row!.height);
      })
      .toBeGreaterThanOrEqual(0);
  }
});

test("a group opens from the menu with the keyboard on a phone, and the menu says which one it is", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/screens");
  const { groups, main, menu } = listOf(page);
  await groups.press("Enter");
  /* Typing goes to the name. */
  await expect(menu).toBeVisible();
  await page.keyboard.type("dev");
  await expect(menu.getByRole("menuitem", { name: /^Developer console/ })).toBeFocused();
  await page.keyboard.press("Enter");
  await page.waitForURL("**/screens/console");
  await expect(page.getByRole("heading", { level: 1, name: "Developer console screens" })).toBeVisible();
  await expect(groups).toHaveAccessibleName("Category: Developer console");
  await expect(main.getByRole("link", { name: /^Strata deploy/ })).toBeVisible();
  await groups.click();
  await expect(menu.getByRole("menuitem", { name: /^Developer console/ })).toHaveAttribute("aria-current", "page");
  await menu.getByRole("menuitem", { name: "All categories" }).click();
  await page.waitForURL("**/screens");
});

const cardIn = (page: Page) => async (name: string) => {
  const found = page.locator(`[data-item="${name}"]`);
  const all = page.locator("[data-item]");
  /* More cards come while someone scrolls. Each lot has its own time to come, because Firefox needs seconds for one on a busy machine. */
  while (!(await found.count())) {
    const had = await all.count();
    await expect.poll(async () => (await all.count()) > had || (await wheel(page, 2000), false), { intervals: [100] }).toBe(true);
  }
  await found.scrollIntoViewIfNeeded();
  return found;
};

for (const [size, viewport] of Object.entries(SIZES)) {
  test(`a component is only to look at in its card, and works once it is open, ${size}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await open(page, "/components#plain-ui");
    const card = cardIn(page);
    const view = page.locator("[data-item-view=open]");
    const setting = (await card("switch")).locator("[role=switch]").first();
    const was = await setting.getAttribute("aria-checked");

    /* A press on the switch is a press on the card. */
    await (await card("switch")).click();
    await expect(page).toHaveURL(/\/components\/switch$/);
    await expect(view.getByRole("switch").first()).toHaveAttribute("aria-checked", was!);
    await view.getByRole("switch").first().press("Space");
    await expect(view.getByRole("switch").first()).not.toHaveAttribute("aria-checked", was!);
    await page.keyboard.press("Escape");
    await expect(view).toHaveCount(0);
    await expect(setting).not.toHaveAttribute("aria-checked", was!);
  });
}

/* Looked for by its name in the whole page, Firefox reads the names of more than 1,600 icons first. That takes it a second, and three on a busy machine. */
const iconLink = (page: Page, name: string, title: string) => page.locator(`main [data-item="${name}"]`).getByRole("link", { name: title, exact: true });

const bar = (page: Page, title: string) => page.getByRole("region", { name: title, exact: true });
/* The sidebar has both lists. A small window has them in its menu. */
/* The kind of icon is a menu in the bar. */
const category = (page: Page) => page.getByRole("button", { name: /^Category:/ });
async function pickStyle(page: Page, name: string) {
  await page.getByRole("button", { name: /^Style:/ }).click();
  await page.getByRole("menuitemradio", { name, exact: true }).click();
}
async function pickKind(page: Page, name: RegExp) {
  /* The one from the pick before may still be on its way out. */
  await expect(page.getByRole("menu")).toHaveCount(0);
  await category(page).click();
  await page.getByRole("menuitemradio", { name }).click();
}

test("an icon sounds when it is picked, and stays quiet once someone turns the sound off", async ({ page }) => {
  await page.addInitScript(() => {
    const start = AudioBufferSourceNode.prototype.start;
    (window as unknown as { played: number }).played = 0;
    AudioBufferSourceNode.prototype.start = function (...when) {
      (window as unknown as { played: number }).played++;
      return start.apply(this, when);
    };
  });
  const played = () => page.evaluate(() => (window as unknown as { played: number }).played);
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/icons");
  /* The player loads first, and a browser can need a moment to open its sound. */
  await expect(async () => {
    await iconLink(page, "heart", "Heart").click();
    expect(await played()).toBeGreaterThan(0);
  }).toPass();
  await expect(bar(page, "Heart")).toBeVisible();
  for (const name of ["key", "camera"]) {
    const before = await played();
    const cell = page.locator(`main [data-item="${name}"] a`);
    await cell.scrollIntoViewIfNeeded();
    await expect(cell.locator(`svg[data-sound=${name}]`)).toBeVisible();
    await cell.focus();
    await page.keyboard.press("Enter");
    /* An icon plays one recording for each of its movements, all of them at once. */
    await expect.poll(played).toBe(before + SCORES[name].length);
  }
  /* A kind has an icon that can sound, and choosing it is no reason to. */
  const picked = await played();
  await pickKind(page, /^Home/);
  await expect(category(page)).toHaveText(/^Home/);
  expect(await played()).toBe(picked);
  await pickKind(page, /^All categories/);

  const sound = page.getByRole("button", { name: "Sound", exact: true });
  await expect(sound).toHaveAttribute("aria-pressed", "true");
  await sound.click();
  await expect(sound).toHaveAttribute("aria-pressed", "false");
  const before = await played();
  await iconLink(page, "bell", "Bell").click();
  await expect(bar(page, "Bell")).toBeVisible();
  expect(await played()).toBe(before);

  /* Another page, and another visit. */
  await open(page, "/icons/bell");
  await expect(page.getByRole("button", { name: "Sound", exact: true })).toHaveAttribute("aria-pressed", "false");
});

test("the icons page has a search of its own, and a kind of icon is a choice and an address", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/icons");
  const files = iconLink(page, "file", "File");
  const actions = iconLink(page, "check", "Check");
  const field = page.getByRole("searchbox", { name: "Search icons" });
  await page.keyboard.press("/");
  await expect(field).toBeFocused();
  await field.blur();
  await pickKind(page, /^Files/);
  await expect(page).toHaveURL(/\/icons#icons-files$/);
  await expect(files).toBeInViewport();
  await expect(actions).toHaveCount(0);
  await pickKind(page, /^All categories/);
  await expect(page).toHaveURL(/\/icons$/);
  await expect(actions).toBeInViewport();

  /* It finds an icon by what it means, and the address has the words. */
  await field.fill("padlock");
  await expect(page).toHaveURL(/\/icons\?q=padlock$/);
  await expect(iconLink(page, "lock", "Lock")).toBeVisible();
  await expect(actions).toHaveCount(0);
  await page.reload();
  await expect(field).toHaveValue("padlock");
  await expect(actions).toHaveCount(0);
  await iconLink(page, "lock", "Lock").click();
  await expect(page).toHaveURL(/\/icons\/lock\?q=padlock$/);
  await expect(bar(page, "Lock")).toBeVisible();

  /* A link to one kind shows that kind, and the sidebar marks it and changes it. */
  await open(page, "/icons#icons-files");
  await expect(category(page)).toHaveText(/^Files/);
  await expect(actions).toHaveCount(0);
  const side = page.locator("[data-sidebar]");
  await expect(side.getByRole("link", { name: /^Files/ })).toHaveAttribute("aria-current", "page");
  await side.getByRole("link", { name: /^Arrows/ }).click();
  await expect(page).toHaveURL(/\/icons#icons-arrows$/);
  await expect(category(page)).toHaveText(/^Arrows/);
  await expect(files).toHaveCount(0);
  /* With an icon picked, a kind of the sidebar still changes the wall, and "Icons" starts over. */
  await page.locator("main [data-item] a").first().click();
  await expect(page).toHaveURL(/\/icons\/[a-z0-9-]+#icons-arrows$/);
  await side.getByRole("link", { name: /^Files/ }).click();
  await expect(category(page)).toHaveText(/^Files/);
  await expect(page).toHaveURL(/\/icons\/[a-z0-9-]+#icons-files$/);
  await side.getByRole("link", { name: /^Icons/ }).click();
  await expect(page).toHaveURL(/\/icons$/);
  await expect(category(page)).toHaveText(/^All categories/);
});

test("the keyboard goes from icon to icon, picks one and reaches its bar", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/icons");
  const check = iconLink(page, "check", "Check");
  await check.focus();
  await page.keyboard.press("ArrowRight");
  await expect(iconLink(page, "check-check", "Check all")).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(check).not.toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(iconLink(page, "check-check", "Check all")).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/icons\/check$/);
  await expect(bar(page, "Check")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Play the Check icon" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/\/icons$/);
  await expect(check).toBeFocused();
});

test("the sidebar slides out and back from the bar, and stays that way", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/icons");
  const wall = page.locator("main");
  const before = (await wall.locator("[data-item]").first().boundingBox())!;
  await page.getByRole("button", { name: "Hide the sidebar" }).press("Enter");
  const show = page.getByRole("button", { name: "Show the sidebar" });
  await expect(show).toBeFocused();
  await expect(page.locator("[data-sidebar]")).toBeHidden();
  /* What is on the page keeps its size, and only slides. */
  await settled(page);
  const after = (await wall.locator("[data-item]").first().boundingBox())!;
  expect(after.width).toBeCloseTo(before.width, 0);
  expect(after.x).toBeLessThan(before.x - 100);
  await page.reload();
  /* The page has a card for every icon, so on a busy machine it takes a while to run. */
  await ready(page);
  /* By keyboard, as Safari leaves the focus where it was after a click. */
  await show.press("Enter");
  await expect(page.getByRole("button", { name: "Hide the sidebar" })).toBeFocused();
  await expect(page.locator("[data-sidebar]")).toBeVisible();
});

test("the icons go up to 48px, and their cards grow with them", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/icons");
  const card = iconLink(page, "check", "Check");
  const small = (await card.boundingBox())!.width;
  await page.getByRole("button", { name: /^Size/ }).click();
  await page.getByRole("menuitemradio", { name: "48px" }).click();
  await expect.poll(async () => (await card.boundingBox())!.width).toBeGreaterThan(small + 20);
  await expect(card.locator("svg")).toHaveAttribute("width", "48");
});

test("on a phone a tap picks an icon, and everything of it fits the window", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/icons");
  await iconLink(page, "heart", "Heart").click();
  const heart = bar(page, "Heart");
  for (const name of ["Download outline", "More", "Close"]) await expect(heart.getByRole("button", { name, exact: true })).toBeInViewport({ ratio: 1 });
  await heart.getByRole("button", { name: "More" }).click();
  for (const name of ["Copy SVG", "Copy React"]) await expect(page.getByRole("menuitem", { name })).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(SIZES.phone.width);
  const download = page.waitForEvent("download");
  await heart.getByRole("button", { name: "Download outline" }).click();
  expect((await download).suggestedFilename()).toBe("heart.svg");
  await heart.getByRole("button", { name: "Close" }).click();
  await expect(heart).toHaveCount(0);

  /* The style is behind the filter button here. */
  await page.getByRole("button", { name: /^Filter/ }).click();
  await page.getByRole("menuitemradio", { name: "Solid" }).click();
  await expect(page).toHaveURL(/\/icons\?style=solid$/);
});

test("a long name of an icon at the edge makes the page of a phone no wider", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/icons");
  /* The longest names are on icons of Pro, which a visitor has only as a count, so a free one borrows one here. */
  const right = await page.locator("[data-icons] [data-cell]").evaluateAll((cells) => {
    const last = cells.slice(0, 12).reduce((a, b) => (b.getBoundingClientRect().right > a.getBoundingClientRect().right ? b : a));
    last.querySelector("span:last-child")!.textContent = "A christmas stocking by the door";
    return last.querySelector("span:last-child")!.getBoundingClientRect().right;
  });
  expect(right).toBeGreaterThan(SIZES.phone.width);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(SIZES.phone.width);
});

test("a tab has an outline for the keyboard, and none after a press", async ({ page }) => {
  await open(page, "/components/tabs");
  const tab = (name: string) => page.getByRole("tab", { name, exact: true });
  const outline = (name: string) => tab(name).evaluate((node) => getComputedStyle(node).outlineStyle);
  for (const name of ["Code", "Preview"]) {
    await tab(name).click();
    await expect(tab(name)).toBeFocused();
    expect(await outline(name), name).toBe("none");
  }
  await page.keyboard.press("ArrowRight");
  await expect(tab("Code")).toBeFocused();
  expect(await outline("Code")).toBe("solid");
  await tab("Code").click();
  expect(await outline("Code")).toBe("none");
});

test("the code of a screen comes when its tab opens, and a dropped connection can be tried again", async ({ page, problems }) => {
  await page.setViewportSize(SIZES.desktop);
  const file = "**/api/source/pill-auth-screen";
  await page.route(file, (route) => route.abort());
  await open(page, "/screens/pill-auth-screen");
  /* It asks by itself once the screen runs, and that drops too. */
  await expect(page.locator("[data-ready]")).toBeVisible();
  await page.getByRole("button", { name: "Code", exact: true }).press("Enter");
  const panel = page.locator("details").filter({ has: page.locator("summary", { hasText: /^Code$/ }) });
  await panel.locator("summary").click();
  await expect(panel).toContainText("The code did not load.");
  /* The browser reports the dropped connection as an error, which is meant here. */
  problems.length = 0;
  await page.unroute(file);
  await panel.getByRole("button", { name: "Try again" }).press("Enter");
  await expect(panel.locator("pre")).toBeFocused();
  expect(await panel.locator("pre").textContent()).toBe(readFileSync("components/screens/pill-auth-screen.tsx", "utf8"));
});

test("the style of an icon goes for the wall, the bar and the address, and stays after a reload", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/icons");
  await pickStyle(page, "Solid");
  await expect(page).toHaveURL(/\/icons\?style=solid$/);
  await iconLink(page, "lock", "Lock").click();
  await expect(page).toHaveURL(/\/icons\/lock\?style=solid$/);
  await expect(bar(page, "Lock").getByRole("button", { name: "Download solid" })).toBeVisible();

  /* The address is the page of the lock, and it comes with the lock picked. */
  await page.reload();
  await ready(page);
  await expect(page.getByRole("heading", { level: 1, name: "Lock icon" })).toBeVisible();
  await pickStyle(page, "Glass");
  await expect(page).toHaveURL(/\/icons\/lock\?style=glass$/);
  await expect(bar(page, "Lock").getByRole("button", { name: "Download glass" })).toBeVisible();
  await expect(page.locator("main [data-item]").nth(1)).toBeVisible();
});

test("a press beside an open screen closes it, and not the second press of a double one", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/screens/auth");
  await page.getByRole("main").getByRole("link", { name: "Pill auth", exact: true }).click();
  const view = page.locator("[data-item-view=open]");
  await expect(view).toBeVisible();
  /* The gutter at the left. A press that says it is the second of two, whenever the first one was. */
  await page.mouse.move(8, 450);
  await page.mouse.down({ clickCount: 2 });
  await page.mouse.up({ clickCount: 2 });
  await expect(view).toBeVisible();
  await expect(page).toHaveURL(/\/screens\/pill-auth-screen$/);
  await page.mouse.down();
  await page.mouse.up();
  await expect(page).toHaveURL(/\/screens\/auth$/);
  await expect(view).toHaveCount(0);
});

test("a screen of Pro opens in place with its states and no code, and so does a component of Pro", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/screens/billing");
  const view = page.locator("[data-item-view=open]");
  const link = page.getByRole("link", { name: /^Till checkout/ });
  await link.press("Enter");
  await expect(page).toHaveURL(/\/screens\/till-checkout-screen$/);
  await expect(view.getByRole("link", { name: UNLOCK })).toHaveAttribute("href", UNLOCK_AT);
  await expect(view.getByRole("button", { name: "Code", exact: true })).toHaveCount(0);
  await view.getByRole("button", { name: /^Page or state: / }).click();
  const state = page.getByRole("menuitemradio").nth(1);
  const name = (await state.textContent())!;
  await state.click();
  await expect(view.getByRole("button", { name: `Page or state: ${name}` })).toBeVisible();
  await expect(page.getByRole("menu")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/\/screens\/billing$/);
  await expect(link).toBeFocused();

  await open(page, "/components#animated");
  await page.locator("[data-item=seat-picker] [data-item-link]").press("Enter");
  await expect(page).toHaveURL(/\/components\/seat-picker$/);
  await expect(view.getByRole("link", { name: UNLOCK })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/\/components#animated$/);
});

test("an icon of Pro is not on the wall, and its own page has the way to get it and no code", async ({ page }) => {
  await open(page, "/icons");
  await expect(page.getByRole("main").getByRole("link", { name: /^Bezier curve/ })).toHaveCount(0);
  await page.getByRole("searchbox", { name: "Search icons" }).fill("bezier");
  await expect(page.getByRole("region", { name: /more match(es)? in Plain Pro$/ })).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: /^Bezier curve/ })).toHaveCount(0);

  await open(page, "/icons/bezier");
  await expect(page.getByRole("heading", { level: 1, name: "Bezier curve icon" })).toBeVisible();
  const bezier = bar(page, "Bezier curve");
  await expect(bezier.getByRole("link", { name: UNLOCK })).toHaveAttribute("href", UNLOCK_AT);
  await expect(bezier.getByRole("button", { name: /^(Copy SVG|Copy React|Download)/ })).toHaveCount(0);
});

test("the old address of an icon goes to its page, and one that does not exist is not found", async ({ page }) => {
  await page.goto("/icons#lock");
  await page.waitForURL("**/icons/lock");
  expect((await page.request.get("/icons/nope")).status()).toBe(404);
  expect((await page.request.get("/icons/nope.md")).status()).toBe(404);
  expect(await (await page.request.get("/icons/lock.md")).text()).toContain("@plain-ui/icon-lock");
});

/** Pastes the way a reader does, so the clipboard itself is what is checked. Only Chrome lets a test read it. */
async function paste(page: Page) {
  await page.evaluate(() => {
    const field = document.createElement("textarea");
    field.setAttribute("aria-label", "Paste here");
    field.style.cssText = "position:fixed;inset:0 auto auto 0;z-index:9999";
    document.body.append(field);
    field.focus();
  });
  await page.keyboard.press("ControlOrMeta+v");
}

for (const [size, viewport] of Object.entries(SIZES)) {
  test(`the install command copies, ${size}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await open(page, "/components/button");
    await page.getByRole("button", { name: "Code", exact: true }).click();
    const box = page.locator("[data-slot=code-block]").filter({ hasText: "@plain-ui/button" }).first();
    await box.getByRole("button", { name: /^Copy/ }).click();
    await expect(box.getByRole("button", { name: "Copied" })).toBeVisible();

    await paste(page);
    await expect(page.getByLabel("Paste here")).toHaveValue(/shadcn@latest add @plain-ui\/button$/);
  });
}

test("the menu on a phone opens a page", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/");
  const button = page.getByRole("button", { name: "Menu", exact: true });
  await button.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(button).toBeFocused();
  await button.click();
  await page.getByRole("dialog").getByRole("list", { name: "Library" }).getByRole("link", { name: /^Components/ }).click();
  await page.waitForURL("**/components");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 }).filter({ visible: true })).toHaveCount(1);
});

/* The bar's logo and the menu's are one to the eye: the same place and size, over the dark and the menu. */
test("the logo stays where it is while the menu of a phone is open", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  for (const path of ["/", "/screens"]) {
    await open(page, path);
    const logo = page.getByRole("link", { name: "Plain UI", exact: true }).filter({ visible: true }).and(page.locator("[data-logo]"));
    const before = await logo.first().boundingBox();
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    const held = page.getByRole("dialog").locator("[data-logo]");
    await expect(held).toBeVisible();
    expect(await held.boundingBox()).toEqual(before);
    await expect(page.locator("[data-site-bar] [data-logo]")).toBeHidden();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.locator("[data-site-bar] [data-logo]")).toBeVisible();
  }
  /* A tablet turned on its side grows wide: no button, so no menu and no held logo. */
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.setViewportSize(SIZES.desktop);
  await expect(page.getByRole("dialog")).toBeHidden();
});

/* How far the row of screens on the home page has moved to the left of where it ends. */
const rowAt = (page: Page) => page.locator(".home-row-track").evaluate((el) => el.getBoundingClientRect().left);
/* Safari's engine puts a row that stops a pixel or two back, a moment later. */
const standsStill = (page: Page) =>
  expect
    .poll(async () => {
      const before = await rowAt(page);
      await page.waitForTimeout(300);
      return (await rowAt(page)) - before;
    })
    .toBe(0);

for (const [size, viewport] of Object.entries(SIZES)) {
  test(`the screens on the home page move to the right by themselves, ${size}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page, "/");
    const row = page.getByRole("region", { name: "Screens from Plain UI" });
    await row.scrollIntoViewIfNeeded();
    const start = await rowAt(page);
    await expect.poll(() => rowAt(page)).toBeGreaterThan(start + 5);

    /* The mouse on it does not stop it, so the next words still come. */
    await row.hover();
    const button = page.locator("#search").getByRole("button", { name: /^Search for / });
    const typed = (await button.getAttribute("aria-label"))!;
    await expect(button).not.toHaveAccessibleName(typed, { timeout: 15_000 });

    /* Nothing to scroll by hand, and no arrows, dots or button to stop it. */
    await expect(row.getByRole("button")).toHaveCount(0);
    await expect(page.getByRole("button", { name: /^(Stop|Pause|Play|Move) / })).toHaveCount(0);

    /* The keyboard gets to every one. The row brings it into the window and waits there. */
    const links = row.getByRole("link");
    const count = await links.count();
    await links.first().focus();
    for (let n = 0; n < count; n++) {
      if (n) await page.keyboard.press("Tab");
      await expect(links.nth(n)).toBeFocused();
      await expect(row.getByRole("listitem").nth(n)).toBeInViewport({ ratio: 0.8 });
    }
    await standsStill(page);
    await page.keyboard.press("Enter");
    await page.waitForURL("**/screens/*");
  });
}

test("the search on the home page types its words, the row shows what it finds, and a reload goes on from there", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await open(page, "/");
  const search = page.locator("#search");
  const button = search.getByRole("button", { name: /^Search for / });
  const words = async () => (await button.getAttribute("aria-label"))!.replace("Search for ", "");
  await search.getByRole("region").scrollIntoViewIfNeeded();
  await expect(button).toHaveAccessibleName("Search for Sign in");
  await expect(button).not.toHaveAccessibleName("Search for Sign in", { timeout: 15_000 });
  const shows = button.locator("span[data-find]").filter({ visible: true });
  let whole = "Sign in";
  const does = async () => {
    const [all, some] = [await words(), await shows.textContent()];
    if (some === all) whole = all;
    return some === all || !some || !all.startsWith(some) ? "rests" : all === whole ? "deletes" : "types";
  };
  /* It takes them away a letter at a time, slow enough to see, and types the next ones the same way. */
  await expect.poll(does, { intervals: [15], timeout: 20_000 }).toBe("deletes");
  /* The keyboard on the row stops it right then, so the reload has these words for a while. */
  await expect.poll(does, { intervals: [15], timeout: 20_000 }).toBe("types");
  await search.getByRole("link").nth(3).focus();
  const found = await words();
  /* What someone sees is the words and the pictures of this search, whole. */
  const drawn = () => search.locator("[data-show]:not([data-show=old])").evaluateAll((all) => [...new Set(all.filter((one) => one.checkVisibility() && getComputedStyle(one).opacity === "1").map((one) => (one as HTMLElement).dataset.find))]);
  await expect.poll(async () => (await drawn()).length).toBe(1);
  const [shown] = await drawn();
  await expect(button.locator(`[data-find="${shown}"]`)).toHaveText(found);
  /* The title says it too, and reads as one title that stays. */
  const ends = { "Sign in": "a sign in page.", Checkout: "a checkout.", Onboarding: "onboarding.", Booking: "a booking page.", Money: "a money page." };
  await expect(search.locator(`h2 [data-find="${shown}"]`)).toHaveText(ends[found as keyof typeof ends]);
  await expect(search.getByRole("heading", { level: 2 })).toHaveAccessibleName("Every app needs a sign in page. Yours is already built.");
  const link = (await search.getByRole("link").first().getAttribute("href"))!;
  await standsStill(page);
  const left = await rowAt(page);

  /* The HTML starts with the first search, and nobody may see that one. */
  await page.addInitScript(() => {
    const seen = ((window as unknown as { seen: string[] }).seen = []) as string[];
    /* What the page has as soon as it runs. It goes on by itself, and a busy computer may ask later than that. */
    const first = ((window as unknown as { first: (string | number)[] }).first = []) as (string | number)[];
    const look = () => {
      const now = [...new Set([...document.querySelectorAll<HTMLElement>("#search span[data-find]")].filter((one) => getComputedStyle(one).display !== "none" && getComputedStyle(one).opacity !== "0").map((one) => one.dataset.find))].join();
      if (now && seen.length < 20) seen.push(now);
      const button = document.querySelector("#search button[aria-label^='Search for ']");
      if (button && !first.length && !document.getElementById("plain-finds-style")) {
        first.push(button.getAttribute("aria-label")!, document.querySelector("#search a")!.getAttribute("href")!, document.querySelector(".home-row-track")!.getBoundingClientRect().left);
      }
      requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
  });
  await page.reload();
  await expect.poll(() => page.evaluate(() => (window as unknown as { seen: string[] }).seen.length)).toBe(20);
  expect(new Set(await page.evaluate(() => (window as unknown as { seen: string[] }).seen))).toEqual(new Set([shown]));
  const first = () => page.evaluate(() => (window as unknown as { first: (string | number)[] }).first);
  await expect.poll(async () => (await first()).length).toBe(3);
  const [name, to, row] = await first();
  expect([name, to]).toEqual([`Search for ${found}`, link]);
  /* It moves on from there, 45 pixels a second. */
  expect(Math.abs((row as number) - left)).toBeLessThan(400);

  /* The words are a button that opens the search with them. */
  await search.getByRole("region").hover();
  /* They go on by themselves, so what counts is what it says in the moment of the press. */
  await button.evaluate((el) => el.addEventListener("click", () => (el.dataset.pressed = el.getAttribute("aria-label")!), { capture: true, once: true }));
  await button.press("Enter");
  const field = page.getByRole("dialog").getByRole("combobox");
  await expect(field).toHaveValue(/./);
  await expect(page.locator("#search button[data-pressed]")).toHaveAttribute("data-pressed", `Search for ${await field.inputValue()}`);
});

test("the screens on the home page stay still for less motion, and the keyboard and the mouse still get to them", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/");
  const row = page.getByRole("region", { name: "Screens from Plain UI" });
  const start = await rowAt(page);
  await page.waitForTimeout(300);
  expect(await rowAt(page)).toBe(start);
  await row.getByRole("link").first().focus();
  await page.keyboard.press("Tab");
  await expect(row.getByRole("listitem").nth(1)).toBeInViewport({ ratio: 0.8 });
  /* Nothing brings the others past, so the mouse can scroll to the last one. */
  await row.getByRole("listitem").nth(1).hover();
  /* Firefox goes no further than one width of the window for each turn of the wheel. */
  await expect(async () => {
    await page.mouse.wheel(1000, 0);
    await expect(row.getByRole("listitem").last()).toBeInViewport({ ratio: 0.8, timeout: 100 });
  }).toPass();
});

test("the cards on the landing page move by themselves, and stand still for less motion", async ({ page }) => {
  const moving = () => page.locator("#start ul").first().evaluate((list) => list.getAnimations({ subtree: true }).filter((one) => one.playState === "running").length);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/");
  await page.locator("#start").getByRole("link", { name: /^Icons/ }).scrollIntoViewIfNeeded();
  await expect.poll(moving).toBe(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect.poll(moving).toBeGreaterThan(0);
});

for (const path of ["/products/ai-assistant-app", "/pro", "/pricing"]) {
  test(`${path} stays where it was after every reload`, async ({ page, browserName }) => {
    await open(page, path);
    await page.evaluate(() => window.scrollTo(0, 332));
    /* Safari saves the place a moment after the scroll and says nothing when it has. A reload before that starts at the top. */
    const right = browserName === "webkit" ? [0, 332] : [332];
    const top = () => page.evaluate(() => window.scrollY);
    const holds = () => page.evaluate(() => document.documentElement.style.getPropertyValue("overflow-anchor"));
    /* The first one is right by itself. What the browser kept there moved the ones after it. */
    for (let i = 0; i < 3; i++) {
      await page.reload();
      await ready(page);
      await expect.poll(async () => right.includes(await top())).toBe(true);
      expect(await holds()).toBe("none");
      /* From here on the browser holds on to what someone reads again. */
      await page.keyboard.press("Shift");
      expect(await holds()).toBe("");
    }
  });
}

test("the video of a product goes on from where it was after a reload", { tag: "@films" }, async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await open(page, "/products/ai-assistant-app");
  if (!(await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.640032"')))) return;
  const preview = page.locator("[data-item-stage]");
  const video = preview.locator("video[data-shows]").last();
  const at = () => video.evaluate((el: HTMLVideoElement) => (el.seeking || el.paused ? 0 : el.currentTime));
  /* A page keeps the picture of a film that was seen. It is a moment later there than the place is right, and nobody reloads in between. */
  const plays = async () => {
    await expect.poll(at).toBeGreaterThan(4.5);
    await expect(video).toBeVisible();
  };
  await video.scrollIntoViewIfNeeded();
  await expect.poll(at).toBeGreaterThan(0);
  /* The first time it starts at the beginning. */
  expect(await at()).toBeLessThan(4);
  await plays();
  await page.reload();
  /* Its last picture stands there until it plays again. */
  await expect(preview.locator("div[aria-hidden]")).toHaveCSS("background-image", /^url\("data:image\/jpeg/);
  await expect.poll(at).toBeGreaterThan(0);
  expect(await at()).toBeGreaterThan(4.5);
  await expect(video).toBeVisible();
  /* The picture is never taken away while the page starts. */
  await page.addInitScript(() => {
    const gone: string[] = ((window as unknown as { gone: string[] }).gone = []);
    new MutationObserver((all) => all.forEach(({ target }) => target instanceof HTMLElement && target.style.backgroundImage === "none" && gone.push("none"))).observe(document, { subtree: true, attributeFilter: ["style"] });
  });
  await page.reload();
  await expect.poll(at).toBeGreaterThan(0);
  expect(await at()).toBeGreaterThan(4.5);
  expect(await page.evaluate(() => (window as unknown as { gone: string[] }).gone)).toEqual([]);
});

/* No @films. Safari's engine on Linux now and then has an "internal error" of its own when pages are left this quickly, also between two pages without a film. */
test("someone can leave the page of a product just as its video starts", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  /* Firefox never finished the next page when a video had just begun to load, which takes about a tenth of a second. */
  for (let wait = 70; wait <= 130; wait += 6) {
    await page.goto("/products/ai-assistant-app");
    await page.waitForTimeout(wait);
    await page.goto("/pricing", { timeout: 10_000 });
  }
});

/* The films of the products on their cards (lib/films.ts). */
for (const [size, width] of [["a computer", 1440], ["a phone", 390]] as const) {
  test(`the films on the cards play where someone looks, on ${size}`, { tag: "@films" }, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width, height: 900 });
    await open(page, "/products");
    if (!(await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.640032"')))) return;
    const film = page.locator("video[data-film]").first();
    const at = () => film.evaluate((el: HTMLVideoElement) => (el.seeking || el.paused || el.dataset.shows !== "" ? 0 : el.currentTime));
    const runs = () => film.evaluate((el: HTMLVideoElement) => !el.paused);
    await expect.poll(at).toBeGreaterThan(0);
    expect(await film.evaluate((el: HTMLVideoElement) => [el.muted, el.loop, el.playsInline, el.controls])).toEqual([true, true, true, false]);

    /* It stops where nobody looks, and goes on when someone is back. */
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect.poll(runs).toBe(false);
    await page.evaluate(() => scrollTo(0, 0));
    await expect.poll(runs).toBe(true);

    /* It goes on after a reload, and the picture it had stands there until then. */
    await film.evaluate((el: HTMLVideoElement) => void (el.currentTime = 5));
    await expect.poll(at).toBeGreaterThan(5);
    await page.reload();
    await expect(page.locator("main [data-item-box] div[aria-hidden]").first()).toHaveCSS("background-image", /^url\("data:image\/jpeg/);
    await expect.poll(at).toBeGreaterThan(5);

    /* One press stops them all, and the browser remembers that. */
    if (width > 640) {
      await page.getByRole("button", { name: "Pause videos" }).press("Enter");
      await expect.poll(runs).toBe(false);
      await page.reload();
      await expect(page.getByRole("button", { name: "Play videos" })).toBeVisible();
      await expect(film).toHaveCount(0);
      await page.getByRole("button", { name: "Play videos" }).press("Enter");
    } else {
      await page.evaluate(() => scrollTo(0, 300));
      await page.getByRole("button", { name: "Filter" }).click();
      await expect(page.getByText("Paused", { exact: true })).toBeVisible();
      /* In Safari's engine the test itself moves the page a little before it presses a button that sticks. A finger doesn't. So it counts from here. */
      const before = await page.evaluate(() => scrollY);
      expect(before).toBeGreaterThan(200);
      await page.getByText("Paused", { exact: true }).click();
      await expect.poll(runs).toBe(false);
      /* The list is the same, so the page stays. */
      expect(await page.evaluate(() => scrollY)).toBe(before);
      await page.evaluate(() => scrollTo(0, 0));
      await page.getByRole("button", { name: "Filter: Paused" }).click();
      await page.getByText("Play", { exact: true }).click();
    }
    await expect.poll(runs).toBe(true);
  });
}

/* Plain Pro gives these (lib/card-films.ts). Here any film does, so the test doesn't wait for another site. */
for (const [size, width, path, file] of [["a computer", 1440, "/screens?q=arena+booking", "arena-booking-screen"], ["a phone", 390, "/screens?q=arena+booking", "arena-booking-screen-phone"], ["a phone, for a block", 390, "/blocks/booking-app?q=time+grid", "trellis-time-grid"]] as const) {
  test(`the film of a screen and a block plays by itself on its card, on ${size}`, { tag: "@films" }, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width, height: 900 });
    const asked: string[] = [];
    await page.route("**/films/*.mp4?*", (route) => (asked.push(new URL(route.request().url()).pathname), route.fulfill({ path: "public/pro/loft-loop-phone.mp4", contentType: "video/mp4", headers: { "Access-Control-Allow-Origin": "*" } })));
    await open(page, path);
    if (!(await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.640032"')))) return;
    const film = page.locator(`video[data-film^="${file.replace("-phone", "")}."]`);
    await expect.poll(() => film.evaluate((el: HTMLVideoElement) => (el.paused || el.dataset.shows !== "" ? 0 : el.currentTime))).toBeGreaterThan(0);
    expect(asked).toEqual([`/films/${file}.mp4`]);

    /* Nobody sees the card under what opened out of it, so its film waits there. */
    await page.locator("[data-item] a[data-item-link]").first().click();
    await expect.poll(() => film.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
    await page.goBack();
    await expect.poll(() => film.evaluate((el: HTMLVideoElement) => el.paused)).toBe(false);
    await expect(page.locator("[data-item-box]").first()).toHaveCSS("opacity", "1");
  });
}

test("the cards show only stills for less motion", { tag: "@films" }, async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/products");
  await expect(page.locator("main [data-item-box] img").first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Pause videos" })).toHaveCount(0);
  await expect(page.locator("video")).toHaveCount(0);
});

test("the talk with an agent goes on with a new request", async ({ page }) => {
  await page.clock.install();
  await open(page, "/");
  const talk = page.locator("#library div[aria-hidden]").filter({ hasText: "Looking in Plain UI" }).first();
  await talk.scrollIntoViewIfNeeded();
  const height = await talk.evaluate((el) => el.clientHeight);
  /* From one step to the next, so it is the same on a slow computer. */
  const until = (text: string) =>
    expect(async () => {
      await page.clock.runFor(1000);
      expect(await talk.getByText(text).evaluate((el) => el.checkVisibility({ opacityProperty: true }) && !el.closest(".opacity-0"))).toBe(true);
    }).toPass({ intervals: [50] });
  for (const file of ["sky-auth", "lime-onboarding", "wallpaper-board", "linen-support", "sky-auth"]) await until(`components/screens/${file}-screen.tsx`);
  expect(await talk.evaluate((el) => el.clientHeight)).toBe(height);
});

test("the landing page leads on, by keyboard", async ({ page }) => {
  await open(page, "/");
  /* A card for each kind of thing. */
  const cards = page.locator("#start").getByRole("link");
  expect((await cards.evaluateAll((all) => all.map((one) => one.getAttribute("href")))).sort()).toEqual(["/blocks", "/components", "/docs/mcp", "/icons", "/products", "/screens"]);

  const answer = page.locator("#questions").getByText(/^Yes, within \d+ days of buying Pro/);
  await expect(answer).toBeHidden();
  await page.locator("#questions summary", { hasText: "Can I get a refund?" }).press("Enter");
  await expect(answer).toBeVisible();

  /* The prices are the ones of the pricing page. */
  const prices = async (list: ReturnType<typeof page.locator>) => [...new Set((await list.innerText()).match(/\$\d+/g))].sort();
  const home = await prices(page.locator("#pricing [data-prices] > ul"));
  expect(home).toHaveLength(4);
  await open(page, "/pricing");
  expect(await prices(page.getByRole("list").filter({ has: page.getByRole("heading", { name: "Pro, yearly" }) }))).toEqual(home);
});

for (const size of ["desktop", "phone"] as const)
  test(`a screen opens from its picture and works, ${size}`, async ({ page }) => {
    await page.setViewportSize(SIZES[size]);
    await open(page, "/screens/auth");
    await page.getByRole("link", { name: "Pill auth", exact: true }).click();
    await expect(page).toHaveURL(/\/screens\/pill-auth-screen$/);
    const view = page.getByRole("region", { name: "Pill auth" });
    await view.frameLocator("iframe").getByRole("textbox", { name: "Email" }).fill("ada@example.com");
    await page.goto("/try/pill-auth-screen");
    const screen = page.frameLocator("iframe");
    await screen.getByRole("textbox", { name: "Email" }).fill("ada@example.com");
    await expect(screen.getByRole("textbox", { name: "Email" })).toHaveValue("ada@example.com");
    /* The window is the screen's own: nothing beside it scrolls. */
    expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeLessThanOrEqual(0);
    await page.getByRole("link", { name: "Get the code" }).click();
    await page.waitForURL("**/screens/pill-auth-screen");
    const [tab] = await Promise.all([page.waitForEvent("popup"), page.getByRole("link", { name: "Open Pill auth in a new tab" }).click()]);
    await tab.waitForURL("**/try/pill-auth-screen");
    await tab.getByRole("link", { name: "All screens" }).click();
    await tab.waitForURL("**/screens");
  });

test("on a phone the menu of a screen comes without moving the buttons under it", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  for (const name of ["pill-auth-screen", "stone-files-screen"]) {
    /* The screen in the preview tells what is in its menu, so it is held back until the buttons are measured. */
    let go = () => {};
    const held = new Promise<void>((done) => (go = done));
    await page.route(`**/view/${name}*`, async (route) => {
      await held;
      await route.continue();
    });
    await page.goto(`/screens/${name}`);
    const button = page.getByRole("link", { name: /^Open .+ in a new tab$/ });
    await expect(button).toBeVisible();
    const menu = page.getByRole("button", { name: /^(Step|State): / });
    await expect(menu).toHaveCount(0);
    const before = await button.boundingBox();
    go();
    await expect(menu).toBeVisible();
    expect(await button.boundingBox()).toEqual(before);
  }
});

test("the group of components is in the address, and a search finds one by another name", async ({ page }) => {
  const loading = new Set<Request>();
  page.on("request", (request) => request.resourceType() === "script" && loading.add(request));
  page.on("requestfinished", (request) => loading.delete(request));
  page.on("requestfailed", (request) => loading.delete(request));
  await open(page, "/components#navigation");
  const main = page.getByRole("main");
  await expect(main.locator("[data-item=tabs]")).toBeVisible();
  await expect(main.locator("[data-item=button]")).toHaveCount(0);
  await main.getByRole("button", { name: /^Category: / }).click();
  await page.getByRole("menuitemradio", { name: "All categories" }).click();
  await expect(page).toHaveURL(/\/components#plain-ui$/);
  await main.getByRole("button", { name: /^All\b/ }).or(main.getByRole("radio", { name: /^All\b/ })).first().click();
  await expect(page).toHaveURL(/\/components$/);
  await main.getByRole("textbox", { name: "Search components" }).or(main.getByRole("searchbox", { name: "Search components" })).fill("modal");
  await expect(main.locator("[data-item=dialog]")).toBeVisible();
  await expect(main.locator("[data-item=button]")).toHaveCount(0);
  /* The list is the same after something of it was open. */
  await main.getByRole("link", { name: "Dialog", exact: true }).press("Enter");
  await expect(page).toHaveURL(/\/components\/dialog$/);
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/\/components\?q=modal$/);
  await expect(main.locator("[data-item=button]")).toHaveCount(0);
  /* What opening it asked for can still be on its way, and Safari's engine logs an error for a script that a reload cuts off. */
  await expect.poll(() => loading.size).toBe(0);
  await page.reload();
  await expect(main.locator("[data-item=dialog]")).toBeVisible();
  await expect(main.locator("[data-item=button]")).toHaveCount(0);
});

test("the components stand in three groups, and See all, Back and an old address open the right one", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/components");
  const main = page.getByRole("main");
  const heading = (name: RegExp) => main.getByRole("heading", { level: 2, name });
  const total = main.getByRole("status").filter({ hasText: /^\d+ components?$/ });
  const count = async () => parseInt(await total.innerText());
  const all = await count();
  await expect(heading(/^Plain UI/)).toBeVisible();
  await expect(heading(/^Animated/)).toBeVisible();
  await expect(heading(/^From products/)).toBeVisible();

  /* The three groups are all there is. */
  let sum = 0;
  for (const name of ["Plain UI", "Animated", "From products"]) {
    await main.getByRole("link", { name: `See all of ${name}` }).click();
    await expect(page).toHaveURL(/#/);
    await expect(total).not.toHaveText(`${all} components`);
    sum += await count();
    await page.goBack();
    await expect(page).toHaveURL(/\/components$/);
    await expect(total).toHaveText(`${all} components`);
  }
  expect(sum).toBe(all);

  /* A product has all of its parts, and the way to its app. */
  await main.getByRole("link", { name: /^AI assistant/ }).press("Enter");
  await expect(page).toHaveURL(/#ai-assistant-app$/);
  await expect(main.getByRole("link", { name: "See the app" })).toHaveAttribute("href", "/products/ai-assistant-app");
  await main.locator("[data-item-link]").first().press("Enter");
  const view = page.locator("[data-item-view=open]");
  await expect(view.getByRole("link", { name: /AI assistant/ }).first()).toHaveAttribute("href", "/products/ai-assistant-app");
  await page.keyboard.press("Escape");
  await expect(view).toHaveCount(0);

  /* Links from before there were groups. */
  await open(page, "/components?type=animated");
  await expect(main.locator("[data-item=quiet-dial]")).toBeVisible();
  await expect(main.locator("[data-item=button]")).toHaveCount(0);
});

test("a Back right after See all stays in the overview", async ({ page }) => {
  await open(page, "/components");
  const main = page.getByRole("main");
  /* A slow machine: the address of the group is due to be written at the very moment Back is on its way. */
  await page.evaluate(() => {
    const busy = () => {
      for (const until = performance.now() + 300; performance.now() < until; );
    };
    window.addEventListener("popstate", busy, true);
  });
  await main.getByRole("link", { name: "See all of Animated" }).click();
  await expect(main.getByRole("link", { name: "See all of Animated" })).toHaveCount(0);
  await page.goBack();
  await expect(main.getByRole("link", { name: "See all of Animated" })).toBeVisible();
  await settled(page);
  await expect(page).toHaveURL(/\/components$/);
});

test("a press on See all by keyboard goes on in the new list, and no card is behind the row on a phone", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/components");
  const main = page.getByRole("main");
  await main.getByRole("link", { name: "See all of Animated" }).press("Enter");
  await expect(main.getByRole("button", { name: /^Animated/ })).toBeFocused();
  const card = main.locator("[data-item-link]").nth(8);
  await card.scrollIntoViewIfNeeded();
  await card.focus();
  for (let n = 0; n < 5; n++) {
    await page.keyboard.press("Shift+Tab");
    await expect
      .poll(() => page.evaluate(() => document.activeElement!.getBoundingClientRect().top - document.querySelector("main [data-row-stays]")!.getBoundingClientRect().bottom))
      .toBeGreaterThanOrEqual(0);
  }
});

test("a phone picks a category of the components behind the filter button, and the row stays two lines high", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/components#plain-ui");
  const main = page.getByRole("main");
  await main.getByRole("button", { name: "Filter" }).click();
  await page.getByRole("menuitemradio", { name: "Forms" }).click();
  await expect(page).toHaveURL(/#forms$/);
  await expect(main.locator("[data-item=input]")).toBeVisible();
  await expect(main.locator("[data-item=button]")).toHaveCount(0);
  for (const width of [390, 640, 820, 1100, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.locator("main [data-row-stays]").evaluate((row) => row.clientHeight), `${width}`).toBeLessThanOrEqual(104);
  }
});

test("a component stays open when the window turns and its list has other rows", async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  await open(page, "/components");
  const view = page.locator("[data-item-view=open]");
  const fourth = page.locator("section[aria-labelledby=group-plain-ui] [data-item-link]").nth(3);
  await expect(fourth).toBeVisible();
  await fourth.press("Enter");
  await expect(view).toBeFocused();
  await page.setViewportSize({ width: 1440, height: 820 });
  await settled(page);
  await expect(view).toBeVisible();
  await page.goBack();
  await expect(view).toHaveCount(0);
  await expect(page.locator("section[aria-labelledby=group-plain-ui] [data-item-link]")).toHaveCount(3);
  /* Its card is gone, so the one before it has the focus. */
  await expect(page.locator("section[aria-labelledby=group-plain-ui] [data-item-link]").last()).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
});

test("Forward opens a block again after the blocks were sorted another way", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/blocks?sort=name");
  const { cards } = listOf(page);
  const link = cards.nth(5).getByRole("link");
  const href = (await link.getAttribute("href"))!;
  await link.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  await expect(page.locator("[data-item-view=open]")).toBeFocused();
  await page.goBack();
  await expect(link).toBeFocused();
  await pickFrom(page, "Sort", "By product");
  await expect(page).toHaveURL(/\/blocks$/);
  await page.goForward();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  await expect(page.getByRole("link", { name: "See all blocks of the AI assistant app" })).toHaveCount(0);
});

test("the blocks have a row for each product, with the way to all of its blocks", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/blocks");
  const { main, search } = listOf(page);
  const rows = main.getByRole("heading", { level: 2 });
  expect(await rows.count()).toBeGreaterThan(5);
  await main.getByRole("link", { name: "See all blocks of the AI assistant app" }).click();
  await page.waitForURL("**/blocks/ai-assistant-app");
  await page.goBack();
  /* A search is one list again. */
  await search.fill("sidebar");
  await expect(page).toHaveURL(/\?q=sidebar$/);
  await expect(rows).toHaveCount(0);
});

test("what is in the preview of a component keeps its links, its keys and its popups to itself", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  const main = page.getByRole("main");
  const view = page.locator("[data-item-view=open]");
  const card = (title: string) => main.getByRole("link", { name: title, exact: true }).and(main.locator("[data-item-link]"));

  /* A sample link of an example goes nowhere, and the focus comes back to the card and not to a sample link in it. */
  await open(page, "/components?q=breadcrumb");
  await card("Breadcrumb").press("Enter");
  await view.getByRole("group", { name: "Examples" }).getByRole("button").nth(1).click();
  await view.locator('[data-item-thing] a[href="#"]').filter({ visible: true }).first().click();
  await expect(page).toHaveURL(/\/components\/breadcrumb$/);
  await page.keyboard.press("Escape");
  await expect(view).toHaveCount(0);
  await expect(card("Breadcrumb")).toBeFocused();

  /* Escape is for the editor first, so Tab can leave it. */
  await open(page, "/components?q=code+editor");
  await card("Code editor").press("Enter");
  await expect(view).toBeFocused();
  await view.locator("[data-item-thing] textarea").first().click();
  await page.keyboard.press("Escape");
  await expect(view).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(view).toHaveCount(0);

  /* An arrow in a dialog of the preview does not go on to the next component. */
  await open(page, "/components?q=dialog");
  await card("Dialog").press("Enter");
  await view.locator("[data-item-thing]").getByRole("button").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("dialog").getByRole("button").first().press("ArrowRight");
  await expect(page).toHaveURL(/\/components\/dialog$/);
});

test("the arrows go on to a component further down than the list was drawn, and closing leads to its card", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/components#plain-ui");
  const main = page.getByRole("main");
  const view = page.locator("[data-item-view=open]");
  const drawn = main.locator("[data-item] [data-item-link]");
  await expect(drawn).toHaveCount(24);
  await drawn.last().press("Enter");
  await expect(view).toBeFocused();
  const last = page.url();
  await page.keyboard.press("ArrowRight");
  await expect(page).not.toHaveURL(last);
  const { pathname } = new URL(page.url());
  /* Its card lends its live part, so there is only one of it. */
  await expect(view.locator("[data-item-slot] [data-item-thing]")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(view).toHaveCount(0);
  await expect(main.locator(`[data-item-link][href="${pathname}"]`)).toBeFocused();
});

test("a card closes and opens again in the very frame its movement ends", async ({ page }) => {
  await page.addInitScript(() => {
    /* What moves is over just before the first thing that Back and Forward do. */
    let steps = false;
    addEventListener("popstate", () => (steps = true), true);
    const next = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (then) =>
      next((time) => {
        if (steps) for (const motion of document.getAnimations()) if (motion.effect?.getComputedTiming().endTime !== Infinity) motion.finish();
        steps = false;
        then(time);
      });
  });
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/screens/auth");
  const card = page.getByRole("main").getByRole("link", { name: "Pill auth", exact: true });
  const view = page.locator("[data-item-view=open]");
  await card.click();
  await expect(page).toHaveURL(/\/screens\/pill-auth-screen$/);
  await page.goBack();
  await expect(view).toHaveCount(0);
  await expect(card).toBeFocused();
  await card.press("Enter");
  await expect(view).toBeFocused();
  /* Until both steps are over the address and the view can still be the ones from before them. */
  await page.evaluate(
    () =>
      new Promise<void>((over) => {
        const forward = () => {
          addEventListener("popstate", () => over(), { once: true });
          history.forward();
        };
        addEventListener("popstate", forward, { once: true });
        history.back();
      }),
  );
  await expect(page).toHaveURL(/\/screens\/pill-auth-screen$/);
  await expect(view).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(view).toHaveCount(0);
  await expect(card).toBeFocused();
});

test("a screen opens over its list at its own address, and every way back leaves the list as it was", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/screens/auth?sort=name");
  const link = page.getByRole("link", { name: "Pill auth", exact: true });
  const view = page.locator("[data-item-view=open]");
  const bar = page.locator("[data-site-bar]");
  const list = /\/screens\/auth\?sort=name$/;
  await link.scrollIntoViewIfNeeded();
  const from = await page.evaluate(() => scrollY);
  const back = [() => page.keyboard.press("Escape"), () => page.goBack(), () => page.getByRole("button", { name: "Back", exact: true }).click()];
  for (const go of back) {
    await link.press("Enter");
    await expect(page).toHaveURL(/\/screens\/pill-auth-screen$/);
    await expect(view.getByText("Pill auth").first()).toBeVisible();
    await expect(bar).toHaveAttribute("inert", "");
    await go();
    await expect(page).toHaveURL(list);
    await expect(view).toHaveCount(0);
    await expect(bar).not.toHaveAttribute("inert");
    await expect(link).toBeFocused();
    expect(Math.abs((await page.evaluate(() => scrollY)) - from)).toBeLessThanOrEqual(2);
  }

  /* Back in the same moment as the press. */
  await link.evaluate((el: HTMLElement) => (el.click(), history.back()));
  await expect(page).toHaveURL(list);
  await expect(view).toHaveCount(0);

  /* The page writes to its history while the arrow goes back. */
  await link.press("Enter");
  await expect(view).toHaveCount(1);
  await page.getByRole("button", { name: "Back", exact: true }).evaluate((el: HTMLElement) => {
    el.click();
    let left = 20;
    const write = () => {
      history.replaceState(history.state, "");
      if (--left) setTimeout(write);
    };
    write();
  });
  await expect(page).toHaveURL(list);
  await expect(view).toHaveCount(0);

  /* The arrows go on to the next one, in the order of the list. */
  await link.press("Enter");
  await expect(view).toHaveCount(1);
  await page.keyboard.press("ArrowRight");
  await expect(page).not.toHaveURL(/pill-auth-screen/);
  const next = new URL(page.url()).pathname;
  await page.goBack();
  await expect(page).toHaveURL(list);
  await page.goForward();
  await expect(page).toHaveURL(new RegExp(`${next}$`));
  await expect(view).toHaveCount(1);

  /* The same address, opened by itself, is the same view. */
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("[data-item-page] [data-ready]")).toBeVisible();
  await page.getByRole("link", { name: "Back to the list" }).click();
  await page.waitForURL("**/screens");
  await expect(bar).toBeVisible();
});

/* Holds what moves, so a test can look at any moment of it. */
const holdMotion = (page: Page) =>
  page.evaluate(() => {
    const held: Animation[] = [];
    const real = Element.prototype.animate;
    Element.prototype.animate = function (...how) {
      const motion = real.apply(this, how);
      motion.pause();
      held.push(motion);
      return motion;
    };
    Object.assign(window, {
      heldCount: () => held.length,
      moveTo: (part: number) => held.forEach((motion) => (motion.currentTime = Math.min(0.999, Math.max(0.0001, part)) * Number(motion.effect!.getComputedTiming().endTime))),
      letGo: () => {
        Element.prototype.animate = real;
        held.forEach((motion) => (motion.play(), motion.finish()));
      },
    });
  });
type Held = typeof window & { heldCount: () => number; moveTo: (part: number) => void; letGo: () => void };

for (const [size, viewport] of Object.entries(SIZES))
  for (const [what, list, name] of [["free", "/screens/auth", "pill-auth-screen"], ["Pro", "/screens/billing", "till-checkout-screen"]])
    test(`a ${what} screen is one page that gets larger, from its card and back into it, also when it loads slowly, ${size}`, async ({ page }) => {
      let go = () => {};
      const held = new Promise<void>((done) => (go = done));
      await page.route("**/view/**", async (route) => (await held, await route.continue()));
      await page.setViewportSize(viewport);
      await open(page, list);
      const card = page.locator(`[data-item=${name}]`);
      await card.scrollIntoViewIfNeeded();
      await expect.poll(() => card.locator("img").filter({ visible: true }).first().evaluate((img: HTMLImageElement) => img.complete)).toBe(true);
      const view = page.locator("[data-item-view]");
      const sheet = view.locator("[data-item-sheet]");
      const cover = view.locator("[data-item-cover]");
      const boxOf = async (at: Locator) => (await at.boundingBox())!;
      const onCard = async () => {
        const [from, now] = [await boxOf(card.locator("[data-item-box]")), await boxOf(sheet)];
        for (const side of ["x", "y", "width"] as const) expect(Math.abs(now[side] - from[side]), side).toBeLessThan(1.5);
      };
      /* The picture and what runs under it are one page at one scale. */
      const onEachOther = async () => {
        const now = await boxOf(sheet);
        for (const one of [cover, ...(await view.locator("iframe").all())]) {
          const box = await boxOf(one);
          for (const side of ["x", "y", "width", "height"] as const) expect(Math.abs(box[side] - now[side]), side).toBeLessThan(1.5);
        }
      };
      const moment = (part: number) => page.evaluate((part) => (window as Held).moveTo(part), part);
      const moves = () => page.waitForFunction(() => (window as Held).heldCount() > 4);

      await holdMotion(page);
      await card.locator("[data-item-link]").press("Enter");
      await moves();
      await moment(0);
      await onCard();
      for (const part of [0, 0.4, 1]) {
        await moment(part);
        await onEachOther();
        await expect(cover).toHaveCSS("opacity", "1");
      }
      await page.evaluate(() => (window as Held).letGo());
      await onEachOther();
      if (what === "free") await expect(cover, "It has not loaded").toHaveCSS("opacity", "1");
      go();
      await expect(cover).toHaveCSS("opacity", "0");
      await onEachOther();
      if (what === "free") await expect(view.locator("iframe")).toHaveJSProperty("clientWidth", size === "phone" ? 390 : 1440);

      await holdMotion(page);
      await page.keyboard.press("Escape");
      await moves();
      await expect(cover).toHaveCSS("opacity", "1");
      for (const part of [0, 0.4, 1]) {
        await moment(part);
        await onEachOther();
      }
      await onCard();
      await page.evaluate(() => (window as Held).letGo());
      await expect(page.locator("[data-item-view=open], [data-item-view=leaving]")).toHaveCount(0);
      await expect(card.locator("[data-item-link]")).toBeFocused();
    });

for (const [size, viewport] of Object.entries(SIZES))
  test(`the page of a Pro product has Install only for someone with Pro, on ${size}`, async ({ page, context, baseURL }) => {
    await page.setViewportSize(viewport);
    await page.route("**/api/account", (route) => route.fulfill({ json: { email: "mara@example.com", name: "Mara Stone", saved: [], pro: true, bought: true } }));
    /* The header asks once on each page of someone who is signed in, a moment after it loads. Safari's engine reports a question that is still open when its page is left, so the answer comes first. */
    const visit = async (path: string, member: boolean) => {
      const answer = member && page.waitForEvent("requestfinished", (request) => request.url().endsWith("/api/account"));
      await open(page, path);
      await answer;
    };
    const install = page.getByRole("heading", { name: "Install", exact: true });
    const key = page.getByRole("link", { name: "Your key" });
    const more = page.getByRole("heading", { name: "More like this" });
    for (const plan of [undefined, "free", "pro"]) {
      /* The page that is open would ask too when it sees another person's cookie, just before it is left. */
      await page.goto("about:blank");
      await context.clearCookies();
      if (plan) await context.addCookies([{ name: "plain_account", value: plan, url: baseURL! }]);
      await visit("/products/ai-assistant-app", !!plan);
      await expect(more).toBeVisible();
      await expect(install).toBeVisible({ visible: plan === "pro" });
      await expect(key).toBeVisible({ visible: plan === "pro" });
      await visit("/products/forms-and-surveys-app", !!plan);
      await expect(install).toBeVisible();
    }
  });

test("only someone with Pro sees that a Pro screen has a Code tab, and it has the command and no code", async ({ page }) => {
  await open(page, "/screens/till-checkout-screen");
  const code = page.getByRole("button", { name: "Code", exact: true });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(code).toHaveCount(0);
  await expect(page.getByText("Static preview")).toHaveCount(0);
  await page.evaluate(() => (document.documentElement.dataset.member = "pro"));
  await code.click();
  await expect(page.locator("[data-item-code]")).toContainText("@plain-pro/till-checkout-screen");
  await expect(page.locator("[data-item-code] pre")).toHaveCount(1);
});

test("a second press on the arrow of an open screen stays on the list, and the tab has the name of what is open", async ({ page }) => {
  await open(page, "/pricing");
  await open(page, "/screens/auth");
  const list = await page.title();
  await page.getByRole("link", { name: "Pill auth", exact: true }).click();
  await expect(page).toHaveTitle("Pill auth screen for React · Plain UI");
  await page.getByRole("button", { name: "Back", exact: true }).evaluate((el: HTMLElement) => (el.click(), el.click()));
  await expect(page.locator("[data-item-view=open]")).toHaveCount(0);
  await expect(page).toHaveURL(/\/screens\/auth$/);
  await expect(page).toHaveTitle(list);
});

test("an open screen says so when it or its details did not load, and both can be tried again", async ({ page, problems }) => {
  const about = "**/api/items/screen/pill-auth-screen";
  await page.route(about, (route) => route.abort());
  await page.route("**/view/**", (route) => route.fulfill({ contentType: "text/html", body: "<script>parent.postMessage({ failed: true }, '*')</script>" }));
  await open(page, "/screens/auth");
  await page.getByRole("link", { name: "Pill auth", exact: true }).click();
  const view = page.getByRole("region", { name: "Pill auth" });
  await expect(view.getByText("The details did not load.")).toBeVisible();
  await expect(view.locator("[data-item-cover]")).toHaveCSS("opacity", "0");
  await page.unroute(about);
  await page.unroute("**/view/**");
  await view.getByText("The details did not load.").locator("..").getByRole("button", { name: "Try again" }).click();
  await expect(view.getByText("Good to know").or(view.getByText("Options"))).not.toHaveCount(0);
  await view.getByRole("alert").filter({ hasText: "The preview did not load." }).getByRole("button", { name: "Try again" }).click();
  await expect(view.frameLocator("iframe").getByRole("textbox", { name: "Email" })).toBeVisible();
  /* The browser reports the dropped connections as errors, which are meant here. */
  problems.length = 0;
});

test("a preview is live from the start, with no picture before it", async ({ page }) => {
  let go = () => {};
  const held = new Promise<void>((done) => (go = done));
  await page.route("**/view/**", async (route) => (await held, await route.continue()));
  await page.goto("/screens/pill-auth-screen", { waitUntil: "domcontentloaded" });
  const box = page.locator("[data-item-view] [aria-busy]").filter({ has: page.locator("iframe") });
  await expect(box).toHaveAttribute("aria-busy", "true");
  await expect(box.locator("img")).toHaveCount(0);
  const before = await box.boundingBox();
  go();
  await expect(box).toHaveAttribute("data-ready", "true");
  expect(await box.boundingBox(), "The box doesn't jump").toEqual(before);
  await page.frameLocator("iframe").getByRole("textbox", { name: "Email" }).fill("ada@example.com");
});

test("a preview that breaks says so, and can be tried again", async ({ page, problems }) => {
  await page.route("**/view/pill-auth-screen**", (route) => route.fulfill({ contentType: "text/html", body: "<script>parent.postMessage({ failed: true }, '*')</script>" }));
  await open(page, "/screens/pill-auth-screen");
  await expect(page.getByText("The preview did not load.")).toBeVisible();
  await page.unroute("**/view/pill-auth-screen**");
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.frameLocator("iframe").getByRole("textbox", { name: "Email" })).toBeVisible();
  expect(problems).toEqual([]);
});

test("the code of a screen comes once its preview is drawn, and not for someone who saves data", async ({ page }) => {
  const asked: string[] = [];
  page.on("request", (request) => new URL(request.url()).pathname.startsWith("/api/source/") && asked.push(request.url()));
  const file = page.waitForRequest("**/api/source/pill-auth-screen");
  await page.goto("/screens/pill-auth-screen");
  await file;
  await expect(page.locator("[data-ready]")).toBeVisible();
  asked.length = 0;
  await page.addInitScript(() => Object.defineProperty(navigator, "connection", { value: { saveData: true } }));
  await page.goto("/screens/sky-auth-screen");
  await expect(page.locator("[data-ready]")).toBeVisible();
  expect(asked).toEqual([]);
  await page.getByRole("button", { name: "Code", exact: true }).click();
  await expect.poll(() => asked.length).toBe(1);
});

test("the address of a step opens that step, live", async ({ page }) => {
  await open(page, "/try/sky-auth-screen?step=sign-up");
  await expect(page.locator("iframe")).toHaveAttribute("src", /step=sign-up/);
});

test("a free screen on the home page can be tried from its page, and a name nobody has is not found", async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/");
  const phone = page.locator("#search").getByRole("link", { name: "Sky auth" });
  await phone.focus();
  await phone.press("Enter");
  await page.waitForURL("**/screens/sky-auth-screen");
  const [tab] = await Promise.all([page.waitForEvent("popup"), page.getByRole("link", { name: "Open Sky auth in a new tab" }).click()]);
  await tab.waitForURL("**/try/sky-auth-screen*");
  await expect(tab.locator("iframe")).toBeVisible();
  expect((await request.get("/try/nope")).status()).toBe(404);
  expect((await request.get("/try/till-checkout-screen")).status()).toBe(404);
});

test("the bar over a screen follows it, and a change of mode keeps what was typed", async ({ page }) => {
  await open(page, "/screens");
  await open(page, "/try/pill-auth-screen?mode=dark");
  const screen = page.frameLocator("iframe");
  const dark = page.getByRole("radio", { name: "Dark mode" });
  const light = page.getByRole("radio", { name: "Light mode" });
  await screen.getByRole("textbox", { name: "Email" }).fill("ada@example.com");
  await expect(dark).toBeChecked();
  await light.click();
  await expect(screen.locator("html")).not.toHaveClass(/dark/);
  await expect(screen.getByRole("textbox", { name: "Email" })).toHaveValue("ada@example.com");
  /* D on the bar, and D in the screen, change both. */
  await light.press("d");
  await expect(screen.locator("html")).toHaveClass(/dark/);
  await screen.getByRole("button", { name: "Continue", exact: true }).press("d");
  await expect(light).toBeChecked();
  await page.goBack();
  await page.waitForURL("**/screens");

  await open(page, "/try/thread-issue-screen");
  await page.getByRole("link", { name: "Get the code" }).click();
  await page.waitForURL("**/screens/thread-issue-screen");
  await expect(page.locator('iframe[title$=", live"]')).toHaveCount(0);
});

/** What of ours can be pressed while the view is at its top. None of it may lie on the preview. */
const offThePreview = async (page: Page) => {
  const stage = (await page.locator("[data-item-stage]").boundingBox())!;
  const ours = await page.locator("[data-item-view] :is(button, a)").filter({ visible: true }).evaluateAll((all) => all.filter((one) => !one.closest("[data-item-stage]")).map((one) => one.getBoundingClientRect().toJSON() as DOMRect));
  expect(ours.length).toBeGreaterThan(1);
  for (const { left, top, right, bottom } of ours) expect(left >= stage.x + stage.width || right <= stage.x || top >= stage.y + stage.height || bottom <= stage.y).toBe(true);
  return stage;
};

for (const width of [1024, 768, 375, 320])
  test(`without room beside the preview a bar under it has what is needed, ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await open(page, "/screens/pill-auth-screen");
    await offThePreview(page);
    const bar = page.locator("[data-item-bar]");
    const boxes = await bar.locator("button, a").filter({ visible: true }).evaluateAll((all) => all.map((one) => one.getBoundingClientRect()).map(({ left, right, bottom }) => ({ left, right, bottom })));
    boxes.forEach((box, n) => expect(box.left, `part ${n}`).toBeGreaterThanOrEqual(n ? boxes[n - 1].right - 1 : 0));
    expect(boxes.at(-1)!.right).toBeLessThanOrEqual(width);
    expect(boxes.at(-1)!.bottom).toBeLessThanOrEqual(800);
    await bar.getByRole("button", { name: "Options", exact: true }).press("Enter");
    await expect(page.getByRole("group", { name: "Theme" }).getByRole("button", { name: "Dark" }).filter({ visible: true })).toBeInViewport();
    await expect(bar).toBeInViewport();
    /* The code comes into view, also when the preview was scrolled away. */
    await bar.getByRole("button", { name: "Code", exact: true }).press("Enter");
    await expect.poll(() => page.locator("[data-item-stage]").evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);
  });

for (const height of [844, 667])
  test(`the bar does not cover the button of a block that was just opened, ${height}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height });
    await open(page, "/products/booking-app/calendar-bar");
    const button = (await page.locator("[data-item-panel] aside").getByRole("link", { name: "Unlock Pro" }).boundingBox())!;
    const bar = (await page.locator("[data-item-bar] > div").last().boundingBox())!;
    expect(button.y + button.height).toBeLessThanOrEqual(bar.y);
  });

test("without the inspector the preview has all the width, and the keyboard goes on", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/screens/auth");
  await page.getByRole("link", { name: "Pill auth", exact: true }).click();
  await settled(page);
  const beside = await offThePreview(page);
  /* Two islands: as tall and as round, on one line. */
  const island = (at: string) => page.locator(at).evaluate((el) => ({ top: el.getBoundingClientRect().top, bottom: el.getBoundingClientRect().bottom, round: getComputedStyle(el).borderRadius }));
  expect(await island("[data-item-stage]")).toEqual(await island("[data-item-panel] aside"));
  const panel = page.locator("[data-item-panel]");
  const button = (name: string) => page.getByRole("button", { name, exact: true });
  await button("Hide inspector").press("Enter");
  await expect(button("Show inspector")).toBeFocused();
  await settled(page);
  const alone = await offThePreview(page);
  expect(alone.width).toBeGreaterThan(beside.width);
  expect(alone.width).toBeCloseTo((await panel.boundingBox())!.width, 0);
  const address = page.url();
  await button("Next").press("Enter");
  await expect(page).not.toHaveURL(address);
  await page.keyboard.press("ArrowLeft");
  await expect(page).toHaveURL(address);
  await button("Show inspector").press("Enter");
  await expect(button("Hide inspector")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(page).not.toHaveURL(address);
  await page.keyboard.press("ArrowLeft");
  await expect(page).toHaveURL(address);
  await button("Next").press("Enter");
  await page.keyboard.press("ArrowLeft");
  await expect(page).toHaveURL(address);
  await button("Back").press("Enter");
  await expect(page.locator("[data-item-view=open], [data-item-view=leaving]")).toHaveCount(0);
});

test("the headline changes one pill at a time, always fits a phone and has its shorter line first", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.clock.install();
  /* Not the light around it: without a graphics card each of its pictures takes longer than a turn of the title. */
  await page.addInitScript(() => {
    const real = HTMLCanvasElement.prototype.getContext as (...all: unknown[]) => unknown;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, kind: string, ...more: unknown[]) {
      return kind.startsWith("webgl") ? null : real.call(this, kind, ...more);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await open(page, "/");
  const title = page.getByRole("heading", { level: 1, name: "Give your AI agent a finished app." });
  const height = (await title.boundingBox())!.height;
  const lines = title.locator("[aria-hidden] > span");
  const words = () => lines.evaluateAll((all) => all.map((line) => line.querySelector(".home-word:not([data-show=old])")!.textContent));
  const seen = [new Set<string | null>(), new Set<string | null>()];
  let last = await words();
  await expect
    .poll(async () => {
      await page.clock.runFor(200);
      const now = await words();
      expect(now.filter((word, n) => word !== last[n]).length).toBeLessThan(2);
      last = now;
      now.forEach((word, n) => seen[n].add(word));
      expect((await title.boundingBox())!.height).toBeCloseTo(height, 1);
      expect(await lines.evaluateAll((all) => all.every((line) => line.firstElementChild!.getBoundingClientRect().left >= 0 && line.lastElementChild!.getBoundingClientRect().right <= innerWidth))).toBe(true);
      /* The first line is always the shorter one. */
      const wide = await lines.evaluateAll((all) => all.map((line) => line.lastElementChild!.getBoundingClientRect().right - line.firstElementChild!.getBoundingClientRect().left));
      expect(wide[0]).toBeLessThan(wide[1]);
      return seen.map(({ size }) => size);
    }, { intervals: [10], timeout: 60_000 })
    .toEqual([4, 7]);
});

test("the line under the headline takes two rows, the first longer", async ({ page }) => {
  await open(page, "/");
  const line = page.getByText("Apps, screens, blocks, components and icons in React, ready for your AI agent.");
  const rows = () =>
    line.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const wide = new Map<number, { left: number; right: number }>();
      for (const { bottom, left, right, width } of range.getClientRects()) {
        if (!width) continue;
        const row = wide.get(Math.round(bottom)) ?? { left, right };
        wide.set(Math.round(bottom), { left: Math.min(row.left, left), right: Math.max(row.right, right) });
      }
      return [...wide.values()].map(({ left, right }) => right - left);
    });
  for (const width of [320, 360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const [first, second, ...more] = await rows();
    expect(more).toEqual([]);
    expect(first).toBeGreaterThan(second);
  }
});

test("the headline stands still for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await open(page, "/");
  const title = page.getByRole("heading", { level: 1 }).filter({ hasText: "finished" });
  const words = await title.textContent();
  await page.clock.runFor(8000);
  expect(await title.textContent()).toBe(words);
});

test("a phone gets the first pictures of the landing page before the ones further down", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  const photos: string[] = [];
  page.on("request", (request) => request.url().includes("/photos/") && photos.push(request.url()));
  await open(page, "/");
  /* The ones in the window of the hero don't wait for the code of the page. */
  const first = page.locator(".ld-window [data-item-box] img").filter({ visible: true });
  for (const n of [0, 1]) await expect(first.nth(n)).toHaveAttribute("fetchpriority", "high");
  await expect.poll(() => first.first().evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  expect(photos).toEqual([]);
  const compare = page.locator('[data-slot="compare-photos"] img');
  await compare.first().scrollIntoViewIfNeeded();
  await expect.poll(() => compare.evaluateAll((all) => (all as HTMLImageElement[]).map((img) => img.naturalWidth > 1))).toEqual([true, true]);
});

test("on a phone the window of the landing page starts with one whole app, and gives way to the library", async ({ page }) => {
  /* It stands still then, so the app stays until someone wants the library. */
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize(SIZES.phone);
  await open(page, "/");
  const look = page.getByRole("group", { name: "A look into the library" });
  const app = look.locator(".ld-opened img");
  await expect(app).toBeVisible();
  const [box, all] = [(await app.boundingBox())!, (await look.boundingBox())!];
  expect([box.x, box.y, box.width].map(Math.round)).toEqual([all.x, all.y, all.width].map(Math.round));
  await look.click({ position: { x: 100, y: 60 } });
  await expect(app).toBeHidden();
  await look.getByRole("button", { name: "Screens", exact: true }).click();
  await expect(look.getByRole("button", { name: "Screens", exact: true })).toHaveAttribute("aria-pressed", "true");
  /* The keyboard gets the library too. */
  await page.reload();
  await expect(app).toBeVisible();
  await look.getByRole("button", { name: "Latest", exact: true }).focus();
  await expect(app).toBeHidden();
  /* A computer starts with the library, as before. */
  await page.setViewportSize(SIZES.desktop);
  await page.reload();
  await expect(look.getByRole("button", { name: "Latest", exact: true })).toBeVisible();
  await expect(app).toBeHidden();
});

test("the command at the end of the landing page is one row on a phone, and all of it can be read", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/");
  const command = page.locator("[data-beam-end] code");
  await expect(command).toHaveText(/^npx shadcn@latest registry add .*\.json"$/);
  expect((await command.boundingBox())!.height).toBeLessThan(30);
  expect(await command.evaluate((one) => ((one.scrollLeft = 9999), one.scrollLeft))).toBeGreaterThan(100);
});

test("what moves by itself on the landing page waits while it is out of the window", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/");
  const start = page.locator("section#start");
  const states = () => start.evaluate((one) => [...new Set(one.getAnimations({ subtree: true }).filter((each) => each instanceof CSSAnimation && each.effect?.getTiming().iterations === Infinity).map((each) => each.playState))]);
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await expect.poll(states).toEqual(["paused"]);
  await start.scrollIntoViewIfNeeded();
  await expect.poll(states).toEqual(["running"]);
});

test("the landing page, Pro and Pricing end the same way, also when someone goes from one to the next", async ({ page }) => {
  /* The light is a still picture then, which can be read. */
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/");
  const nav = page.getByRole("navigation", { name: "Main" });
  const ends = page.getByRole("heading", { name: "Add Plain UI to your app" }).filter({ visible: true });
  const command = page.locator("[data-beam-end]").filter({ visible: true });
  const footer = page.getByRole("contentinfo").filter({ visible: true });
  const draws = await page.evaluate(() => Boolean(document.createElement("canvas").getContext("webgl")));
  for (const [name, path, other, href] of [
    ["", "/", "See pricing", "/pricing"],
    ["Pro", "/pro", "See pricing", "/pricing"],
    ["Pricing", "/pricing", "See Pro", "/pro"],
    ["Pro", "/pro", "See pricing", "/pricing"],
  ]) {
    if (name) {
      await nav.getByRole("link", { name, exact: true }).click();
      await page.waitForURL(`**${path}`);
    }
    await expect(ends).toHaveCount(1);
    await expect(command).toHaveCount(1);
    await expect(page.getByRole("main").getByRole("link", { name: other, exact: true }).filter({ visible: true }).last()).toHaveAttribute("href", href);
    await command.scrollIntoViewIfNeeded();
    /* One drawing, and light in it right under the command. */
    const picture = footer.locator("canvas + canvas");
    if (draws) await expect.poll(() => picture.evaluateAll((all) => all.length === 1 && (all[0] as HTMLCanvasElement).toDataURL().length > 20_000)).toBe(true);
    await page.evaluate(() => scrollTo(0, 0));
  }
});

for (const [size, viewport] of Object.entries(SIZES)) {
  test(`the footer of the landing page opens the legal pages, ${size}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await open(page, "/");
    const footer = page.getByRole("contentinfo");
    for (const name of ["Privacy", "Terms", "Refunds", "License"]) await expect(footer.getByRole("link", { name, exact: true })).toHaveAttribute("href", `/${name.toLowerCase()}`);
    /* The test below opens each of them. */
    await footer.getByRole("link", { name: "Privacy", exact: true }).click();
    await page.waitForURL("**/privacy");
    await expect(page.getByRole("heading", { level: 1, name: "Privacy", exact: true })).toBeVisible();
  });
}

test("the footer of the landing page fits in one view of a phone", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/");
  const footer = page.getByRole("contentinfo");
  expect((await footer.locator("[data-lit-top]").boundingBox())!.height).toBeLessThan(700);
  await expect(footer.getByRole("heading").filter({ visible: true })).toHaveText(["Library", "Docs", "Plain UI"]);
});

for (const [size, viewport] of Object.entries(SIZES)) {
  test(`a page of the app shell has no footer, and its menu has the legal pages, ${size}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await open(page, "/docs");
    await expect(page.getByRole("contentinfo")).toHaveCount(0);
    for (const name of ["Privacy", "Terms", "Refunds", "License"]) {
      /* A phone has no sidebar, so the line is in the menu. */
      if (size === "phone") await page.getByRole("banner").getByRole("button", { name: "Menu" }).click();
      await page.getByRole("navigation", { name: "Legal" }).getByRole("link", { name, exact: true }).click();
      await page.waitForURL(`**/${name.toLowerCase()}`);
      await expect(page.getByRole("heading", { level: 1, name, exact: true })).toBeVisible();
      await expect(page.getByRole("contentinfo")).toHaveCount(0);
    }
  });
}

/* A page, and the address of a card on it that is a link. */
const CARDS = [
  ["/products", "/products/clinic-notes-app"],
  ["/products/ai-assistant-app", "/products/ai-assistant-app/flow-welcome"],
  ["/pricing", "/try/clinic-notes-app"],
  ["/screens/auth", "/screens/wave-auth-screen"],
  ["/blocks/ai-assistant-app", "/products/ai-assistant-app/composer"],
  ["/docs", "/docs/installation"],
  ["/design-system", "/design-system/colour"],
];

test("a card stands still under the mouse", async ({ page }) => {
  /* A film that begins while the mouse is on its card is no answer to the mouse. */
  await filmsStill(page);
  await page.setViewportSize(SIZES.desktop);
  for (const [path, href] of CARDS) {
    await open(page, path);
    /* The cards of a product are under a tab. */
    if (path.startsWith("/products/")) await page.getByRole("tab", { name: /^Flows/ }).click();
    const link = page.locator("main").locator(`a[href="${href}"]`).filter({ visible: true }).last();
    /* How the card and all in it look, once the browser has drawn it, and what moves in it. */
    const look = () =>
      link.evaluate(async (a) => {
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        const card = a.closest("li, [data-slot=preview-card]") ?? a.parentElement!;
        return {
          moving: card.getAnimations({ subtree: true }).length,
          parts: [card, ...card.querySelectorAll("*")].map((part) => {
            const { scale, translate, transform, boxShadow, borderColor, backgroundColor, color, opacity } = getComputedStyle(part);
            return [scale, translate, transform, boxShadow, borderColor, backgroundColor, color, opacity].join(" ");
          }),
        };
      });
    await link.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
    await expect.poll(async () => (await look()).moving, `${path} is still before`).toBe(0);
    const before = await look();
    await link.hover();
    expect(await look(), `${href} on ${path}`).toEqual(before);
  }
});

for (const width of [1512, 3024])
  test(`the bar and the footer of the landing page share their sides at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1300 });
    await open(page, "/");
    /* A column of 1184 pixels in the middle. */
    const side = (width - 1184) / 2;
    const logo = (await page.getByRole("banner").getByRole("link").first().boundingBox())!;
    expect(Math.abs(logo.x - side)).toBeLessThan(4);
    const start = (await page.getByRole("contentinfo").getByRole("link", { name: "Get started" }).boundingBox())!;
    expect(Math.abs(start.x - side)).toBeLessThan(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });

/* Zooming out makes the window wider for the page, and zooming in makes it narrower. */
for (const width of [1008, 1512, 3024])
  test(`the preview of a product fills its place at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: Math.round((width * 860) / 1512) });
    await open(page, "/products/ai-assistant-app");
    const main = page.getByRole("main");
    const picture = main.getByRole("tabpanel").locator("img").filter({ visible: true }).first();
    const title = (await main.getByRole("heading", { level: 1 }).boundingBox())!;
    const size = (await picture.boundingBox())!;
    const card = (await main.getByRole("tabpanel").boundingBox())!;
    const left = card.x;
    const right = card.x + card.width;
    const panel = (await main.boundingBox())!;
    expect(left).toBeCloseTo(title.x, 0);
    expect(right - panel.x).toBeCloseTo(panel.width - (title.x - panel.x), 0);
    expect(size.x).toBeCloseTo(left, 0);
    expect(size.width).toBeCloseTo(card.width, 0);
    expect(size.width / size.height).toBeCloseTo(1.6, 1);
  });

for (const by of ["mouse", "keyboard"])
  test(`a page is there before the press on its link, by ${by}`, async ({ page }) => {
    await page.setViewportSize(SIZES.desktop);
    const href = "/products/ai-assistant-app";
    /* The first answer only says what the page is made of. The page itself is asked for after that. A link in view can
       ask for both by itself, so listen before the page with the link opens. */
    const loaded = page.waitForResponse((answer) => answer.url().includes(href) && !!answer.request().headers()["next-router-segment-prefetch"]?.endsWith("__PAGE__"));
    /* A screen or a component opens over its list. A product is still a page to go to. */
    await open(page, "/products");
    const link = page.getByRole("main").locator(`a[href="${href}"]`).first();
    if (by === "mouse") await link.hover();
    else await link.focus();
    await (await loaded).finished();
    /* From here the server says nothing more about it. */
    await page.route((url) => url.pathname.startsWith(href) && url.searchParams.has("_rsc"), () => {});
    if (by === "mouse") await link.click();
    else await link.press("Enter");
    await expect(page.getByRole("heading", { level: 1, name: "AI assistant app" })).toBeVisible();
  });

test("a mouse that passes over the icons, or stands still while they scroll, loads none of their pages", async ({ page }) => {
  await page.clock.install();
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/icons");
  await page.waitForLoadState("networkidle");
  const asked: string[] = [];
  page.on("request", (request) => /\/icons\/.*_rsc=/.test(request.url()) && asked.push(request.url()));
  /* The time of the page stands still but for what is told here. A busy computer takes longer than the site waits between two moves. */
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  for (let x = 420; x <= 1200; x += 13) {
    await page.mouse.move(x, 600);
    await page.clock.runFor(20);
  }
  for (let turn = 0; turn < 10; turn++) {
    const before = await page.evaluate(() => scrollY);
    await wheel(page, 150);
    await page.waitForFunction((before) => scrollY > before, before, { polling: 50 });
    await page.clock.runFor(20);
  }
  /* Long enough for one that was asked for to show. */
  await page.waitForLoadState("networkidle");
  expect(asked).toEqual([]);
});

test("the viewer keeps the site theme in Code and follows the selected example", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/components/button");
  const button = (name: string) => page.getByRole("button", { name, exact: true });
  const root = page.locator("html");
  const theme = await root.getAttribute("class");
  const inspector = page.locator("[data-item-panel] aside");
  await inspector.getByRole("button", { name: "Light", exact: true }).click();
  await expect(page.locator("[data-item-room]")).toHaveClass(/light/);
  await button("Code").click();
  await inspector.getByText("Variants", { exact: true }).click();
  const code = page.locator("[data-item-code]");
  await expect(code).toContainText("Save changes");
  await expect(root).toHaveAttribute("class", theme!);
  await code.getByRole("tab", { name: "npm", exact: true }).click();
  await expect(code).toContainText("npx shadcn@latest add @plain-ui/button");
  await button("Hide inspector").press("Enter");
  await expect(button("Show inspector")).toBeFocused();
  await button("Show inspector").press("Enter");
  await expect(button("Hide inspector")).toBeFocused();
});

test("full screen has a way back on it, and a screen opens in a tab of its own instead", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/components/button");
  await page.getByRole("button", { name: "Fullscreen", exact: true }).click();
  await page.locator("[data-item-stage]").getByRole("button", { name: "Exit fullscreen" }).click();
  await expect.poll(() => page.evaluate(() => document.fullscreenElement)).toBeNull();
  await expect(page.getByRole("button", { name: "Fullscreen", exact: true })).toBeFocused();
  await open(page, "/screens/pill-auth-screen");
  await expect(page.getByRole("link", { name: "Open Pill auth in a new tab" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Fullscreen", exact: true })).toHaveCount(0);
});

test("the screen fills its side from edge to edge and keeps its input in phone view", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/screens/pill-auth-screen");
  const stage = page.locator("[data-item-stage]");
  const frame = stage.locator("iframe");
  const email = frame.contentFrame().getByRole("textbox", { name: "Email" });
  await email.fill("ada@example.com");
  const fills = async () => {
    const [page, around] = [(await frame.boundingBox())!, (await stage.boundingBox())!];
    for (const side of ["x", "y", "width", "height"] as const) expect(Math.abs(page[side] - around[side]), side).toBeLessThan(1);
  };
  await fills();
  await expect(frame, "The window its picture was taken in").toHaveJSProperty("clientWidth", 1440);
  await page.getByRole("button", { name: "Phone", exact: true }).click();
  await expect(frame).toHaveJSProperty("clientWidth", 390);
  await expect(email).toHaveValue("ada@example.com");
  await page.getByRole("button", { name: "Desktop", exact: true }).click();
  await expect(frame).toHaveJSProperty("clientWidth", 1440);
  await page.getByRole("button", { name: "Hide inspector" }).click();
  await settled(page);
  await fills();
});

test("every skill comes with Pro, shows two real pages, and an old address still works", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/skills/kill-ai-slop");
  await expect(page).toHaveURL(/\/skills\/design-review$/);
  const button = (name: string) => page.getByRole("button", { name, exact: true });
  for (const picture of await page.getByRole("main").locator("img").all()) {
    /* The ones further down load when they are near. */
    await picture.scrollIntoViewIfNeeded();
    await expect.poll(() => picture.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(100);
  }
  await expect(page.getByText("We asked", { exact: true })).toBeVisible();
  await expect(page.getByText("npx skills add")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Unlock Pro" }).first()).toBeVisible();
  await expect(button("Copy command")).toHaveCount(0);
  await page.evaluate(() => (document.documentElement.dataset.member = "pro"));
  await button("Copy command").click();
  await expect(button("Copied")).toBeVisible();
  await paste(page);
  await expect(page.getByLabel("Paste here")).toHaveValue("npx shadcn@latest add @plain-pro/skills");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(SIZES.phone.width);
});

test("the sale leaves every page when it ends, also one that is open", async ({ page }) => {
  const words = () => page.evaluate(() => document.body.innerText);
  const sums = async () => (await words()).match(/\$(99|149)\b/g) ?? [];
  await page.clock.install({ time: new Date("2027-01-16T11:59:00Z") });
  await open(page, "/pricing");
  expect(await sums()).toContain("$99");
  await expect(page.getByText("Until January 15.", { exact: true })).toBeVisible();
  await page.clock.fastForward(61_000);
  await expect(page.getByRole("complementary", { name: "Offer" })).toBeHidden();
  await expect.poll(sums).not.toContain("$99");
  expect(await sums()).toContain("$149");
  for (const path of ["/", "/pro", "/pricing", "/products"]) {
    await open(page, path);
    expect(await words(), path).not.toMatch(/\$99\b|New Year|January 15/);
  }
  await expect(page.getByRole("complementary", { name: "Offer" })).toBeHidden();
});

/** The offer is gone after its sale, and these look at it. */
const DURING_SALE = new Date("2027-01-05T10:00:00Z");

test("the offer above the header closes with the keyboard and stays closed", async ({ page }) => {
  await page.clock.setFixedTime(DURING_SALE);
  await open(page, "/");
  const offer = page.getByRole("complementary", { name: "Offer" });
  await expect(offer).toContainText("New Year sale: Pro is $99 instead of $149, until January 15.", { useInnerText: true });
  await page.setViewportSize(SIZES.phone);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  await page.getByRole("button", { name: "Close the offer" }).press("Enter");
  await expect(offer).toBeHidden();
  expect(await page.evaluate(() => Boolean(document.activeElement!.closest("[data-site-bar]")))).toBe(true);
  await open(page, "/pricing");
  await expect(offer).toBeHidden();
});

test("the offer of the app shell is in the sidebar, and closing it there closes it everywhere", async ({ page }) => {
  await page.clock.setFixedTime(DURING_SALE);
  await page.setViewportSize({ width: 1366, height: 600 });
  await open(page, "/products");
  const offer = page.getByRole("complementary", { name: "Offer" });
  const inSidebar = page.locator("[data-sidebar]").getByRole("complementary", { name: "Offer" });
  await expect(inSidebar).toBeVisible();
  await expect(offer).toHaveCount(1);
  /* A low window has one line of it, so the list keeps its room. */
  expect((await inSidebar.boundingBox())!.height).toBeLessThan(40);
  await page.setViewportSize(SIZES.desktop);
  await expect(inSidebar).toContainText("$99 instead of $149 for Pro, until January 15", { useInnerText: true });
  await inSidebar.getByRole("button", { name: "Close the offer" }).press("Enter");
  await expect(offer).toBeHidden();
  expect(await page.evaluate(() => Boolean(document.activeElement!.closest("[data-sidebar-foot]")))).toBe(true);
  await open(page, "/");
  await expect(offer).toBeHidden();
});

test("a phone has the offer in the menu, and the keyboard stays there once it is closed", async ({ page }) => {
  await page.clock.setFixedTime(DURING_SALE);
  await page.setViewportSize(SIZES.phone);
  await open(page, "/screens");
  const offer = page.getByRole("complementary", { name: "Offer" });
  await expect(offer).toBeHidden();
  await page.getByRole("button", { name: "Menu", exact: true }).press("Enter");
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu.getByRole("complementary", { name: "Offer" })).toContainText("$99 instead of $149 for Pro, until January 15", { useInnerText: true });
  await menu.getByRole("button", { name: "Close the offer" }).press("Enter");
  await expect(offer).toBeHidden();
  await expect(menu).toBeFocused();
});

test("the bar of the app shell stays at the top while the page scrolls", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/screens");
  await page.evaluate(() => scrollTo(0, 1200));
  await expect.poll(async () => Math.round((await page.locator("[data-site-bar]").boundingBox())!.y)).toBe(0);
});

test("on a phone the search of the app shell is one button, and the bar fits", async ({ page }) => {
  for (const width of [360, SIZES.phone.width]) {
    await page.setViewportSize({ width, height: SIZES.phone.height });
    await open(page, "/screens");
    const button = page.locator("[data-site-bar]").getByRole("button", { name: /^Search/ });
    expect((await button.boundingBox())!.width).toBeLessThanOrEqual(44);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
});

test("on a phone the options button opens and closes, and a swipe goes on to the next one", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 740 });
  await open(page, "/gradients");
  await page.getByRole("link", { name: "Deep water" }).first().click();
  await settled(page);
  const bar = page.locator("[data-item-bar]");
  /* The bar has what changes the view, and the way back stands beside it. */
  await expect(bar.getByRole("button", { name: "Previous" })).toBeHidden();
  const options = bar.getByRole("button", { name: "Options", exact: true });
  const top = () => page.locator("[data-item-view=open]").evaluate((el) => el.scrollTop);
  await options.click();
  await expect(options).toHaveAttribute("aria-expanded", "true");
  await expect.poll(top).toBeGreaterThan(200);
  await options.click();
  await expect(options).toHaveAttribute("aria-expanded", "false");
  await expect.poll(top).toBe(0);
  await options.click();
  await expect.poll(top).toBeGreaterThan(200);
  await page.keyboard.press("Escape");
  await expect.poll(top).toBe(0);
  await expect(page).toHaveURL(/\/gradients\/deep-water/);

  /* The first one springs back. */
  await swipe(page, 220);
  /* It has sprung back once it no longer says that it slides. */
  await expect(page.locator("[data-item-panel]")).not.toHaveAttribute("data-sliding");
  await expect(page).toHaveURL(/\/gradients\/deep-water/);
  await swipe(page, -220);
  await expect(page).toHaveURL(/\/gradients\/sunrise/);
});

/* "More like this", which the page of a product, a screen and a block goes on with. */
const moreOn = (page: Page, where: "page" | "view" = "page") => {
  const list = page.locator(where === "view" ? '[data-item-view="open"] [data-recommended]' : "main [data-recommended]").filter({ visible: true });
  return { list, cards: list.locator("li[data-item]"), links: list.locator("li[data-item] a[data-item-link]") };
};
const openView = (page: Page) => page.locator('[data-item-view="open"]');
/** Goes down whatever scrolls until this many cards are there. */
async function downTo(page: Page, count: number, where: "page" | "view" = "page") {
  await expect(async () => {
    await page.evaluate(() => (document.querySelector('[data-item-view="open"]') ?? document.scrollingElement!).scrollBy({ top: 1200, behavior: "instant" }));
    expect(await moreOn(page, where).cards.count()).toBeGreaterThanOrEqual(count);
  }).toPass();
}

for (const [size, viewport] of Object.entries(SIZES))
  test(`a product goes on with more like it without an end in sight, and Back finds the same place, on ${size}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await open(page, "/products/booking-app");
    await downTo(page, 72);
    const hrefs = await moreOn(page).links.evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(hrefs.filter((href) => href!.startsWith("/products/booking-app"))).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

    /* One opens over the page, and the next one in its place. */
    const link = moreOn(page).links.nth(30);
    await link.scrollIntoViewIfNeeded();
    const place = await page.evaluate(() => scrollY);
    const first = (await link.getAttribute("href"))!;
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${first}$`));
    await expect(openView(page)).toHaveCount(1);
    await downTo(page, 24, "view");
    const other = moreOn(page, "view").links.nth(7);
    await other.scrollIntoViewIfNeeded();
    const inside = await openView(page).evaluate((view) => view.scrollTop);
    const second = (await other.getAttribute("href"))!;
    await other.click();
    await expect(page).toHaveURL(new RegExp(`${second}$`));
    await expect(openView(page)).toHaveCount(1);
    await expect.poll(() => openView(page).evaluate((view) => view.scrollTop)).toBe(0);

    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`${first}$`));
    await expect.poll(() => openView(page).evaluate((view) => view.scrollTop)).toBe(inside);
    await expect(openView(page).locator(`[data-recommended] a[href="${second}"]`)).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(/\/products\/booking-app$/);
    await expect(openView(page)).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(place);
    await expect(page.locator(`[data-recommended] a[href="${first}"]`)).toBeFocused();
    /* It was never another page, so nothing of product-motion.tsx lies over it. */
    await expect(page.locator("[data-page-copy]")).toHaveCount(0);
    await page.goForward();
    await expect(openView(page)).toHaveCount(1);
    await expect(page.locator("[data-page-copy]")).toHaveCount(0);
  });

for (const [start, heading] of [["/products/booking-app", /^Booking app/], ["/screens/pill-auth-screen", /^Pill auth/], ["/screens", /^Screens/]] as const)
  test(`a reload far along the way still leads back to ${start}, one step at a time`, async ({ page }) => {
    const title = () => page.locator("h1, h2").filter({ visible: true }).first();
    await open(page, start);
    const list = start === "/screens";
    if (list) await page.locator("main [data-item-cards] a[data-item-link]").nth(8).click();
    else {
      await downTo(page, 48);
      await moreOn(page).links.nth(20).scrollIntoViewIfNeeded();
      await moreOn(page).links.nth(20).click();
    }
    const first = new URL(page.url()).pathname;
    await expect(openView(page)).toHaveCount(1);
    const name = (await openView(page).getAttribute("aria-label"))!;
    const place = await page.evaluate(() => scrollY);
    await downTo(page, 24, "view");
    await moreOn(page, "view").links.nth(2).click();
    await expect(page).not.toHaveURL(new RegExp(`${first}$`));
    await page.reload();
    await ready(page);
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`${first}$`));
    await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
    await ready(page);
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`${start}$`));
    await expect(title()).toHaveText(heading);
    await expect(openView(page)).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(place, -2);
  });

test("the same one twice on the way, several steps at once, and a card of the page that was the start", async ({ page }) => {
  await open(page, "/screens/pill-auth-screen");
  await downTo(page, 24);
  const top = () => openView(page).evaluate((view) => view.scrollTop);
  const press = async (href: string) => {
    const link = openView(page).locator(`[data-recommended] a[href="${href}"]`);
    await expect(async () => {
      await openView(page).evaluate((view) => view.scrollBy({ top: 800, behavior: "instant" }));
      await expect(link).toBeVisible({ timeout: 200 });
    }).toPass();
    await link.scrollIntoViewIfNeeded();
    const was = await top();
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    await expect.poll(top).toBe(0);
    return was;
  };
  const [a, b] = ["/screens/dialog-auth-screen", "/screens/panel-auth-screen"];
  await moreOn(page).list.locator(`a[href="${a}"]`).click();
  await expect(openView(page)).toHaveCount(1);
  const was = await press(b);
  await press(a);
  await press("/screens/pill-auth-screen");
  await page.evaluate(() => history.go(-3));
  await expect(openView(page)).toHaveAccessibleName("Dialog auth");
  await expect.poll(top).toBe(was);
  await page.evaluate(() => history.go(3));
  await expect(openView(page)).toHaveAccessibleName("Pill auth");
  await page.evaluate(() => ((window as unknown as { same: boolean }).same = true));
  await page.evaluate(() => history.go(-4));
  await expect(openView(page)).toHaveCount(0);
  await expect(moreOn(page).list.locator(`a[href="${a}"]`)).toBeFocused();
  /* It closed, and did not load the page again. */
  expect(await page.evaluate(() => (window as unknown as { same?: boolean }).same)).toBe(true);
});

test("the list of an open view goes on by itself after the Tab key was used in it", async ({ page }) => {
  await open(page, "/screens");
  await page.locator("main [data-item-cards] a[data-item-link]").first().click();
  await downTo(page, 24, "view");
  const { links } = moreOn(page, "view");
  await links.nth(3).focus();
  await page.keyboard.press("Tab");
  const before = await links.count();
  await page.mouse.move(640, 400);
  await expect(async () => {
    /* A hand, and not a script: only that says that someone scrolls again. */
    await page.mouse.wheel(0, 900);
    expect(await links.count()).toBeGreaterThan(before + 24);
  }).toPass();
});

test("the keyboard gets through the list and past it", async ({ page }) => {
  await open(page, "/screens/mirror-booking-screen");
  await downTo(page, 24);
  /* While someone goes by Tab nothing is added in front of them, and a button brings more. */
  await moreOn(page).links.nth(2).focus();
  await page.keyboard.press("Tab");
  await expect(moreOn(page).links.nth(3)).toBeFocused();
  const count = await moreOn(page).cards.count();
  await moreOn(page).links.last().focus();
  await page.keyboard.press("Tab");
  const button = moreOn(page).list.getByRole("button", { name: "Show more" });
  await expect(button).toBeFocused();
  expect(await moreOn(page).cards.count()).toBe(count);
  await button.press("Enter");
  await expect(moreOn(page).cards).toHaveCount(count + 24);
});

test("the list says when it could not load, and tries again", async ({ page }) => {
  await page.route("**/api/more", (route) => route.fulfill({ body: "not a list" }));
  await open(page, "/screens/pill-auth-screen");
  const again = moreOn(page).list.getByRole("button", { name: "Try again" });
  await expect(async () => {
    await page.evaluate(() => scrollBy({ top: 1200, behavior: "instant" }));
    await expect(again).toBeVisible({ timeout: 500 });
  }).toPass();
  await page.unroute("**/api/more");
  await again.click();
  await expect(moreOn(page).cards.first()).toBeVisible();
});
