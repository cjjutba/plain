import { SIZES, expect, open, ready, test } from "./test";

/* What people come to the site for: to find a part and copy its command. */

test.describe("desktop", () => {
  test.use({ viewport: SIZES.desktop });

  test("the links at the top open their pages", async ({ page }) => {
    await open(page, "/");
    for (const name of ["Products", "Screens", "Blocks", "Components", "Icons", "Pro", "Pricing", "Docs"]) {
      const link = page.getByRole("navigation", { name: "Main" }).getByRole("link", { name, exact: true });
      const href = (await link.getAttribute("href"))!;
      await link.click();
      await page.waitForURL(`**${href}`);
      await expect(page.getByRole("heading", { level: 1 }).filter({ visible: true })).toHaveCount(1);
    }
    await page.goBack();
    await page.waitForURL("**/pricing");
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

  test("what was opened last is in the search until it is cleared", async ({ page }) => {
    await open(page, "/blocks/board");
    await open(page, "/icons/bell");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search" });
    const recent = search.getByRole("group", { name: "Recently viewed" });
    await expect(recent.getByRole("option")).toHaveText([/^Bell/, /^Board/]);
    await search.getByRole("button", { name: /^Clear recently viewed/ }).click();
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
    await page.getByText("Pro", { exact: false }).and(page.locator("label")).click();
    await expect(card).toBeHidden();
    await page.locator("label").filter({ hasText: "All" }).click();
    await card.click();
    await page.waitForURL("**/screens/pastel-calendar-screen");
    await page.goBack();
    await page.waitForURL("**/screens?q=calnedar");
    await expect(card).toBeVisible();
    await matches.getByRole("button", { name: /^Clear/ }).click();
    await expect(page).toHaveURL(/\/screens$/);
    await expect(page.getByRole("heading", { level: 2, name: "Auth" })).toBeVisible();
  });

  test("the products page shows only products, and a card opens its product", async ({ page }) => {
    await open(page, "/products");
    const cards = page.getByRole("main").getByRole("link");
    await expect(cards).toHaveText(["AI assistant app"]);
    await cards.first().press("Enter");
    await page.waitForURL("**/products/ai-assistant-app");
    await expect(page.getByRole("heading", { level: 1, name: /AI assistant app/ })).toBeVisible();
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
    await page.goBack();
    await expect(tab(/^Screens/)).toHaveAttribute("aria-selected", "true");
    /* The first tab has the bare address. */
    await tab(/^Preview/).click();
    await expect(page).toHaveURL(/\/products\/ai-assistant-app$/);
    await page.reload();
    await ready(page);
    await expect(tab(/^Preview/)).toHaveAttribute("aria-selected", "true");
  });

  test("the old address of a set of screens opens its group", async ({ page }) => {
    await page.goto("/products/booking");
    await page.waitForURL("**/screens/booking");
    await expect(page.getByRole("heading", { level: 1, name: "Booking", exact: true })).toBeInViewport();
  });

  test("a wrong product address is a real 404", async ({ request }) => {
    for (const path of ["/products/nope", "/products/ai-assistant-app/nope", "/screens/nope"]) expect((await request.get(path)).status()).toBe(404);
  });

  test("the mode someone picks is still there after a reload", async ({ page }) => {
    await open(page, "/docs");
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.getByRole("radio", { name: "Light mode" }).first().click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await page.reload();
    await ready(page);
    await expect(page.locator("html")).not.toHaveClass(/dark/);
  });
});

test("a group in the sidebar folds, and stays folded", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/components");
  const list = page.getByRole("navigation", { name: "Components", exact: true });
  const forms = list.getByRole("button", { name: "List Forms" });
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

test("the filter keeps what someone picked while the page was still loading", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  let ready = () => {};
  const waiting = new Promise<void>((done) => (ready = done));
  await page.route(/\.js(\?|$)/, async (route) => {
    await waiting;
    await route.continue();
  });
  await page.goto("/screens", { waitUntil: "commit" });
  const main = page.getByRole("main");
  await main.getByText(/^Free/).click();
  await expect(main.getByRole("heading", { level: 2, name: "Booking" })).toBeHidden();
  ready();
  await expect(page).toHaveURL(/\?show=free$/);
  await expect(main.getByRole("radio", { name: /^Free/ })).toBeChecked();
  await expect(main.getByRole("heading", { level: 2, name: "Booking" })).toBeHidden();
});

for (const [kind, title, group, inside, href] of [
  ["screens", "Screens", "Billing and upgrades", "Till checkout Pro", "/screens/billing"],
  ["blocks", "Blocks", "AI assistant app", "Composer Pro", "/blocks/ai-assistant-app"],
]) {
  test(`the ${kind} page shows only what is free or only Pro, and a group opens its page`, async ({ page }) => {
    await page.setViewportSize(SIZES.desktop);
    await open(page, `/${kind}`);
    const main = page.getByRole("main");
    const free = main.getByRole("heading", { level: 2, name: "Auth" });
    const pro = main.getByRole("heading", { level: 2, name: group });
    await main.getByRole("radio", { name: /^All/ }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(main.getByRole("radio", { name: /^Free/ })).toBeChecked();
    await expect(free).toBeVisible();
    await expect(pro).toBeHidden();
    await page.keyboard.press("ArrowRight");
    await expect(free).toBeHidden();
    await expect(pro).toBeVisible();
    /* The address has it, so a link can open the page filtered. */
    await expect(page).toHaveURL(new RegExp(`/${kind}\\?show=pro$`));
    await page.reload();
    await expect(main.getByRole("radio", { name: /^Pro/ })).toBeChecked();
    await expect(free).toBeHidden();

    const list = page.getByRole("navigation", { name: title, exact: true });
    const item = list.getByRole("link", { name: inside, exact: true });
    const name = list.getByRole("link", { name: new RegExp(`^${group}`) });
    await expect(item).toBeHidden();
    await list.getByRole("button", { name: `List ${group}` }).press("Enter");
    await expect(item).toBeVisible();
    await page.reload();
    await ready(page);
    await expect(item).toBeVisible();
    await name.click();
    await page.waitForURL(`**${href}`);
    await expect(page.getByRole("heading", { level: 1, name: group })).toBeVisible();
    await expect(name).toHaveAttribute("aria-current", "page");
  });
}

test("a phone has the groups as links at the top", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/screens");
  await page.getByRole("navigation", { name: "Groups" }).getByRole("link", { name: "Onboarding" }).click();
  await page.waitForURL("**/screens/onboarding");
  await expect(page.getByRole("main").getByRole("link", { name: /^Midnight onboarding/ })).toBeVisible();
});

test("an icon in the sidebar opens its page, where the style goes for the preview, the code and the address", async ({ page }) => {
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/icons");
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
  await page.getByRole("button", { name: /menu/i }).first().click();
  await page.getByRole("dialog").getByRole("link", { name: "Components", exact: true }).click();
  await page.waitForURL("**/components");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 }).filter({ visible: true })).toHaveCount(1);
});

test("a second press counts from where the row is, not from what was last drawn", async ({ page }) => {
  await open(page, "/");
  const row = page.getByRole("region", { name: "Screens from Plain" });
  await row.getByRole("button", { name: "Next screen" }).click();
  await row.getByRole("button", { name: "Next screen" }).click();
  await expect(row.getByText(/, 3 of \d+$/)).toBeAttached();
  /* Both presses and the scroll between them, before React draws again. */
  await row.evaluate((el) => {
    const list = el.querySelector("ul")!;
    const previous = el.querySelector<HTMLButtonElement>('button[aria-label="Previous screen"]')!;
    list.style.scrollBehavior = "auto";
    previous.click();
    list.dispatchEvent(new Event("scroll"));
    previous.click();
  });
  await expect(row.getByText(/, 1 of \d+$/)).toBeAttached();
});

for (const [size, viewport] of Object.entries(SIZES)) {
  test(`the screens at the top of the home page go sideways, ${size}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await open(page, "/");
    const row = page.getByRole("region", { name: "Screens from Plain" });
    const next = row.getByRole("button", { name: "Next screen" });
    const previous = row.getByRole("button", { name: "Previous screen" });
    const middle = (name: string) => expect(row.getByRole("listitem").filter({ hasText: name })).toBeInViewport({ ratio: 0.5 });
    /* Only the one in the middle and the one next to it have a picture. */
    await expect(row.locator("li:has(img)")).toHaveCount(2);
    await expect(previous).toHaveAttribute("aria-disabled", "true");

    await next.click();
    await expect(row.getByText(/, 2 of \d+$/)).toBeAttached();
    await middle("Booking");
    await expect(row.locator("li:has(img)")).toHaveCount(3);
    await next.press("ArrowRight");
    await expect(row.getByText("Sign in, 3 of")).toBeAttached();
    /* Two quick presses count as two, also when the end of the scroll before them comes in late. */
    await previous.click();
    await row.getByRole("list").dispatchEvent("scrollend");
    await previous.click();
    await expect(row.getByText(/, 1 of \d+$/)).toBeAttached();

    /* Back before the row has got there. */
    await next.click();
    await previous.click();
    await expect.poll(() => row.getByRole("list").evaluate((el) => el.scrollLeft)).toBe(0);
    await expect(row.getByText(/, 1 of \d+$/)).toBeAttached();

    /* A swipe or a trackpad scrolls the row, and it comes to rest on a screen. */
    await row.getByRole("list").evaluate((el) => el.scrollBy({ left: el.querySelector("li")!.clientWidth * 0.8 }));
    await expect(row.getByText("Booking, 2 of")).toBeAttached();
    await row.getByRole("link", { name: "Booking" }).press("Enter");
    await page.waitForURL("**/screens/mirror-booking-screen");
  });
}
