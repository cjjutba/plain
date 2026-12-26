import { readFileSync } from "node:fs";

import type { Locator, Page } from "@playwright/test";

import { SIZES, expect, open, ready, settled, test } from "./test";

/* What people come to the site for: to find a part and copy its command. */

test.describe("desktop", () => {
  test.use({ viewport: SIZES.desktop });

  test("the links at the top open their pages", async ({ page }) => {
    await open(page, "/");
    const nav = page.getByRole("navigation", { name: "Main" });
    const library = nav.getByRole("button", { name: "Library" });
    const names = { listed: ["Products", "Screens", "Blocks", "Components", "Icons", "Skills"], bar: ["Pro", "Pricing", "Docs"] };
    /* A link in the library has its count after its name. */
    const linkTo = (name: string) => nav.getByRole("link", names.bar.includes(name) ? { name, exact: true } : { name: new RegExp(`^${name}`) });
    await library.click();
    for (const name of [...names.listed, ...names.bar]) await expect(linkTo(name)).toHaveAttribute("href", `/${name.toLowerCase()}`);
    /* open.spec.ts opens the page of each. */
    await page.keyboard.press("Escape");
    for (const name of ["Components", "Pricing", "Docs"]) {
      const listed = names.listed.includes(name);
      if (listed) await library.click();
      const link = linkTo(name);
      const href = (await link.getAttribute("href"))!;
      await link.click();
      await page.waitForURL(`**${href}`);
      await expect(page.getByRole("heading", { level: 1 }).filter({ visible: true })).toHaveCount(1);
      await expect(library).toHaveAttribute("aria-expanded", "false");
      if (listed) await expect(library).toHaveAttribute("aria-current", "true");
      else await expect(library).not.toHaveAttribute("aria-current");
    }
    await page.goBack();
    await page.waitForURL("**/pricing");
  });

  /* Resting on a card loads its page ahead. The copy on Cloudflare asks for that in a way of its own, so test-site.yml runs this there too. */
  const LISTS = { "/products": "/products/", "/screens": "/screens/", "/blocks": "/products/", "/components": "/components/", "/icons": "/icons/" };
  for (const [list, pages] of Object.entries(LISTS)) {
    test(`a click opens the card that the mouse rested on, on ${list}`, async ({ page }) => {
      const asked = new Set<string>();
      page.on("request", (request) => {
        const { pathname, searchParams } = new URL(request.url());
        /* The files of a page start with its address. */
        if (searchParams.has("_rsc")) asked.add(pathname);
      });
      /* The copy also asks the live demos if they are open, which is another site and no part of this. */
      await page.route("**/open.json", (route) => route.fulfill({ json: {}, headers: { "Access-Control-Allow-Origin": "*" } }));
      await open(page, list);
      const title = page.getByRole("heading", { level: 1 }).filter({ visible: true });
      const name = (await title.textContent())!;
      for (const nth of [1, 2]) {
        const card = page.getByRole("main").locator(`a[href^="${pages}"]`).filter({ visible: true }).nth(nth);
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

  test("the skills page shows a page before and with the skills, by keyboard and by mouse", async ({ page }) => {
    await open(page, "/skills");
    const slider = page.getByRole("slider", { name: "Show more of the page before or after" });
    await slider.focus();
    await page.keyboard.press("End");
    await expect(slider).toHaveValue("100");
    await expect(page.getByRole("main").getByText("With skills", { exact: true }).first()).toHaveCSS("opacity", "0");
    const box = (await slider.boundingBox())!;
    await page.mouse.click(box.x + box.width * 0.1, box.y + 40);
    await expect.poll(async () => Number(await slider.inputValue())).toBeLessThan(20);
    await expect(page.getByRole("main").getByRole("link", { name: "Unlock Pro" })).toHaveAttribute("href", "/pricing");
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
    await open(page, "/pricing");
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
    await open(page, "/pricing");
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

  test("the bar moves with the page, settles when it is left half way, and stays while it is used", async ({ page }) => {
    await open(page, "/pricing");
    const bar = page.getByRole("banner");
    const nav = page.getByRole("navigation", { name: "Main" });
    const top = () => bar.evaluate((el) => Math.round(el.getBoundingClientRect().top));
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
    await expect.poll(top).toBe(-64);
    expect(await after(-40)).toBe(-24);
    await expect.poll(top).toBe(0);
    expect(await after(20)).toBe(-20);
    await expect.poll(top).toBe(0);

    /* A finger that rests on the page holds the bar where it is. */
    const finger = (type: string, length: number) =>
      page.evaluate(([type, length]) => dispatchEvent(Object.assign(new Event(type as string), { touches: { length } })), [type, length]);
    await finger("touchstart", 1);
    expect(await after(40)).toBe(-40);
    await page.waitForFunction(() => new Promise((done) => setTimeout(() => done(true), 300)));
    expect(await top()).toBe(-40);
    await finger("touchend", 0);
    await expect.poll(top).toBe(-64);

    /* Tab into it brings it back too. */
    await nav.getByRole("link", { name: "Docs" }).focus();
    await expect(bar).toBeInViewport({ ratio: 1 });

    await nav.getByRole("button", { name: "Library" }).click();
    const before = await page.evaluate(() => scrollY);
    await page.mouse.move(1200, 600);
    await page.mouse.wheel(0, 300);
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

  test("the bar stays beside a sidebar, and leaves there on a phone", async ({ page }) => {
    await open(page, "/components/button");
    const bar = page.getByRole("banner");
    const down = async () => {
      const before = await page.evaluate(() => scrollY);
      await page.mouse.move(330, 500);
      await page.mouse.wheel(0, 380);
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(before + 380);
    };
    await down();
    await down();
    await settled(page);
    await expect(bar).toBeInViewport({ ratio: 1 });

    await page.setViewportSize(SIZES.phone);
    await down();
    await expect(bar).not.toBeInViewport();
    /* Back on a computer the next scroll brings it back. */
    await page.setViewportSize(SIZES.desktop);
    await down();
    await expect(bar).toBeInViewport({ ratio: 1 });
  });

  test("the library closes with a press beside it and when the page changes", async ({ page }) => {
    await open(page, "/pricing");
    const nav = page.getByRole("navigation", { name: "Main" });
    const library = nav.getByRole("button", { name: "Library" });
    const list = nav.getByRole("list", { name: "Library" });
    await library.click();
    await expect(list).toBeVisible();
    await page.mouse.click(8, 400);
    await expect(list).toBeHidden();

    await nav.getByRole("link", { name: "Docs" }).click();
    await page.waitForURL("**/docs");
    await library.click();
    await expect(list).toBeVisible();
    await page.goBack();
    await page.waitForURL("**/pricing");
    await expect(list).toBeHidden();
    /* It stays closed on the page it was open on. */
    await page.goForward();
    await page.waitForURL("**/docs");
    await expect(library).toHaveAttribute("aria-expanded", "false");
    await library.click();
    await library.click();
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
    const flow = search.getByRole("option", { name: /^Onboarding Pro AI assistant app/ });
    await expect(flow).toBeVisible();
    /* The free ones are there too, without a badge. */
    await expect(search.getByRole("option", { name: "Onboarding", exact: true }).first()).toBeVisible();
    await flow.click();
    await page.waitForURL("**/products/ai-assistant-app/flow-welcome");
    await expect(page.getByRole("heading", { level: 1, name: /Onboarding/ })).toBeVisible();
  });

  test("the arrows walk the pictures by row and along them, and never leave the words", async ({ page }) => {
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

  test("closing the search puts the focus back, and signs alone change nothing", async ({ page }) => {
    await open(page, "/");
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
    const state = page.getByRole("region", { name: "Pages and states" }).locator("[aria-pressed=true]");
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
    await search.getByRole("option", { name: /^Popup membership Pro Payment failed/ }).click();
    await page.waitForURL("**/screens/popup-membership-screen?view=*");
    await expect(page.getByRole("button", { name: "Payment failed" })).toHaveAttribute("aria-pressed", "true");
  });

  test("what was opened and searched for last is in the search until it is cleared", async ({ page }) => {
    await open(page, "/components/button");
    await open(page, "/icons/bell");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search" });
    const recent = search.getByRole("group", { name: "Recent" });
    await expect(recent.getByRole("option")).toHaveText(["Bell", "Button"]);
    await page.keyboard.type("snackbar");
    await expect(search.getByRole("option", { name: /^Toast/ }).first()).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Enter");
    await page.waitForURL("**/components/toast");
    await page.keyboard.press("ControlOrMeta+k");
    await expect(recent.getByRole("option")).toHaveText(["Toast", "snackbar", "Bell", "Button"]);
    await recent.getByRole("option", { name: "snackbar" }).click();
    await expect(search.getByRole("combobox")).toHaveValue("snackbar");
    await search.getByRole("button", { name: "Clear the search" }).click();
    await search.getByRole("button", { name: /^Clear recent/ }).click();
    await expect(recent).toHaveCount(0);
    await expect(search.getByRole("combobox")).toBeFocused();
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
    const price = page.getByRole("main").getByRole("group", { name: "Price" });
    await price.getByRole("link", { name: "Pro" }).click();
    await expect(card).toBeHidden();
    await price.getByRole("link", { name: "Pro" }).click();
    await card.click();
    await page.waitForURL("**/screens/pastel-calendar-screen");
    await page.goBack();
    await page.waitForURL("**/screens?q=calnedar");
    await expect(card).toBeVisible();
    await matches.getByRole("button", { name: /^Clear/ }).click();
    await expect(page).toHaveURL(/\/screens$/);
    await expect(page.getByRole("region", { name: "Every screen" })).toBeVisible();
  });

  test("the products page shows only products, and a picture opens its product", async ({ page }) => {
    await open(page, "/products");
    const cards = page.getByRole("main").getByRole("link").filter({ has: page.locator("img") });
    const { products }: { products: { title: string }[] } = JSON.parse(readFileSync("content/pro/catalogue.json", "utf8"));
    /* The page has an order of its own, so the pictures beside each other differ. */
    await expect(cards).toHaveCount(products.length);
    /* Each one says that it is Pro, and some that they are new. */
    expect((await cards.allInnerTexts()).map((text) => text.split(/\s+/).join(" ").replace(/ New$/, "")).sort()).toEqual(products.map((product) => `${product.title} Pro`).sort());
    await expect(page.getByRole("main").getByText(`Explore ${products.length} apps`)).toBeVisible();
    await expect(page.getByRole("main").getByRole("link", { name: "Unlock Pro" })).toHaveAttribute("href", "/pricing");
    await cards.first().press("Enter");
    await page.waitForURL("**/products/ai-assistant-app");
    await expect(page.getByRole("heading", { level: 1, name: /AI assistant app/ })).toBeVisible();
  });

  test("a product is new for 14 days, and nothing says so after that", async ({ page }) => {
    const main = page.getByRole("main");
    const tab = main.getByRole("button", { name: "New", exact: true });
    const badge = main.locator(".new-badge");
    await page.clock.setFixedTime("2027-01-09T09:23Z");
    await open(page, "/products");
    await tab.press("Enter");
    await expect(main.getByRole("listitem").filter({ hasText: "Booking app" })).toBeVisible();
    /* It lies on the picture, and a press on it opens the product too. */
    await badge.first().click();
    await page.waitForURL("**/products/booking-app");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(/Pro\s*New$/);
    await page.clock.setFixedTime("2027-01-09T09:25Z");
    await open(page, "/products/booking-app");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(/Pro\s*$/);
    /* An old link to the tab brings all of them. */
    await open(page, "/products?show=new");
    await expect(main.getByRole("link", { name: /^AI assistant app/ })).toBeVisible();
    await expect(tab).toHaveCount(0);
    await expect(badge).toHaveCount(0);
  });

  test("the products page narrows and sorts, and Back brings the same list", async ({ page }) => {
    await open(page, "/products");
    const main = page.getByRole("main");
    const cards = main.getByRole("link").filter({ has: page.locator("img") });
    const kind = main.getByRole("button", { name: /^Kind of app/ });
    const sort = main.getByRole("button", { name: /^Sort/ });
    const all = await cards.count();
    /* By keyboard, and Escape changes nothing. */
    await kind.press("Enter");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Escape");
    await expect(kind).toBeFocused();
    await expect(cards).toHaveCount(all);
    await kind.press("Enter");
    await page.getByRole("menuitemradio", { name: "Money" }).press("Enter");
    await expect(kind).toBeFocused();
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
    await expect(page.getByRole("dialog", { name: /^Checkout/ })).toBeVisible();
    await page.goBack();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(tab(/^Screens/)).toHaveAttribute("aria-selected", "true");
    /* The first tab has the bare address. */
    await tab(/^Preview/).click();
    await expect(page).toHaveURL(/\/products\/ai-assistant-app$/);
    await page.reload();
    await ready(page);
    await expect(tab(/^Preview/)).toHaveAttribute("aria-selected", "true");
  });

  test("a card of a product opens in a dialog with an address, and the arrow keys go through the others", async ({ page }) => {
    await open(page, "/products/ai-assistant-app#flows");
    const cards = page.getByRole("tabpanel", { name: /^Flows/ }).getByRole("link");
    /* The name without its Pro badge. */
    const [first, second] = (await cards.allInnerTexts()).map((text) => text.split("\n")[0]);
    await cards.first().press("Enter");
    await expect(page.getByRole("dialog", { name: first })).toBeFocused();
    const address = page.url();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("dialog", { name: second })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page).toHaveURL(/#flows$/);
    /* Back to the card of the one that was looked at last. */
    await expect(cards.nth(1)).toBeFocused();
    /* The same address, opened on its own, is a page. */
    await open(page, address);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1, name: first })).toBeVisible();
  });

  test("a card grows into its preview and the preview goes back into its card, also after the arrow keys and halfway", async ({ page }) => {
    await open(page, "/products/ai-assistant-app#flows");
    const cards = page.getByRole("tabpanel", { name: /^Flows/ }).getByRole("link");
    const dialog = page.getByRole("dialog");
    await cards.first().click();
    await expect(dialog.getByRole("link", { name: "View preview" })).toHaveAttribute("target", "_blank");
    await expect(dialog.getByRole("button", { name: "Close" })).toHaveCount(0);
    await expect(dialog.getByText("Made of")).toHaveCount(0);

    /* Where the preview is in each frame until it is gone. */
    const watch = () =>
      page.evaluate(() => {
        const seen: DOMRect[] = [];
        const look = () => {
          const now = document.querySelector("[role=dialog] [data-preview]");
          if (!now) return Object.assign(window, { last: seen.at(-1) });
          seen.push(now.getBoundingClientRect());
          requestAnimationFrame(look);
        };
        look();
      });
    /* Far enough that the card is under the window. */
    for (let step = 0; step < 20; step++) await dialog.press("ArrowRight");
    await expect(dialog.getByText(/^21 of/)).toBeVisible();
    await watch();
    await dialog.getByRole("button", { name: "Back" }).click();
    /* A second Escape while it closes doesn't leave the product. */
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(page).toHaveURL(/#flows$/);
    await expect(cards.nth(20)).toBeFocused();
    await expect(cards.nth(20)).toBeInViewport();
    const picture = (await cards.nth(20).locator("> span").first().boundingBox())!;
    const last = await page.evaluate(() => (window as unknown as { last: DOMRect }).last);
    expect(Math.abs(last.x - picture.x) + Math.abs(last.y - picture.y)).toBeLessThan(24);

    /* Pressed again while it closes, it turns around. */
    await cards.nth(20).click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(/#flows$/);
    await cards.nth(19).click();
    await expect(dialog.getByText(/^20 of/)).toBeVisible();
    /* A press beside the preview closes it. */
    await dialog.locator("[data-beside]").click({ position: { x: 4, y: 40 } });
    await expect(dialog).toHaveCount(0);
    await expect(cards.nth(19)).toBeFocused();
    /* Nothing is left out of its card. */
    await expect(page.locator('[style*="visibility"]')).toHaveCount(0);
  });

  test("the pictures of a product can be clicked through like the app, at both sizes", async ({ page }) => {
    /* Every product shows its video on its page, so its pictures are behind "View preview". */
    const through = async (inside: Locator) => {
      const now = inside.getByRole("status");
      const first = (await now.textContent())!;
      const links = inside.getByRole("group", { name: "Links on this page" }).filter({ visible: true });
      await links.getByRole("button", { name: "Open Payments", exact: true }).first().click();
      await expect(now).toHaveText("Payments");
      await inside.getByRole("button", { name: "Back to the page before" }).click();
      await expect(now).toHaveText(first);
    };
    await open(page, "/try/payments-app");
    const main = page.getByRole("main");
    await through(main);
    await page.getByRole("radio", { name: "Phone" }).click();
    await expect(main.getByRole("img", { name: /^Payments app, .+, on a phone$/ })).toBeVisible();
    await through(main);
  });

  test("the tabs of a product share one row with View preview, which ends at the right edge", async ({ page }) => {
    await open(page, "/products/booking-app");
    const tabs = page.getByRole("tab");
    const preview = page.getByRole("link", { name: "View preview" });
    const boxOf = async (part: Locator) => (await part.boundingBox())!;
    for (const width of [360, 768, 980, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      const [row, button, card] = [await boxOf(tabs.first()), await boxOf(preview), await boxOf(page.getByRole("tabpanel", { name: "Preview" }))];
      expect(Math.round(row.y + row.height / 2)).toBe(Math.round(button.y + button.height / 2));
      expect(Math.round(button.x + button.width)).toBe(Math.round(card.x + card.width));
      /* On a phone the last name is behind the buttons until someone scrolls to it. */
      await tabs.last().click();
      await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
      await expect.poll(async () => { const last = await boxOf(tabs.last()); return last.x + last.width <= (await boxOf(preview)).x; }).toBe(true);
      await tabs.first().click();
    }
  });

  test("the video of a product plays, and its icon shows only for the mouse, the keyboard and a press", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page, "/products/ai-assistant-app");
    const preview = page.getByRole("tabpanel", { name: "Preview" });
    const video = preview.locator("video");
    const plays = () => video.evaluate((one: HTMLVideoElement) => !one.paused && one.currentTime > 0);
    await expect(preview.getByRole("img", { name: "A look around the AI assistant app" })).toBeVisible();
    /* Not every browser that runs the tests can play this kind of file. The still stays there. */
    if (!(await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.640032"')))) return;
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

  test("the video of a product waits for a press for less motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, "/products/ai-assistant-app");
    const preview = page.getByRole("tabpanel", { name: "Preview" });
    if (!(await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.640032"')))) return;
    const video = preview.locator("video");
    await expect(video).not.toHaveAttribute("src");
    await expect(preview.getByRole("button", { name: "Play the video" }).locator("span")).toHaveCSS("opacity", "1");
    await preview.getByRole("button", { name: "Play the video" }).click();
    await expect.poll(() => video.evaluate((one: HTMLVideoElement) => !one.paused && one.currentTime > 0)).toBe(true);
  });

  test("a page of a product with no links on it has a button to the next one", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, "/try/product-analytics-app");
    const now = page.getByRole("main").getByRole("status");
    const first = await now.textContent();
    await page.getByRole("button", { name: "Go to the next page" }).click();
    await expect(now).not.toHaveText(first!);
    await page.getByRole("button", { name: "Back to the page before" }).click();
    await expect(now).toHaveText(first!);
  });

  test("the page of a product leads to more like it", async ({ page }) => {
    await open(page, "/products/business-account-app");
    const more = page.getByRole("region", { name: "More products" }).getByRole("link");
    await expect(more).toHaveCount(6);
    await more.first().click();
    await page.waitForURL("**/products/payments-app");
    await expect(page.getByRole("heading", { level: 1, name: /Payments app/ })).toBeVisible();
  });

  test("View preview opens a product in a new tab, and its page stays", async ({ page: from, context }) => {
    await open(from, "/products/ai-assistant-app");
    const opened = context.waitForEvent("page");
    await from.getByRole("link", { name: "View preview" }).press("Enter");
    const page = await opened;
    await page.waitForURL("**/try/ai-assistant-app");
    await ready(page);
    expect(new URL(from.url()).pathname).toBe("/products/ai-assistant-app");
    /* There is no live app next to the tests, so the window goes through the pictures. */
    const links = page.getByRole("group", { name: "Links on this page" }).filter({ visible: true });
    await links.getByRole("button", { name: "Open All chats" }).first().click();
    await expect(page.getByRole("button", { name: "Back to the page before" })).toBeVisible();
    await page.getByRole("link", { name: "Back to the page of the AI assistant app" }).click();
    await page.waitForURL("**/products/ai-assistant-app");
    await expect(page.getByRole("link", { name: "From $79 a year" })).toHaveAttribute("href", "/pricing");
  });

  test("the old address of a set of screens opens its group", async ({ page }) => {
    await page.goto("/products/booking");
    await page.waitForURL("**/screens/booking");
    await expect(page.getByRole("heading", { level: 1, name: "Booking screens", exact: true })).toBeInViewport();
  });

  test("a screen in the registry has all its parts in one file, and a component only its own", async ({ request }) => {
    const get = async (name: string) => (await request.get(`/r/${name}.json`)).json();
    const screen = await get("pill-auth-screen");
    expect(screen.registryDependencies.sort()).toEqual(["@plain/tokens", "utils"]);
    expect(screen.files.length).toBeGreaterThan(10);
    expect((await get("dialog")).registryDependencies).toContain("@plain/icon-x");
    expect((await request.get("/r/nope-screen.json")).status()).toBe(404);
  });

  test("a wrong product address is a real 404", async ({ request }) => {
    for (const path of ["/products/nope", "/products/ai-assistant-app/nope", "/screens/nope"]) expect((await request.get(path)).status()).toBe(404);
  });

  test("the mode someone picks is still there after a reload", async ({ page }) => {
    await open(page, "/docs");
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.getByRole("button", { name: "Theme", exact: true }).click();
    await page.getByRole("menuitemradio", { name: "Light" }).click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await page.reload();
    await ready(page);
    await expect(page.locator("html")).not.toHaveClass(/dark/);
  });

  test("the theme menu works with the keyboard, and System follows the device", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await open(page, "/docs");
    const html = page.locator("html");
    const button = page.getByRole("button", { name: "Theme", exact: true });
    const row = (name: string) => page.getByRole("menuitemradio", { name });
    await expect(html).toHaveClass(/dark/);
    await button.focus();
    await page.keyboard.press("ArrowDown");
    await expect(row("Dark")).toBeChecked();
    await page.keyboard.press("Escape");
    await expect(row("Dark")).toHaveCount(0);
    await expect(button).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(row("System")).toBeVisible();
    await page.keyboard.press("End");
    await expect(row("System")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(html).not.toHaveClass(/dark/);
    await expect(button).toBeFocused();
    await page.emulateMedia({ colorScheme: "dark" });
    await expect(html).toHaveClass(/dark/);
    await page.reload();
    await ready(page);
    await expect(html).toHaveClass(/dark/);
    await page.emulateMedia({ colorScheme: "light" });
    await expect(html).not.toHaveClass(/dark/);
    await button.click();
    await expect(row("System")).toBeChecked();
    await row("Dark").click();
    await expect(html).toHaveClass(/dark/);
  });
});

for (const press of ["mouse", "touch"] as const)
  test.describe(`a second press on the button of a menu, ${press}`, () => {
    test.use({ hasTouch: press === "touch", viewport: press === "touch" ? SIZES.phone : SIZES.desktop });

    /* The theme menu has a button of its own, and the other is the shared menu of the kit. */
    for (const [path, name] of [["/docs", "Theme"], ["/components/button", "More ways to copy and open"]])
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
        if (name === "Theme") await expect(menu).toHaveCount(1);
      });
  });

for (const path of ["/icons/sun", "/screens/pill-auth-screen", "/try/pill-auth-screen"]) {
  test(`the corners of the light and dark switch follow its track, ${path}`, async ({ page }) => {
    await open(page, path);
    const switches = page.getByRole("radiogroup", { name: "Colour mode" }).filter({ visible: true });
    await expect(switches.first()).toBeVisible();
    for (const one of await switches.all()) {
      const { track, picked, gap } = await one.evaluate((el) => {
        const button = el.querySelector('[aria-checked="true"]')!;
        const box = el.getBoundingClientRect();
        const inner = button.getBoundingClientRect();
        const corner = (of: Element, height: number) => Math.min(parseFloat(getComputedStyle(of).borderTopLeftRadius), height / 2);
        return { track: corner(el, box.height), picked: corner(button, inner.height), gap: inner.top - box.top };
      });
      expect(Math.abs(track - gap - picked), `track ${track}, picked ${picked}, gap ${gap}`).toBeLessThanOrEqual(1);
    }
  });
}

test("a group in the sidebar folds, and stays folded", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/components");
  const list = page.getByRole("navigation", { name: "Components", exact: true });
  const forms = list.getByRole("button", { name: "List Forms", exact: true });
  const checkbox = list.getByRole("link", { name: "Checkbox", exact: true });
  await expect(forms).toHaveAttribute("aria-expanded", "true");
  await forms.press("Enter");
  await expect(forms).toHaveAttribute("aria-expanded", "false");
  await expect(checkbox).toBeHidden();

  await list.getByRole("link", { name: "Button", exact: true }).click();
  await page.waitForURL("**/components/button");
  await expect(forms).toHaveAttribute("aria-expanded", "false");
  await page.reload();
  await ready(page);
  await expect(forms).toHaveAttribute("aria-expanded", "false");

  /* The filter looks inside it, and the page you are on is always in sight. */
  await page.getByLabel("Filter components").fill("checkbox");
  await checkbox.click();
  await page.waitForURL("**/components/checkbox");
  await expect(checkbox).toBeVisible();
});

/** The row over the pictures of the screens or the blocks, and the pictures. */
const listOf = (page: Page) => {
  const main = page.getByRole("main");
  return {
    main,
    groups: main.getByRole("button", { name: /^(Kind of screen|Product): / }),
    show: main.getByRole("group", { name: "Show" }),
    price: main.getByRole("group", { name: "Price" }),
    sort: main.getByRole("button", { name: /^Sort: / }),
    /** Both of them on a phone. */
    filter: main.getByRole("button", { name: /^Filter/ }),
    cards: main.getByRole("listitem"),
    /** How many the list has, also the ones that come while someone scrolls. */
    total: main.getByRole("status").filter({ hasText: /^\d+ (screens?|blocks?)$/ }),
    menu: page.getByRole("menu"),
  };
};

test("the filter works before the page has started", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: SIZES.desktop });
  const page = await context.newPage();
  await page.goto("/screens");
  await listOf(page).price.getByRole("link", { name: "Free" }).click();
  await expect(page).toHaveURL(/\/screens\?show=free$/);
  await context.close();
});

test("the screens page shows only what is free, only Pro or only what is new, and sorts by name", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/screens");
  const { groups, show, price, sort, cards, menu, total } = listOf(page);
  const count = async () => parseInt(await total.innerText());
  const all = await count();
  const free = price.getByRole("link", { name: "Free" });
  await free.press("Enter");
  await expect(free).toHaveAttribute("aria-current", "true");
  await expect(cards.filter({ hasText: "Focus issues" })).toBeVisible();
  /* The menu has only the groups that fit. */
  await groups.press("Enter");
  await expect(menu.getByRole("menuitem", { name: "Auth" })).toBeVisible();
  await expect(menu.getByRole("menuitem", { name: /^Booking/ })).toHaveCount(0);
  await page.keyboard.press("Escape");
  /* The menu gives the focus back a moment later, and would take it from the next link. */
  await expect(groups).toBeFocused();
  const freeCount = await count();
  expect(freeCount).toBeLessThan(all);
  await price.getByRole("link", { name: "Pro" }).press("Enter");
  await expect(cards.filter({ hasText: "Focus issues" })).toHaveCount(0);
  await expect(total).toHaveText(`${all - freeCount} screens`);
  await sort.press("Enter");
  await menu.getByRole("menuitemradio", { name: "A to Z" }).press("Enter");
  await expect(cards.first()).toContainText("Almanac trial");
  /* The address has it, so a link can open the page this way. */
  await expect(page).toHaveURL(/\/screens\?show=pro&sort=name$/);
  await page.reload();
  await expect(total).toHaveText(`${all - freeCount} screens`);
  await expect(cards.first()).toContainText("Almanac trial");
  /* A second press takes the filter off. */
  await price.getByRole("link", { name: "Pro" }).click();
  await expect(total).toHaveText(`${all} screens`);
  await show.getByRole("link", { name: "New" }).click();
  await expect(page).toHaveURL(/\/screens\?sort=name&tab=new$/);
  await expect(cards).toHaveCount(24);
  await free.click();
  await expect(cards).toHaveCount(24);
  await expect(cards.getByText("Pro", { exact: true })).toHaveCount(0);
});

test("the row over the pictures stays in sight, and a press far down starts at the top of the list", async ({ page }) => {
  for (const size of ["desktop", "phone"] as const) {
    await page.setViewportSize(SIZES[size]);
    await open(page, "/screens");
    const { groups, show, price, filter, cards } = listOf(page);
    /* More come at the end, and it says so while they do. */
    await expect(cards).toHaveCount(24);
    await cards.last().scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 600);
    await expect(page.getByRole("main").getByText("Loading more")).toBeVisible();
    await expect(cards).toHaveCount(48);
    await cards.nth(40).scrollIntoViewIfNeeded();
    await expect(groups).toBeInViewport();
    /* A phone has room for one line, with these behind a button. */
    await expect(size === "phone" ? filter : price).toBeInViewport();
    await show.getByRole("link", { name: "New" }).click();
    await expect(show.getByRole("link", { name: "New" })).toHaveAttribute("aria-current", "true");
    await expect(cards.first()).toBeInViewport();
    await expect(groups).toBeInViewport();
    /* It stops at the row, and doesn't go on to the top of the page. */
    await expect(page.getByRole("heading", { level: 1 })).not.toBeInViewport();
  }
});

test("on a phone the choices are in one row, with the filter and the sort behind one button", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/screens");
  const { groups, show, price, sort, filter, cards, menu, total } = listOf(page);
  const middle = async (part: Locator) => {
    const box = (await part.boundingBox())!;
    return Math.round(box.y + box.height / 2);
  };
  await expect(price).toBeHidden();
  await expect(sort).toBeHidden();
  expect(await middle(filter)).toBe(await middle(groups));
  expect(await middle(filter)).toBe(await middle(show));
  const all = await total.innerText();
  /* Only the keyboard, and the button gets the focus back. */
  await filter.press("Enter");
  await menu.getByRole("group", { name: "Price" }).getByRole("menuitemradio", { name: "Free" }).press("Enter");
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
  await menu.getByRole("menuitemradio", { name: "All" }).click();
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

test("the blocks are all Pro, so they have no filter, and an old address and the menu open the right list", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/blocks/data");
  await expect(page).toHaveURL(/\/blocks$/);
  const { groups, price, cards, menu } = listOf(page);
  await expect(cards.first()).toBeVisible();
  await expect(price).toHaveCount(0);
  await groups.click();
  await menu.getByRole("menuitem", { name: /^AI assistant/ }).click();
  await page.waitForURL("**/blocks/ai-assistant-app");
  await expect(page.getByRole("heading", { level: 1, name: "AI assistant app blocks" })).toBeVisible();
  await expect(cards.filter({ hasText: "Composer" }).first()).toBeVisible();
});

test("a search on the New tab looks through every screen, and the open menu goes away with Back", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/screens?tab=new&q=calendar");
  const { groups, show, cards, menu } = listOf(page);
  await expect(cards.filter({ hasText: "Pastel calendar" })).toBeVisible();
  await expect(show.getByRole("link", { name: "All" })).toHaveAttribute("aria-current", "true");
  await show.getByRole("link", { name: "New" }).click();
  await expect(page).toHaveURL(/\/screens\?tab=new$/);
  await expect(cards).toHaveCount(24);
  await groups.click();
  await menu.getByRole("menuitem", { name: "Auth" }).click();
  await page.waitForURL("**/screens/auth");
  await groups.click();
  await expect(menu).toBeVisible();
  await page.goBack();
  await page.waitForURL("**/screens?tab=new");
  await expect(menu).toHaveCount(0);
});

test("Back comes to the same card of a list that grew, and Shift and Tab never go behind the row", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/blocks");
  const { show, cards } = listOf(page);
  await cards.last().scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 600);
  await expect(cards).toHaveCount(48);
  const card = cards.nth(40).getByRole("link");
  const name = (await card.innerText()).split("\n")[0];
  await card.click();
  await page.waitForURL("**/products/**");
  await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
  await page.goBack();
  await page.waitForURL("**/blocks");
  await expect(card).toBeInViewport();
  /* Up the page with the keyboard, each name stands under the row. */
  await card.focus();
  for (let n = 0; n < 12; n++) {
    await page.keyboard.press("Shift+Tab");
    /* Safari scrolls to a link just after it has the focus. */
    await expect
      .poll(async () => {
        const [link, row] = await Promise.all([page.evaluate(() => document.activeElement!.getBoundingClientRect().top), show.boundingBox()]);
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
  await expect(groups).toHaveAccessibleName("Kind of screen: Developer console");
  await expect(main.getByRole("link", { name: /^Strata deploy/ })).toBeVisible();
  await groups.click();
  await expect(menu.getByRole("menuitem", { name: /^Developer console/ })).toHaveAttribute("aria-current", "page");
  await menu.getByRole("menuitem", { name: "All screens" }).click();
  await page.waitForURL("**/screens");
});

for (const [size, viewport] of Object.entries(SIZES)) {
  test(`a component works in its card, and the card opens its page, ${size}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await open(page, "/components");
    const card = async (name: string) => {
      const found = page.locator("[data-slot=preview-card]").filter({ has: page.locator(`a[href="/components/${name}"]`) });
      await found.scrollIntoViewIfNeeded();
      return found;
    };
    const setting = (await card("switch")).getByRole("switch").first();
    const was = await setting.getAttribute("aria-checked");
    await setting.press("Space");
    await expect(setting).toHaveAttribute("aria-checked", was === "true" ? "false" : "true");

    await (await card("dialog")).getByRole("button").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();

    /* A sample link has nowhere to go. It leaves the reader where they are. */
    await (await card("breadcrumb")).getByRole("link", { name: "Projects" }).click();
    await expect(page).toHaveURL(/\/components$/);
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(1000);

    /* Tab leaves the code editor, which takes it everywhere else. */
    const editor = (await card("code-editor")).getByRole("textbox");
    const code = await editor.inputValue();
    await editor.press("Tab");
    await expect(editor).not.toBeFocused();
    await expect(editor).toHaveValue(code);

    /* A component that is only to look at is part of the link. */
    await (await card("skeleton")).click();
    await page.waitForURL("**/components/skeleton");
    await page.goBack();
    await page.waitForURL("**/components");

    /* Beside the component, the card is a link too. */
    await (await card("switch")).click({ position: { x: 8, y: 8 } });
    await page.waitForURL("**/components/switch");
  });
}

test("the icons page has one search, and its sidebar goes to a category", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/icons");
  const files = page.getByRole("navigation", { name: "Icons", exact: true }).getByRole("link", { name: /^Files/ });
  const heading = page.getByRole("heading", { name: "Files", exact: true });
  await page.keyboard.press("/");
  const field = page.getByRole("searchbox", { name: "Search icons" });
  await expect(field).toBeFocused();
  await field.fill("lock");
  await expect(heading).toHaveCount(0);

  /* A category shows the whole list again, also when a search had hidden it. */
  await files.click();
  await expect(field).toHaveValue("");
  await expect(heading).toBeInViewport();
  await expect(files).toHaveAttribute("aria-current", "location");

  await field.fill("padlock");
  await field.press("Enter");
  await page.waitForURL("**/icons/lock");

  await expect(page.getByRole("heading", { level: 1, name: "Lock" })).toBeVisible();
  /* The browser lets go of the field a moment after the list is gone, and until then a slash is typed into it. */
  await expect(page.locator(":focus")).toHaveCount(0);
  /* The page of an icon has no field of its own, so the key opens the search of the site. */
  await page.keyboard.press("/");
  await expect(page.getByRole("dialog", { name: "Search" }).getByRole("combobox")).toBeFocused();
  await page.keyboard.press("Escape");
  await files.click();
  await page.waitForURL("**/icons#icons-files");
  await expect(heading).toBeInViewport();

  /* Back goes to where someone was, not to the category in the address. The sidebar shows the icon, also low in a long category. */
  const terminal = page.getByRole("main").getByRole("link", { name: "Terminal", exact: true });
  await terminal.click();
  await page.waitForURL("**/icons/terminal");
  await expect(page.getByRole("heading", { level: 1, name: "Terminal" })).toBeVisible();
  await page.goBack();
  await expect(terminal).toBeInViewport();
  await open(page, "/icons/zap");
  await expect(page.getByRole("navigation", { name: "Icons", exact: true }).getByRole("link", { name: "Zap" })).toBeInViewport();
});

test("the categories of the icons are a row on a phone", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/icons");
  await page.getByRole("navigation", { name: "Categories" }).getByRole("link", { name: /^Files/ }).click();
  await expect(page.getByRole("heading", { name: "Files", exact: true })).toBeInViewport();
});

test("a tab has an outline for the keyboard, and none after a press", async ({ page }) => {
  await open(page, "/screens/pill-auth-screen");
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
  await page.getByRole("tab", { name: "Preview" }).press("ArrowRight");
  const panel = page.getByRole("tabpanel", { name: "Code" });
  await expect(panel).toContainText("The code did not load.");
  /* The browser reports the dropped connection as an error, which is meant here. */
  problems.length = 0;
  await page.unroute(file);
  await panel.getByRole("button", { name: "Try again" }).press("Enter");
  await expect(panel.locator("pre")).toBeFocused();
  expect(await panel.locator("pre").textContent()).toBe(readFileSync("components/screens/pill-auth-screen.tsx", "utf8"));
});

test("an icon in the sidebar opens its page, where the style goes for the preview, the code and the address", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/icons/key");
  const lock = page.getByRole("navigation", { name: "Icons", exact: true }).getByRole("link", { name: "Lock", exact: true });
  await lock.click();
  await page.waitForURL("**/icons/lock");
  await expect(page.getByRole("heading", { level: 1, name: "Lock" })).toBeVisible();
  await expect(lock).toHaveAttribute("aria-current", "page");

  await page.getByRole("radio", { name: "Solid" }).click();
  await expect(page).toHaveURL(/\/icons\/lock\?style=solid$/);
  await page.getByRole("tab", { name: "Code" }).click();
  await expect(page.getByRole("tabpanel", { name: "Code" })).toContainText('variant="solid"');
  await page.reload();
  await ready(page);
  await expect(page.getByRole("radio", { name: "Solid" })).toBeChecked();

  /* A page that was open before follows the address too, and not what was picked on it then. */
  await page.getByRole("radio", { name: "Outline" }).click();
  await page.getByRole("link", { name: "All icons" }).click();
  await page.waitForURL("**/icons");
  await page.getByRole("button", { name: "Solid" }).click();
  await page.getByRole("main").getByRole("link", { name: "Lock", exact: true }).click();
  await page.waitForURL("**/icons/lock?style=solid");
  await expect(page.getByRole("radio", { name: "Solid" })).toBeChecked();
  await page.goBack();
  await expect(page.getByRole("button", { name: "Solid" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "All icons" }).click();
  await expect(page.getByRole("button", { name: "Outline" })).toHaveAttribute("aria-pressed", "true");
});

test("the old address of an icon goes to its page, and one that does not exist is not found", async ({ page }) => {
  await page.goto("/icons#lock");
  await page.waitForURL("**/icons/lock");
  expect((await page.request.get("/icons/nope")).status()).toBe(404);
  expect((await page.request.get("/icons/nope.md")).status()).toBe(404);
  expect(await (await page.request.get("/icons/lock.md")).text()).toContain("@plain/icon-lock");
});

for (const [size, viewport] of Object.entries(SIZES)) {
  test(`the install command copies, ${size}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await open(page, "/components/button");
    const box = page.locator("[data-slot=code-block]").filter({ hasText: "@plain/button" }).first();
    await box.getByRole("button", { name: /^Copy/ }).click();
    await expect(box.getByRole("button", { name: "Copied" })).toBeVisible();

    /* Paste it the way a reader does, so the clipboard itself is what is checked. */
    await page.evaluate(() => {
      const field = document.createElement("textarea");
      field.setAttribute("aria-label", "Paste here");
      field.style.cssText = "position:fixed;inset:0 auto auto 0;z-index:9999";
      document.body.append(field);
      field.focus();
    });
    await page.keyboard.press("ControlOrMeta+v");
    await expect(page.getByLabel("Paste here")).toHaveValue(/shadcn@latest add @plain\/button$/);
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
    const row = page.getByRole("region", { name: "Screens from Plain" });
    await row.scrollIntoViewIfNeeded();
    const start = await rowAt(page);
    await expect.poll(() => rowAt(page)).toBeGreaterThan(start + 5);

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
    const look = () => {
      const now = [...new Set([...document.querySelectorAll<HTMLElement>("#search span[data-find]")].filter((one) => getComputedStyle(one).display !== "none" && getComputedStyle(one).opacity !== "0").map((one) => one.dataset.find))].join();
      if (now && seen.length < 20) seen.push(now);
      requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
  });
  await page.reload();
  await expect.poll(() => page.evaluate(() => (window as unknown as { seen: string[] }).seen.length)).toBe(20);
  expect(new Set(await page.evaluate(() => (window as unknown as { seen: string[] }).seen))).toEqual(new Set([shown]));
  await expect(button).toHaveAccessibleName(`Search for ${found}`);
  await expect(search.getByRole("link").first()).toHaveAttribute("href", link);
  /* It moves on from there, 45 pixels a second. */
  expect(Math.abs((await rowAt(page)) - left)).toBeLessThan(400);

  /* The words are a button that opens the search with them. */
  await search.getByRole("region").hover();
  const last = await words();
  await button.press("Enter");
  await expect(page.getByRole("dialog").getByRole("combobox")).toHaveValue(last);
});

test("the screens on the home page stay still for less motion, and the keyboard and the mouse still get to them", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/");
  const row = page.getByRole("region", { name: "Screens from Plain" });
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

test("the tiles on the home page move by themselves, and stand still for less motion", async ({ page }) => {
  /* Everything that can move in the tiles: where each part is and how much of it shows. */
  const looks = () => page.locator("#library ul").evaluate((list) => [...list.querySelectorAll("span, [role=switch]")].map((one) => [getComputedStyle(one).translate, getComputedStyle(one).opacity, one.getAttribute("aria-checked")].join()).join(";"));
  const stands = () =>
    expect
      .poll(async () => {
        const before = await looks();
        await page.waitForTimeout(1500);
        return (await looks()) === before;
      }, { timeout: 15_000 })
      .toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/");
  await page.locator("#library ul").scrollIntoViewIfNeeded();
  await stands();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const start = await looks();
  await expect.poll(looks).not.toBe(start);
  /* An icon plays its own motion, one at a time. */
  await page.locator("#library").getByRole("link", { name: "Icons", exact: true }).scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator("#library svg").evaluateAll((all) => all.some((svg) => svg.getAnimations({ subtree: true }).length > 0)), { intervals: [50] }).toBe(true);
});

test("the film on the home page plays by itself, with no button on it", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await open(page, "/");
  const film = page.locator("main video");
  const at = () => film.evaluate((el: HTMLVideoElement) => el.currentTime);
  await page.getByRole("img", { name: /^Products from Plain Pro/ }).scrollIntoViewIfNeeded();
  /* The Chromium of the tests has no H.264. There the picture stays. */
  if (!(await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.640032"')))) {
    await expect(film).toHaveCount(0);
    await expect(page.getByRole("img", { name: /^Products from Plain Pro/ })).toBeVisible();
    return;
  }
  await expect.poll(at).toBeGreaterThan(0.1);
  await expect(page.getByRole("button", { name: /^(Pause|Play) / })).toHaveCount(0);
});

test("the film on the home page waits for less motion, and a phone gets the small copy", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const films: string[] = [];
  page.on("request", (one) => one.url().includes("/home/film-") && films.push(new URL(one.url()).pathname));
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/");
  await page.getByRole("img", { name: /^Products from Plain Pro/ }).scrollIntoViewIfNeeded();
  await expect.poll(() => films).toEqual(["/home/film-small-dark.avif"]);
});

test("someone can leave the home page just as its film starts", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  /* Firefox never finished the next page when the film had just begun to load, which takes about a tenth of a second. */
  for (let wait = 70; wait <= 130; wait += 6) {
    await page.goto("/");
    await page.waitForTimeout(wait);
    await page.goto("/pricing", { timeout: 10_000 });
  }
  /* The film plays again for someone who goes back. Not every browser of the tests can play it. */
  const can = await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.640032"'));
  await page.goBack();
  await page.getByRole("img", { name: /^Products from Plain Pro/ }).scrollIntoViewIfNeeded();
  if (!can) return;
  /* Safari's engine can still be on its way back here, so it asks again. */
  await expect(async () => expect(await page.locator("main video").evaluate((el: HTMLVideoElement) => el.currentTime, undefined, { timeout: 1000 })).toBeGreaterThan(0)).toPass({ timeout: 15_000 });
});

test("the landing page leads on, by keyboard", async ({ page }) => {
  await open(page, "/");
  /* A tile for each kind of thing. */
  const kinds = page.locator("#library");
  for (const [name, href] of [["Products", "/products"], ["Screens", "/screens"], ["Blocks", "/blocks"], ["Components", "/components"], ["Icons", "/icons"]]) await expect(kinds.getByRole("link", { name, exact: true })).toHaveAttribute("href", href);

  const agent = page.locator("#agent");
  await agent.getByRole("button", { name: "VS Code", exact: true }).press("Enter");
  await expect(agent.getByText(/^code --add-mcp/)).toBeVisible();

  /* The prices are the ones of the pricing page. */
  const prices = async (list: ReturnType<typeof page.locator>) => (await list.innerText()).match(/\$\d+/g);
  const home = await prices(page.locator("#price > div > ul"));
  expect(home).toHaveLength(5);
  await open(page, "/pricing");
  expect(await prices(page.getByRole("list").filter({ has: page.getByRole("heading", { name: "Pro, yearly" }) }))).toEqual(home);
});

for (const size of ["desktop", "phone"] as const)
  test(`a screen opens from its picture and works, ${size}`, async ({ page }) => {
    await page.setViewportSize(SIZES[size]);
    await open(page, "/screens/auth");
    await page.getByRole("link", { name: "Try Pill auth", exact: true }).click();
    await page.waitForURL("**/try/pill-auth-screen");
    const screen = page.frameLocator("iframe");
    await screen.getByRole("textbox", { name: "Email" }).fill("ada@example.com");
    await expect(screen.getByRole("textbox", { name: "Email" })).toHaveValue("ada@example.com");
    /* The window is the screen's own: nothing beside it scrolls. */
    expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeLessThanOrEqual(0);
    await page.getByRole("link", { name: "Get the code" }).click();
    await page.waitForURL("**/screens/pill-auth-screen");
    await page.getByRole("link", { name: "Open Pill auth in the whole window" }).click();
    await page.waitForURL("**/try/pill-auth-screen");
    await page.getByRole("link", { name: "All screens" }).click();
    await page.waitForURL("**/screens");
  });

test("a preview shows the picture of the screen until the screen is drawn", async ({ page }) => {
  let go = () => {};
  const held = new Promise<void>((done) => (go = done));
  await page.route("**/view/**", async (route) => (await held, await route.continue()));
  const still = page.locator("[data-still]");
  for (const [path, width] of [["/screens/pill-auth-screen", 1280], ["/screens/pill-auth-screen", 390], ["/try/pill-auth-screen", 390]] as const) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await expect.poll(() => still.locator("img:visible").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await expect(still).toHaveCSS("opacity", "1");
    if (path.startsWith("/try")) go();
  }
  await expect(still).toHaveCSS("opacity", "0");
  await page.frameLocator("iframe").getByRole("textbox", { name: "Email" }).fill("ada@example.com");
  /* The picture is of the first step, so another step has none. */
  await page.goto("/try/pill-auth-screen?step=sign-up");
  await expect(page.locator("iframe")).toBeVisible();
  await expect(still).toHaveCount(0);
});

test("the code of a screen comes once its preview is drawn, and not for someone who saves data", async ({ page }) => {
  const asked: string[] = [];
  page.on("request", (request) => new URL(request.url()).pathname.startsWith("/api/source/") && asked.push(request.url()));
  const file = page.waitForRequest("**/api/source/pill-auth-screen");
  await page.goto("/screens/pill-auth-screen");
  await file;
  await expect(page.locator("[data-still]")).toHaveCSS("opacity", "0");
  asked.length = 0;
  await page.addInitScript(() => Object.defineProperty(navigator, "connection", { value: { saveData: true } }));
  await page.goto("/screens/sky-auth-screen");
  await expect(page.locator("[data-still]")).toHaveCSS("opacity", "0");
  expect(asked).toEqual([]);
  await page.getByRole("tab", { name: "Code" }).first().click();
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
  await page.getByRole("link", { name: /^Open .* in the whole window$/ }).first().click();
  await page.waitForURL("**/try/sky-auth-screen*");
  /* By name, because the page it leaves has a frame too, for a moment. */
  await expect(page.locator('iframe[title="Sky auth, live"]')).toBeVisible();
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

  await open(page, "/try/focus-issues-screen");
  await page.getByRole("link", { name: "Get the code" }).click();
  await page.waitForURL("**/screens/focus-issues-screen");
  await expect(page.locator('iframe[title$=", live"]')).toHaveCount(0);
});

for (const width of [1024, 768, 320])
  test(`the bar over a preview fits, ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await open(page, "/screens/pill-auth-screen");
    const card = page.locator('[data-slot="tabs"]').filter({ has: page.getByRole("radio", { name: "Dark mode" }) });
    const bar = card.getByRole("radio", { name: "Dark mode" });
    const [inner, outer] = [(await bar.boundingBox())!, (await card.boundingBox())!];
    expect(inner.x + inner.width).toBeLessThan(outer.x + outer.width);
  });

/** Every dot behind the headline of the home page, as one string. */
const rings = (page: Page) => page.locator("[data-hero-dots]").evaluate((canvas) => (canvas as HTMLCanvasElement).toDataURL());

/** What the dots look like: if any are blue, as the ones near the mouse are, and if the others are light, as in dark mode. */
const dots = (page: Page) =>
  page.locator("[data-hero-dots]").evaluate((canvas) => {
    const { width, height } = canvas as HTMLCanvasElement;
    const { data } = (canvas as HTMLCanvasElement).getContext("2d")!.getImageData(0, 0, width, height);
    let [blue, light] = [false, false];
    for (let n = 0; n < data.length; n += 4) {
      if (data[n + 3] < 60) continue;
      if (data[n + 2] - data[n] > 60) blue = true;
      else if (data[n] > 128) light = true;
    }
    return { blue, light };
  });

/** Moves the mouse beside the headline until the dots under it turn blue. The page skips a move that comes before the rings are in view. */
async function stir(page: Page) {
  let x = 20;
  await expect.poll(async () => {
    await page.mouse.move(x++, (await page.locator("[data-words]").boundingBox())!.y + 80);
    return (await dots(page)).blue;
  }).toBe(true);
}

test("the rings behind the headline move, and follow the mouse and the mode", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/");
  await expect(page.locator("[data-hero-dots]")).toHaveAttribute("aria-hidden", "true");
  const first = await rings(page);
  await expect.poll(() => rings(page)).not.toBe(first);
  expect(await dots(page)).toEqual({ blue: false, light: true });

  /* The mouse lifts the dots around it, and they come to rest when it leaves. */
  await stir(page);
  await page.mouse.move(120, SIZES.desktop.height - 20);
  await expect.poll(() => dots(page)).toEqual({ blue: false, light: true });
  await page.keyboard.press("d");
  await expect.poll(() => dots(page)).toEqual({ blue: false, light: false });
});

test("the rings behind the headline are one still picture for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/");
  const blank = await page.locator("[data-hero-dots]").evaluate(({ width, height }: HTMLCanvasElement) => Object.assign(document.createElement("canvas"), { width, height }).toDataURL());
  await expect.poll(() => rings(page)).not.toBe(blank);
  const first = await rings(page);
  const words = (await page.locator("[data-words]").boundingBox())!;
  await page.mouse.move(120, words.y + 80);
  await page.waitForTimeout(300);
  expect(await rings(page)).toBe(first);
});

test("the rings behind the headline are only there on a computer", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/");
  const canvas = page.locator("[data-hero-dots]");
  await expect(canvas).toBeHidden();
  /* It never got a size, so nothing was drawn. */
  expect(await canvas.getAttribute("width")).toBeNull();
  await page.setViewportSize(SIZES.desktop);
  await expect(canvas).toBeVisible();
  await expect.poll(() => canvas.evaluate((element) => (element as HTMLCanvasElement).width >= innerWidth)).toBe(true);
  await page.setViewportSize(SIZES.phone);
  await expect(canvas).toBeHidden();
});

test("the rings behind the headline let go of the mouse when less motion is turned on", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/");
  await stir(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(async () => (await dots(page)).blue).toBe(false);
  const still = await rings(page);
  await page.waitForTimeout(300);
  expect(await rings(page)).toBe(still);
});

/** Every dot of the drawing in the footer, as one string. */
const drawing = (page: Page) => page.locator("[data-footer-art]").evaluate((canvas) => (canvas as HTMLCanvasElement).toDataURL());

/** Goes to the footer, where the drawing shows. Answers a place on the body of the mark, for the mouse. */
async function mark(page: Page) {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/pricing");
  const art = page.locator("[data-footer-art]");
  await expect(art).toHaveAttribute("aria-hidden", "true");
  const blank = await drawing(page);
  await art.scrollIntoViewIfNeeded();
  await expect.poll(() => drawing(page)).not.toBe(blank);
  const box = (await art.boundingBox())!;
  return { x: box.x + box.width / 2 - 100, y: box.y + box.height - 220 };
}

/** If the body of the mark, left of the stone, has blue dots. Without the mouse it has none. */
const lit = (page: Page) =>
  page.locator("[data-footer-art]").evaluate((element) => {
    const canvas = element as HTMLCanvasElement;
    const sharp = canvas.width / canvas.clientWidth;
    const [x, y] = [canvas.clientWidth / 2 - 140, canvas.clientHeight - 260].map((side) => Math.round(side * sharp));
    const { data } = canvas.getContext("2d")!.getImageData(x, y, Math.round(80 * sharp), Math.round(80 * sharp));
    for (let i = 0; i < data.length; i += 4) if (data[i + 3] > 60 && data[i + 2] - data[i] > 40) return true;
    return false;
  });

test("the mark in the footer moves by itself, turns blue near the mouse, and lets go of it", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const { x, y } = await mark(page);
  const rest = await drawing(page);
  await expect.poll(() => drawing(page)).not.toBe(rest);
  expect(await lit(page)).toBe(false);
  /* The page skips a move that comes before it knows that the drawing is in view. */
  let step = 0;
  await expect.poll(async () => { await page.mouse.move(x + (step++ % 9), y); return lit(page); }).toBe(true);
  await page.mouse.move(x, 10);
  await expect.poll(() => lit(page)).toBe(false);
});

test("the mark in the footer stands still for less motion, and follows the mode", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const { x, y } = await mark(page);
  const rest = await drawing(page);
  await page.mouse.move(x, y);
  /* Longer than a slow frame takes. */
  await page.waitForTimeout(300);
  expect(await drawing(page)).toBe(rest);
  await page.keyboard.press("d");
  await expect.poll(() => drawing(page)).not.toBe(rest);
});

for (const [size, viewport] of Object.entries(SIZES)) {
  test(`the last row of the footer opens the legal pages, ${size}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await open(page, "/pricing");
    for (const name of ["Privacy", "Terms", "Refunds"]) {
      await page.getByRole("contentinfo").getByRole("link", { name, exact: true }).click();
      await page.waitForURL(`**/${name.toLowerCase()}`);
      await expect(page.getByRole("heading", { level: 1, name, exact: true })).toBeVisible();
    }
  });
}

/* A page, and the address of a card on it that is a link. */
const CARDS = [
  ["/", "/products"],
  ["/products", "/products/clinic-notes-app"],
  ["/products/ai-assistant-app", "/products/ai-assistant-app/flow-welcome"],
  ["/pro", "/screens/billing"],
  ["/screens/auth", "/screens/wave-auth-screen"],
  ["/blocks/ai-assistant-app", "/products/ai-assistant-app/composer"],
  ["/components", "/components/button"],
  ["/docs", "/docs/installation"],
  ["/design-system", "/design-system/colour"],
];

test("a card stands still under the mouse", async ({ page }) => {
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
  test(`the bar, the lists and the footer share their sides at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1300 });
    /* The whole window on a laptop. Zoomed out it is 1800 pixels in the middle. */
    const side = Math.max(0, (width - 1800) / 2);
    for (const path of ["/", "/products", "/screens"]) {
      await open(page, path);
      const logo = (await page.getByRole("banner").getByRole("link").first().boundingBox())!;
      const last = (await page.getByRole("contentinfo").getByRole("link", { name: "License" }).boundingBox())!;
      expect(Math.abs(logo.x - side - 24), path).toBeLessThan(4);
      expect(last.x + last.width, path).toBeLessThanOrEqual(width - side);
      expect(last.x + last.width, path).toBeGreaterThan(width - side - 70);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
    }
  });

/* Zooming out makes the window wider for the page, and zooming in makes it narrower. */
for (const width of [1008, 1512, 3024])
  test(`the preview of a product keeps its size on a card from side to side at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: Math.round((width * 860) / 1512) });
    await open(page, "/products/ai-assistant-app");
    const main = page.getByRole("main");
    const picture = main.getByRole("tabpanel").getByRole("img").first();
    const title = (await main.getByRole("heading", { level: 1 }).boundingBox())!;
    const size = (await picture.boundingBox())!;
    /* The card is the first thing around the picture with a colour and room inside it. */
    const card = await picture.evaluate((element) => {
      let one: Element | null = element;
      while (one && !(parseFloat(getComputedStyle(one).paddingLeft) > 0)) one = one.parentElement;
      const { left, right } = one!.getBoundingClientRect();
      return { left, right, colour: getComputedStyle(one!).backgroundColor };
    });
    expect(card.colour).not.toBe("rgba(0, 0, 0, 0)");
    expect(card.left).toBeCloseTo(title.x, 0);
    expect(card.right).toBeCloseTo(width - title.x, 0);
    expect(card.left).toBeCloseTo(Math.max(0, (width - 1800) / 2) + (width < 1024 ? 32 : 24), 0);
    expect(size.width).toBeCloseTo(width === 1008 ? card.right - card.left - 80 : 1008, 0);
    expect(size.x + size.width / 2).toBeCloseTo((card.left + card.right) / 2, 0);
  });

for (const by of ["mouse", "keyboard"])
  test(`a page is there before the press on its link, by ${by}`, async ({ page }) => {
    await page.setViewportSize(SIZES.desktop);
    await open(page, "/screens");
    const href = "/screens/feed-images-screen";
    const link = page.getByRole("main").locator(`a[href="${href}"]`).first();
    /* The first answer only says what the page is made of. The page itself is asked for after that. */
    const loaded = page.waitForResponse((answer) => answer.url().includes(href) && !!answer.request().headers()["next-router-segment-prefetch"]?.endsWith("__PAGE__"));
    if (by === "mouse") await link.hover();
    else await link.focus();
    await (await loaded).finished();
    /* From here the server says nothing more about it. */
    await page.route((url) => url.pathname.startsWith(href) && url.searchParams.has("_rsc"), () => {});
    if (by === "mouse") await link.click();
    else await link.press("Enter");
    await expect(page.getByRole("heading", { level: 1, name: "" })).toBeVisible();
  });

test("a mouse that passes over the icons, or stands still while they scroll, loads none of their pages", async ({ page }) => {
  await page.clock.install();
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/icons");
  await page.waitForLoadState("networkidle");
  const asked: string[] = [];
  /* On a busy computer the outlines behind the links of the bar are still on their way. */
  page.on("request", (request) => /\/icons\/.*_rsc=/.test(request.url()) && asked.push(request.url()));
  /* The time of the page stands still but for what is told here. A busy computer takes longer than the site waits between two moves. */
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  for (let x = 420; x <= 1200; x += 13) {
    await page.mouse.move(x, 600);
    await page.clock.runFor(20);
  }
  for (let turn = 0; turn < 10; turn++) {
    const before = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 150);
    await page.waitForFunction((before) => scrollY > before, before, { polling: 50 });
    await page.clock.runFor(20);
  }
  /* Long enough for one that was asked for to show. */
  await page.waitForLoadState("networkidle");
  expect(new Set(asked.map((url) => new URL(url).pathname)).size).toBeLessThanOrEqual(1);
});
