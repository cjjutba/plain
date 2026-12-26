import AxeBuilder from "@axe-core/playwright";
import type { Browser, Locator, Page } from "@playwright/test";

import { PEOPLE, SIZES, expect, open, pick, ready, settled, test } from "./test";

/*
 * Joining, the account and the page after paying. The account server is not in this
 * repository, so a small one in the test answers for it, with the same words.
 */
const CODE = "482913";
const KEY = "PLAIN-SAMPLE-7F3K-92QD";

type Purchase = { pro: boolean; key?: string; plan: "once" | "yearly"; renewal?: { state: string; until: string }; receipts: unknown[]; yearly?: { state: string; until: string } };
const RECEIPT = { id: "order-1", date: "2026-12-24T09:00:00Z", amount: 7900, currency: "usd", refunded: false };
const YEARLY: Purchase = { pro: true, key: KEY, plan: "yearly", renewal: { state: "on", until: "2027-12-24T09:00:00Z" }, receipts: [RECEIPT] };

async function server(page: Page, start: { email?: string; name?: string; picture?: string; saved?: string[]; purchase?: Purchase } = {}) {
  const now = { email: start.email, name: start.name, picture: start.picture, news: false, saved: start.saved ?? [], purchase: start.purchase && { ...start.purchase }, down: false, bought: [] as unknown[], /** What each question for a receipt gets. The last one stays. */ receipt: [{}] as { url?: string; error?: string }[], asked: [] as string[] };
  await page.route(/\/api\/(account|auth|code|bought)\b/, async (route) => {
    const request = route.request();
    const { pathname } = new URL(request.url());
    const body = request.postData() ? request.postDataJSON() : {};
    const answer = (data: unknown, status = 200) => route.fulfill({ status, json: data });
    now.asked.push(`${request.method()} ${pathname}`);
    if (now.down) return answer({ error: "That didn't work. Try again in a minute." }, 503);
    if (pathname === "/api/bought") return answer(now.bought.length > 1 ? now.bought.shift() : now.bought[0]);
    if (pathname === "/api/code") return answer({ sent: true });
    if (pathname === "/api/auth/sign-in/email-otp") {
      if (body.otp !== CODE) return answer({ code: "INVALID_OTP" }, 400);
      now.email = body.email;
      return answer({ signedIn: true });
    }
    if (pathname === "/api/auth/sign-in/social") return answer({ url: "/signin?google=failed" });
    if (pathname === "/api/auth/sign-out") {
      now.email = undefined;
      return answer({ success: true });
    }
    if (!now.email) return answer({ error: "Sign in first." }, 401);
    const what = `${request.method()} ${pathname.slice("/api/account".length)}`;
    const name = /\/saved\/(.+)$/.exec(pathname)?.[1];
    if (what === "GET ") return answer({ email: now.email, name: now.name, picture: now.picture, news: now.news, saved: now.saved, pro: !!now.purchase?.pro, bought: !!now.purchase });
    if (what === "GET /pro") return answer({ purchase: now.purchase && { email: now.email, ...now.purchase } });
    if (what.startsWith("GET /receipt/")) {
      const one = now.receipt.length > 1 ? now.receipt.shift()! : now.receipt[0];
      return answer(one, one.url ? 200 : one.error ? 503 : 202);
    }
    if (what === "PUT /news") now.news = body.on;
    if (what === "POST /key") return answer({ key: (now.purchase!.key = "PLAIN-SAMPLE-NEW1") });
    if (what === "POST /claim" && body.key) return answer({ error: "This key is on another account. Use the email you paid with." }, 409);
    if (what === "POST /claim") now.purchase = { ...YEARLY };
    if (what === "DELETE ") now.email = undefined;
    if (name) now.saved = request.method() === "PUT" ? [name, ...now.saved.filter((one) => one !== name)] : now.saved.filter((one) => one !== name);
    return answer({ ok: true });
  });
  return now;
}

/*
 * An answer that says no is part of these tests, and a browser logs each one as an error.
 * Safari's engine also reports a question that was still open when the page was left. Firefox
 * says it about a picture that a test takes away.
 */
const GONE = "https://lh3.googleusercontent.com/a/gone";
test.afterEach(({ problems }) => {
  const rest = problems.filter((one) => !one.includes(GONE) && !/^(\d{3} for \S+\/api\/|The console says: Failed to load resource|The page threw: \S+\/api\/\S+ due to access control checks\.$)/.test(one));
  problems.splice(0, problems.length, ...rest);
});

for (const [size, viewport] of Object.entries(SIZES)) {
  test.describe(size, () => {
    test.use({ viewport });

    test("joining with a code leads to the account, with the keyboard alone", async ({ page }) => {
      const now = await server(page);
      const person = PEOPLE.keyboard(page);
      await page.goto("/account");
      await page.waitForURL("**/signin?next=/account");
      const email = page.getByRole("textbox", { name: "Email" });
      await email.focus();
      await page.keyboard.type("mara@");
      await page.keyboard.press("Enter");
      await expect(page.getByRole("alert").filter({ hasText: "Write a full email" })).toBeVisible();
      await expect(email).toBeFocused();
      await person.type(email, "mara@example.com");
      await person.press(page.getByRole("checkbox", { name: "Email me what's new" }), "Space");
      await person.press(page.getByRole("button", { name: "Continue with email" }));
      await expect(page.getByRole("textbox", { name: "6 digit code" })).toBeFocused();
      await page.keyboard.type("111111");
      await expect(page.getByText("That code isn't right. Look at the newest email.")).toBeVisible();
      await expect(page.getByRole("textbox", { name: "6 digit code" })).toBeFocused();
      await page.keyboard.type(CODE);
      await page.waitForURL("**/account");
      await expect(page.getByText("Nothing saved yet")).toBeVisible();
      expect(now.news).toBe(true);
    });

    test("someone who paid sets up a project, and replaces the key", async ({ page }) => {
      await server(page, { email: "mara@example.com", purchase: YEARLY });
      await open(page, "/account");
      await expect(page.getByRole("tab", { name: "Pro" })).toHaveAttribute("aria-selected", "true");
      await expect(page.getByText("24 Dec 2027")).toBeVisible();
      await expect(page.getByText(KEY)).toHaveCount(0);
      await page.getByRole("button", { name: "Show key" }).click();
      await expect(page.getByText(KEY)).toBeVisible();

      const setUp = page.getByRole("button", { name: "Set it up first" });
      await setUp.focus();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("dialog", { name: "Set up a project" }).getByText(`PLAIN_LICENSE_KEY=${KEY}`)).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(setUp).toBeFocused();

      await page.getByRole("button", { name: "Replace" }).click();
      await page.getByRole("dialog", { name: "Replace your key?" }).getByRole("button", { name: "Replace key" }).click();
      await expect(page.getByText("PLAIN-SAMPLE-NEW1")).toBeVisible();
    });

    test("a receipt opens when it is made, and says so on the page when it can't", async ({ page }) => {
      const now = await server(page, { email: "mara@example.com", purchase: YEARLY });
      await open(page, "/account");
      const said = "That didn't work. Try again in a minute.";
      now.receipt = [{ error: said }];
      await page.getByRole("button", { name: "Open the receipt of 24 Dec 2026" }).click();
      await expect(page.getByRole("alert").filter({ hasText: said })).toBeVisible();
      await expect(page).toHaveURL(/\/account$/);

      now.receipt = [{}, {}, { url: "/docs" }];
      const asked = now.asked.length;
      await page.getByRole("button", { name: "Try again to open the receipt of 24 Dec 2026" }).click();
      await expect(page.getByText(said)).toHaveCount(0);
      await page.waitForURL("**/docs");
      expect(now.asked.slice(asked).filter((one) => one.includes("/receipt/order-1"))).toHaveLength(3);
    });

    test("nothing scrolls sideways, and a scan finds nothing", async ({ page, browserName }) => {
      await pick(page, size === "phone" ? "light" : "dark");
      const now = await server(page, { email: "a-long-name-that-goes-on-and-on@a-long-company-name.example.com", saved: ["screens/pill-auth-screen", "blocks/board"], purchase: YEARLY });
      now.bought = [{ state: "ready", key: KEY, plan: "yearly", email: now.email }];
      for (const [path, there] of [["/account", "License key"], ["/account#saved", "Pill auth"], ["/account#settings", "Delete account"], ["/welcome?checkout=1", "You're in"]]) {
        await page.goto("about:blank");
        await open(page, path);
        await expect(page.getByRole("heading", { name: there })).toBeVisible();
        await settled(page);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
        /* The scan reads the page and not the browser, so Chromium does it for all three. */
        if (browserName !== "chromium") continue;
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(violations.map((one) => `${path} ${one.id}: ${one.nodes[0].target}`)).toEqual([]);
      }
    });
  });
}

test("the link in the email waits for a press, and works", async ({ page }) => {
  const now = await server(page);
  await open(page, `/signin#email=mara%40example.com&code=${CODE}`);
  await expect(page.getByText("mara@example.com")).toBeVisible();
  expect(now.asked).toEqual([]);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL("**/account");
});

test("an old link says so and sends a new one", async ({ page }) => {
  const now = await server(page);
  await open(page, "/signin#email=mara%40example.com&code=000000");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.getByRole("heading", { name: "This link has expired" })).toBeVisible();
  expect(page.url()).not.toContain("code");
  await page.getByRole("button", { name: "Send a new link" }).click();
  await expect(page.getByText("Look in your inbox")).toBeVisible();
  expect(now.asked.at(-1)).toBe("POST /api/code");
});

test("Google that didn't work comes back to the same choices", async ({ page }) => {
  await server(page);
  await open(page, "/signin");
  await page.getByRole("button", { name: "Continue with Google" }).click();
  await page.waitForURL("**/signin?google=failed");
  await expect(page.getByText("Google didn't sign you in. Try again, or use your email.")).toBeVisible();
});

test("cancelling at Google says so", async ({ page }) => {
  await server(page);
  await open(page, "/signin?google=failed&error=access_denied");
  await expect(page.getByText("You cancelled at Google. Try again, or use your email.")).toBeVisible();
});

test("after signing in, only a page of this site opens", async ({ page }) => {
  await server(page);
  for (const [next, lands] of [["https://example.com/", "/account"], ["//example.com", "/account"], ["/\\example.com", "/account"], ["/pricing", "/pricing"]]) {
    await open(page, `/signin?next=${encodeURIComponent(next)}`);
    await page.getByRole("textbox", { name: "Email" }).fill("mara@example.com");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("textbox", { name: "6 digit code" })).toBeFocused();
    await page.keyboard.type(CODE);
    await page.waitForURL((url) => url.pathname === lands);
  }
});

test("someone who wanted to buy goes on to the checkout after signing in, unless they have Pro", async ({ page }) => {
  const now = await server(page);
  const paid: (string | null)[] = [];
  await page.route("**/api/buy", (route) => {
    paid.push(route.request().postData());
    return route.fulfill({ contentType: "text/html", body: "<title>Checkout</title>" });
  });
  for (const [purchase, lands] of [[undefined, "/api/buy"], [YEARLY, "/account"]] as const) {
    now.purchase = purchase;
    now.email = undefined;
    await open(page, "/signin?google=failed");
    await page.evaluate(() => localStorage.setItem("plain-joining", JSON.stringify({ buy: "once", at: Date.now() })));
    await open(page, "/signin?google=failed");
    await page.getByRole("textbox", { name: "Email" }).fill("mara@example.com");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("textbox", { name: "6 digit code" })).toBeFocused();
    await page.keyboard.type(CODE);
    await page.waitForURL("**" + lands);
  }
  expect(paid).toEqual(["plan=once&needs=account"]);
});

test("a saved item can be removed and put back, and stays when the server fails", async ({ page }) => {
  const now = await server(page, { email: "mara@example.com", saved: ["screens/pill-auth-screen", "blocks/board", "products/ai-assistant-app/flow-sign-up"] });
  await open(page, "/account");
  const pill = page.getByRole("link", { name: "Pill auth" });
  await expect(pill).toBeVisible();
  /* Each has a picture, a flow of a product too. */
  for (const card of await page.getByRole("tabpanel", { name: "Saved" }).getByRole("listitem").all()) await expect(card.locator("img:visible").first()).toBeVisible();
  await page.getByRole("button", { name: "Remove Pill auth" }).click();
  await expect(pill).toHaveCount(0);
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(pill).toBeVisible();
  await expect.poll(() => now.saved).toContain("screens/pill-auth-screen");
  now.down = true;
  await page.getByRole("button", { name: "Remove Pill auth" }).click();
  await expect(page.getByText("Pill auth is still saved")).toBeVisible();
  await expect(page.getByRole("button", { name: "Undo" })).toHaveCount(0);
  await expect(page.getByText("That didn't work. Try again in a minute.")).toBeVisible();
  await expect(pill).toBeVisible();
});

test("paid with another email: the link brings Pro here, and a key of someone else doesn't", async ({ page }) => {
  await server(page, { email: "mara@example.com" });
  await open(page, "/account");
  await page.getByRole("button", { name: "Find your purchase" }).click();
  const find = page.getByRole("dialog", { name: "Find your purchase" });
  await find.getByRole("tab", { name: "I have the key" }).click();
  await find.getByRole("textbox", { name: "License key" }).fill(KEY);
  await page.keyboard.press("Enter");
  await expect(find.getByText("This key is on another account.")).toBeVisible();
  await find.getByRole("tab", { name: "I know the email" }).click();
  await find.getByRole("textbox", { name: "Email you paid with" }).fill("work@example.com");
  await page.keyboard.press("Enter");
  await page.getByRole("dialog", { name: "Check that inbox" }).getByRole("button", { name: "Done" }).click();
  /* It asks again the next time, not what it said before. */
  await page.getByRole("button", { name: "Find your purchase" }).click();
  await expect(find.getByRole("textbox", { name: "Email you paid with" })).toBeVisible();
  await page.goto("about:blank");
  await open(page, "/account#claim=secret");
  await expect(page.getByText("Pro is on this account now")).toBeVisible();
  await expect(page.getByRole("tab", { name: "Pro" })).toBeVisible();
  expect(page.url()).not.toContain("claim");
});

test("a plan that failed, stops or ended says what to do", async ({ page }) => {
  const now = await server(page, { email: "mara@example.com" });
  const cases: [state: string, pro: boolean, title: string, button: string][] = [
    ["failed", true, "Your card was declined", "Update card"],
    ["off", true, "You won't be charged again", "Keep renewing"],
    ["ended", false, "Your yearly plan ended", "Renew for a year"],
  ];
  for (const [state, pro, title, button] of cases) {
    now.purchase = { ...YEARLY, pro, key: pro ? KEY : undefined, renewal: { state, until: "2027-12-24T09:00:00Z" } };
    await open(page, "/account");
    await expect(page.getByText(title)).toBeVisible();
    await expect(page.getByRole("button", { name: button })).toBeVisible();
  }
  await expect(page.getByRole("button", { name: "Copy key" })).toHaveCount(0);
});

test("someone who paid once sees the yearly plan they had while it still runs, and can manage it", async ({ page }) => {
  const now = await server(page, { email: "mara@example.com" });
  const until = "2027-12-24T09:00:00Z";
  const billing = page.getByRole("button", { name: "Card and renewal" });
  for (const [state, line] of [["off", "Ends 24 Dec 2027"], ["on", "Renews 24 Dec 2027"], ["failed", "Payment due 24 Dec 2027"]]) {
    now.purchase = { ...YEARLY, plan: "once", renewal: undefined, yearly: { state, until } };
    await open(page, "/account");
    await expect(page.getByText(line)).toBeVisible();
    await expect(billing).toBeVisible();
    await expect(page.getByText("Pro works until")).toHaveCount(0);
  }
  for (const yearly of [undefined, { state: "ended", until }]) {
    now.purchase = { ...YEARLY, plan: "once", renewal: undefined, yearly };
    await open(page, "/account");
    await expect(page.getByText("Never")).toBeVisible();
    await expect(billing).toHaveCount(0);
  }
});

test("deleting asks for the word, and then nothing is left", async ({ page }) => {
  const now = await server(page, { email: "mara@example.com" });
  await open(page, "/account#settings");
  await page.getByRole("button", { name: "Delete" }).click();
  const window = page.getByRole("dialog", { name: "Delete your account?" });
  await window.getByRole("button", { name: "Delete account" }).click();
  await expect(window.getByText('Type the word "delete".')).toBeVisible();
  expect(now.email).toBeDefined();
  await page.keyboard.type("delete");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Your account is deleted" })).toBeVisible();
  expect(now.email).toBeUndefined();
});

test("the page after paying waits for the key, and says so when the payment failed or was somewhere else", async ({ page }) => {
  const now = await server(page);
  now.bought = [{ state: "checking" }, { state: "ready", key: KEY, plan: "once", email: "mara@example.com" }];
  await open(page, "/welcome?checkout=1&customer_session_token=not-for-the-history");
  await expect(page.getByRole("heading", { name: "Checking your payment" })).toBeVisible();
  await expect(page).toHaveURL(/\/welcome\?checkout=1$/);
  await expect(page.getByRole("heading", { name: "You're in" })).toBeVisible();
  await expect(page.locator("code").filter({ hasText: KEY }).first()).toBeVisible();
  for (const [state, title] of [["failed", "The payment didn't go through"], ["elsewhere", "Your key is in your account"]]) {
    now.bought = [{ state }];
    await open(page, "/welcome?checkout=1");
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
  }
});

test("the bookmark beside View preview saves a product, also with a dialog open over it", async ({ page, context, baseURL }) => {
  const now = await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  await open(page, "/products/ai-assistant-app");
  const save = page.getByRole("button", { name: "Save AI assistant app" });
  await expect(save).toHaveAttribute("aria-pressed", "false");
  await save.click();
  await expect(save).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => now.saved).toEqual(["products/ai-assistant-app"]);
  /* The address is the one of the flow now, and the bookmark is still the product's. */
  await page.getByRole("tab", { name: /^Flows/ }).click();
  await page.getByRole("tabpanel", { name: /^Flows/ }).getByRole("link").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(save).toHaveAttribute("aria-pressed", "true");
  await save.press("Enter");
  await expect(save).toHaveAttribute("aria-pressed", "false");
  await expect.poll(() => now.saved).toEqual([]);
});

test("someone who is signed in has a menu in the header, and saves a page", async ({ page, context, baseURL }) => {
  const now = await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  await open(page, "/screens/pill-auth-screen");
  const save = page.getByRole("button", { name: "Save", exact: true });
  await save.click();
  await expect(page.getByRole("button", { name: "Saved" })).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => now.saved).toEqual(["screens/pill-auth-screen"]);
  const menu = page.getByRole("button", { name: "Your account" });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menu").getByText("mara@example.com")).toBeVisible();
  await expect(page.getByRole("menuitem", { name: "License key" })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await page.keyboard.press("Enter");
  await page.getByRole("menuitem", { name: "Saved" }).click();
  await page.waitForURL("**/account#saved");
  await expect(page.getByRole("link", { name: "Pill auth" })).toBeVisible();
});

test("Save changes before the server answers, says nothing when it worked, and goes back when it didn't", async ({ page, context, baseURL }) => {
  const now = await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  let answer = () => {};
  const slow = new Promise<void>((resolve) => (answer = resolve));
  await page.route("**/api/account/saved/**", async (route) => {
    await slow;
    await route.fallback();
  });
  await open(page, "/screens/pill-auth-screen");
  const save = page.getByRole("button", { name: /^Saved?$/ });
  const toasts = page.locator("[data-sonner-toast]");
  await save.focus();
  await page.keyboard.press("Enter");
  await expect(save).toHaveText("Saved");
  await expect(save).toBeFocused();
  await expect(page.getByRole("status").filter({ hasText: "Pill auth saved" })).toHaveCount(1);
  expect(now.saved).toEqual([]);
  /* Two more presses while the first is on its way end where the last one left it. */
  await save.click();
  await save.click();
  await expect(save).toHaveAttribute("aria-pressed", "true");
  answer();
  await expect.poll(() => now.saved).toEqual(["screens/pill-auth-screen"]);
  await expect(toasts).toHaveCount(0);

  now.down = true;
  await save.click();
  await expect(page.getByText("Pill auth is still saved")).toBeVisible();
  await expect(save).toHaveText("Saved");
  now.down = false;
  await save.click();
  await expect(save).toHaveText("Save");
  await expect.poll(() => now.saved).toEqual([]);
  await expect(toasts).toHaveCount(0);
  now.down = true;
  await save.click();
  await expect(page.getByText("Pill auth wasn't saved")).toBeVisible();
  await expect(save).toHaveAttribute("aria-pressed", "false");
});

test("a save that fails at once, with no connection, still says so", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  await page.addInitScript(() => {
    const ask = window.fetch;
    window.fetch = (...what) => (String(what[0]).includes("/account/saved/") ? Promise.reject(new TypeError("offline")) : ask(...what));
  });
  await open(page, "/screens/pill-auth-screen");
  const save = page.getByRole("button", { name: "Save", exact: true });
  for (let time = 0; time < 2; time++) {
    await save.click();
    await expect(page.getByText("Pill auth wasn't saved")).toBeVisible();
    await expect(page.getByText("Check your connection and try again.")).toBeVisible();
    await expect(save).toHaveAttribute("aria-pressed", "false");
  }
});

test("going to the account right after a press on Save shows it there", async ({ page, context, baseURL }) => {
  const now = await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  let answer = () => {};
  const slow = new Promise<void>((resolve) => (answer = resolve));
  await page.route("**/api/account/saved/**", async (route) => {
    await slow;
    await route.fallback();
  });
  await open(page, "/screens/pill-auth-screen");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await page.getByRole("button", { name: "Your account" }).click();
  await page.getByRole("menuitem", { name: "Saved" }).click();
  const pill = page.getByRole("link", { name: "Pill auth" });
  await expect(pill).toBeVisible();
  await page.getByRole("button", { name: "Remove Pill auth" }).click();
  await expect(pill).toHaveCount(0);
  answer();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(pill).toBeVisible();
  await expect.poll(() => now.saved).toEqual(["screens/pill-auth-screen"]);
});

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAFklEQVR4nGNkaGhgYGBgYmBgYGBgAAALqgEE5z0TngAAAABJRU5ErkJggg==", "base64");
const PICTURE = "https://lh3.googleusercontent.com/a/mara=s96-c";
const google = (page: Page, headers: Record<string, string> = { "access-control-allow-origin": "*" }) => page.route("https://lh3.googleusercontent.com/**", (route) => route.fulfill({ contentType: "image/png", headers, body: PNG }));
/** What the header draws of someone, from the styles on <html>. */
const drawn = (page: Page) =>
  page.evaluate(() => {
    const { style } = document.documentElement;
    return { image: style.getPropertyValue("--face").slice(0, 19), letters: style.getPropertyValue("--face-letters") };
  });
/**
 * Opens a page whose code never arrives: what is there is what people see first. It is in a window
 * of its own with the same cookies, because Safari's engine remembers a script that didn't load.
 */
async function first({ page, browser, baseURL }: { page: Page; browser: Browser; baseURL?: string }, path: string, look: (bare: Page) => Promise<void>) {
  const context = await browser.newContext({ baseURL, viewport: page.viewportSize(), storageState: await page.context().storageState() });
  const bare = await context.newPage();
  await bare.route("**/_next/static/**/*.js*", (route) => route.abort());
  await bare.goto(path, { waitUntil: "domcontentloaded" });
  await look(bare);
  await context.close();
}
/** What only a visitor sees at the end of the header. It is the second one while accounts are off. */
const forVisitors = (page: Page) => page.getByRole("banner").getByRole("button", { name: "Join free" }).or(page.getByRole("banner").getByRole("link", { name: "Get started" }));
const me = (page: Page) => page.getByRole("button", { name: "Your account" });

test("the picture from Google is in the header, the menu and the account, and goes after signing out", async ({ page, context, baseURL }) => {
  await google(page);
  const now = await server(page, { email: "mara@example.com", name: "Mara Stone", picture: PICTURE });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  await open(page, "/pricing");
  const button = page.getByRole("button", { name: "Your account" });
  await expect.poll(() => drawn(page)).toEqual({ image: "url(data:image/png;", letters: "" });
  await button.click();
  const menu = page.getByRole("menu");
  await expect(menu.getByText("Mara Stone")).toBeVisible();
  await expect(menu.getByText("mara@example.com")).toBeVisible();
  await page.keyboard.press("Escape");

  /* The next page has it without a question. The mouse goes away first: on the button it asks for the menu ahead. */
  await page.mouse.move(400, 400);
  now.asked.length = 0;
  await open(page, "/docs");
  await expect(button).toBeVisible();
  expect((await drawn(page)).image).toContain("data:image/png");
  expect(now.asked).toEqual([]);

  await open(page, "/account");
  await expect(page.getByRole("heading", { name: "Mara Stone" })).toBeVisible();
  await page.getByRole("tab", { name: "Settings" }).click();
  await page.getByRole("button", { name: "Sign out" }).click();
  await page.waitForURL((url) => url.pathname === "/");
  expect(await page.evaluate(() => localStorage.getItem("plain-face"))).toBeNull();
});

test("the first thing on any page is the right end of the header, before its code is there", async ({ page, context, browser, baseURL }) => {
  await google(page);
  await server(page, { email: "mara@example.com", name: "Mara Stone", picture: PICTURE });
  const at = { page, browser, baseURL };
  const pages = ["/", "/pricing", "/docs", "/components/button"];
  for (const path of pages)
    await first(at, path, async (bare) => {
      await expect(forVisitors(bare), path).toBeVisible();
      await expect(me(bare), path).toBeHidden();
    });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  await open(page, "/pricing");
  await expect.poll(async () => (await drawn(page)).image).toContain("data:image/png");
  for (const path of pages)
    await first(at, path, async (bare) => {
      await expect(me(bare), path).toBeVisible();
      await expect(forVisitors(bare), path).toBeHidden();
      expect((await drawn(bare)).image, path).toContain("data:image/png");
    });
  await context.addCookies([{ name: "plain_account", value: "pro", url: baseURL! }]);
  await first(at, "/pricing", async (bare) => {
    await expect(me(bare)).toBeVisible();
    await expect(bare.getByRole("banner").getByRole("link", { name: "Unlock Pro" })).toBeHidden();
  });
  /* The session ran out: a visitor again, and nothing of Mara is left for the next person. */
  await context.clearCookies();
  await first(at, "/pricing", async (bare) => {
    await expect(forVisitors(bare)).toBeVisible();
    await expect(me(bare)).toBeHidden();
    expect(await bare.evaluate(() => localStorage.getItem("plain-face"))).toBeNull();
  });
});

test("coming back from Google never shows Join free, and brings the picture along", async ({ page, context, browser, baseURL }) => {
  await google(page);
  const now = await server(page, { email: "mara@example.com", name: "Mara Stone", picture: PICTURE });
  let answer = () => {};
  const held = new Promise<void>((go) => (answer = go));
  await page.route(/\/api\/account$/, async (route) => {
    await held;
    await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
    await route.fallback();
  });
  await first({ page, browser, baseURL }, "/signin?done", async (bare) => {
    await expect(me(bare)).toBeVisible();
    await expect(forVisitors(bare)).toBeHidden();
  });
  const asked = page.waitForRequest(/\/api\/account$/);
  await page.goto("/signin?done");
  await asked;
  await expect(me(page)).toBeVisible();
  await expect(forVisitors(page)).toBeHidden();
  answer();
  await page.waitForURL("**/account");
  await expect(me(page)).toBeVisible();
  /* The way here waits 0.8 seconds for the picture. A slower one comes on this page. */
  await expect.poll(async () => (await drawn(page)).image).toContain("data:image/png");
  await expect(page.getByRole("heading", { name: "Mara Stone" })).toBeVisible();

  /* An old address of the same kind, with nobody signed in. */
  await page.unroute(/\/api\/account$/);
  now.email = undefined;
  await context.clearCookies();
  await page.goto("/signin?done");
  await page.waitForURL("**/signin?next=/account");
  await expect(forVisitors(page)).toBeVisible();
  await expect(me(page)).toBeHidden();
});

test("the header follows someone who signs out, or in as another person, in another tab", async ({ page, context, baseURL }) => {
  const here = await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  await open(page, "/pricing");
  await expect.poll(async () => (await drawn(page)).letters).toBe('"M"');
  const other = await context.newPage();
  const there = await server(other, { email: "mara@example.com" });
  await open(other, "/account#settings");
  await context.clearCookies();
  await other.getByRole("button", { name: "Sign out" }).click();
  await other.waitForURL((url) => url.pathname === "/");
  await expect(forVisitors(page)).toBeVisible();
  await expect(page.getByRole("button", { name: "Your account" })).toBeHidden();
  /* It is one server for both tabs, and the first one can ask it too. */
  here.email = there.email = "joe@example.com";
  await context.addCookies([{ name: "plain_account", value: "pro", url: baseURL! }]);
  await open(other, "/pricing");
  await expect.poll(async () => (await drawn(page)).letters).toBe('"J"');
  await expect(page.getByRole("button", { name: "Your account" })).toBeVisible();
  await expect(forVisitors(page)).toBeHidden();
  await other.close();
});

test("the menu opens each part of the account, from the account itself, from another page and with Back", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "plain_account", value: "pro", url: baseURL! }]);
  await server(page, { email: "mara@example.com", purchase: YEARLY });
  const button = page.getByRole("button", { name: "Your account" });
  const tab = (name: string) => expect(page.getByRole("tab", { name })).toHaveAttribute("aria-selected", "true");
  const PARTS = [["Saved", "Saved"], ["Settings", "Settings"], ["License key", "Pro"]] as const;
  await open(page, "/account");
  await tab("Pro");
  /* The menu loads on hover, and takes the place of the button. A press that is held meanwhile still counts. */
  await button.hover();
  await page.mouse.down();
  await expect(page.getByRole("menuitem", { name: "Saved" })).toBeVisible();
  await page.mouse.up();
  await expect(page.getByRole("menuitem", { name: "Saved" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
  for (const [item, name] of PARTS) {
    await button.click();
    await page.getByRole("menuitem", { name: item }).click();
    await tab(name);
    await expect(page.getByRole("menu")).toHaveCount(0);
  }
  /* A tab pressed by hand, and then the menu back to where it was. */
  await page.getByRole("tab", { name: "Saved" }).click();
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menuitem", { name: "License key" })).toBeFocused();
  await page.keyboard.press("Enter");
  await tab("Pro");
  await page.goBack();
  await tab("Saved");
  await page.goForward();
  await tab("Pro");
  /* Back from another page finds the part that was open. */
  await page.getByRole("contentinfo").getByRole("link", { name: "Pricing" }).click();
  await page.waitForURL("**/pricing");
  await expect(page.getByRole("tab", { name: "Pro" })).toHaveCount(0);
  await page.goBack();
  await tab("Pro");
  for (const [item, name] of PARTS) {
    await open(page, "/pricing");
    await button.click();
    await page.getByRole("menuitem", { name: item }).click();
    await page.waitForURL("**/account#*");
    await tab(name);
    await page.reload();
    await tab(name);
  }
});

test("without a picture, or with one that doesn't load, the header shows letters", async ({ page, context, baseURL }) => {
  await page.route("https://lh3.googleusercontent.com/**", (route) => route.abort());
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  const now = await server(page, { email: "mara@example.com" });
  await open(page, "/account");
  const button = page.getByRole("button", { name: "Your account" });
  await expect.poll(async () => (await drawn(page)).letters).toBe('"M"');
  await expect(page.getByRole("heading", { name: "Your account" })).toBeVisible();
  Object.assign(now, { name: "Mara Lee Stone", picture: GONE });
  await open(page, "/account");
  await expect(button).toHaveText("MS");
  await expect(button.locator("img")).toHaveCount(0);
});

test("a visitor sees nothing about accounts while they are off", async ({ page }) => {
  test.skip(process.env.NEXT_PUBLIC_ACCOUNTS === "1", "They are on in this build");
  const now = await server(page);
  await open(page, "/screens/pill-auth-screen");
  await expect(page.getByRole("button", { name: /^(Save|Join free|Your account)$/ })).toHaveCount(0);
  expect(now.asked).toEqual([]);
});

test("a window of the account is closed when someone comes back to the page", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com", purchase: YEARLY });
  await context.addCookies([{ name: "plain_account", value: "pro", url: baseURL! }]);
  await open(page, "/pro");
  await page.getByRole("button", { name: "Your account" }).click();
  await page.getByRole("menuitem", { name: "Settings" }).click();
  const ask = page.getByRole("dialog", { name: "Delete your account?" });
  await page.getByRole("button", { name: "Delete" }).click();
  await expect(ask).toBeVisible();
  await page.goBack();
  await page.waitForURL("**/pro");
  await expect(ask).toHaveCount(0);
  await page.goForward();
  await page.waitForURL("**/account#settings");
  await expect(page.getByRole("button", { name: "Delete" })).toBeVisible();
  await expect(ask).toHaveCount(0);
});

test("someone who is signed in opens the library in place of the landing page, and signing out brings that back", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com", saved: ["products/ai-assistant-app/composer", "products/ai-assistant-app/flow-sign-up", "screens/sky-auth-screen"] });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  /* The right one is there before any script of the page has run. */
  await page.goto("/", { waitUntil: "commit" });
  const landing = page.getByRole("heading", { name: /^Launch your/ });
  await expect(page.getByRole("heading", { level: 1, name: "The library" })).toBeAttached();
  await expect(landing).toBeHidden();
  /* A press before the page has started does nothing. */
  await ready(page);
  await settled(page);
  const library = page.getByRole("region", { name: "The library" });
  const cards = library.getByRole("listitem").filter({ has: page.locator("img") });
  await expect(cards).toHaveCount(12);
  /* Whoever goes on with the keyboard gets a button for more. */
  await page.keyboard.press("Tab");
  await library.getByRole("button", { name: "Show more" }).press("Enter");
  await expect(cards.nth(23)).toBeAttached();
  /* What is saved, the newest first. */
  await library.getByRole("button", { name: "Saved" }).press("Enter");
  await expect(cards).toHaveCount(3);
  await expect(cards.first().getByRole("link")).toHaveAttribute("href", "/products/ai-assistant-app/composer");
  await library.getByRole("button", { name: "Free", exact: true }).press("Enter");
  await expect(cards).toHaveCount(1);

  await page.getByRole("button", { name: "Your account" }).click();
  await context.clearCookies();
  await page.getByRole("menuitem", { name: "Sign out" }).click();
  await expect(landing).toBeVisible();
  /* What they saved is gone with them. */
  await expect(library).toBeHidden();
  await expect(page.getByRole("region", { name: "The library", includeHidden: true }).getByRole("button", { name: "Latest", includeHidden: true })).toHaveAttribute("aria-pressed", "true");
});

test("the library adds pictures when someone reaches its end, and going back keeps the place", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  /* The next ones come when the test says so, and until then the end of the list says that they load. */
  let send = () => {};
  const asked = new Promise<void>((resolve) => (send = resolve));
  await page.route("**/api/cards/latest-all-0", async (route) => {
    await asked;
    await route.continue();
  });
  /* `open` waits until the page listens. A key before that is one the list never heard. */
  await open(page, "/");
  await settled(page);
  const library = page.getByRole("region", { name: "The library" });
  const cards = library.getByRole("listitem").filter({ has: page.locator("img") });
  const loading = library.getByText("Loading more");

  /* End goes past the list to the footer, and nothing is added. */
  const footer = page.getByRole("contentinfo");
  await page.keyboard.press("End");
  await expect(footer.getByRole("link", { name: "Screens", exact: true })).toBeInViewport();
  await expect(library.getByRole("button", { name: "Show more" })).toBeAttached();
  await expect(library.getByText("12 of ")).toBeAttached();

  await page.mouse.move(400, 400);
  await expect(async () => {
    await page.mouse.wheel(0, -100);
    await expect(loading).toBeInViewport({ timeout: 100 });
  }).toPass();
  await expect(cards).toHaveCount(12);
  send();
  await expect(cards.nth(23)).toBeAttached();

  const link = cards.nth(20).getByRole("link");
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await expect(page).not.toHaveURL(/\/$/);
  await page.goBack();
  await expect(link).toBeInViewport();
});

test("the library gets to its end, and says so", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  /* The site was published again between two files: a card comes twice, and the last file has nothing left. */
  await page.route("**/api/cards/latest-all-1", async (route) => {
    const [first, second] = await Promise.all(["0", "1"].map(async (n) => (await route.fetch({ url: `${baseURL}/api/cards/latest-all-${n}` })).json()));
    await route.fulfill({ json: { ...second, cards: [first.cards.at(-1), ...second.cards.slice(1)] } });
  });
  await page.route("**/api/cards/latest-all-2", (route) => route.fulfill({ json: { total: 95, cards: [] } }));
  await open(page, "/");
  await settled(page);
  const library = page.getByRole("region", { name: "The library" });
  const cards = library.getByRole("listitem").filter({ has: page.locator("img") });
  const end = library.getByText(/^That is all/);
  await library.getByRole("button", { name: "Latest" }).focus();
  await page.keyboard.press("Tab");
  const more = library.getByRole("button", { name: "Show more" });
  await expect(async () => {
    if (await more.isVisible()) await more.press("Enter");
    await expect(end).toBeVisible({ timeout: 100 });
  }).toPass();
  await expect(end).toHaveText("That is all 95.");
  await expect(cards).toHaveCount(95);
  await expect(more).toHaveCount(0);
  /* The button is gone, and the keyboard goes on from the same place. */
  await expect(end.locator("..")).toBeFocused();
});

test("the library keeps its pictures when the rest does not load, and tries again", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  await page.route("**/api/cards/**", (route) => route.abort());
  await open(page, "/");
  await settled(page);
  const library = page.getByRole("region", { name: "The library" });
  const cards = library.getByRole("listitem").filter({ has: page.locator("img") });
  await expect(library.getByText("The next ones did not load.")).toBeVisible();
  await expect(cards).toHaveCount(12);
  await page.unroute("**/api/cards/**");
  await library.getByRole("button", { name: "Try again" }).press("Enter");
  await expect(cards.nth(23)).toBeAttached();
});

test("the row on the home page goes on past the filter button on a phone, and a picked word comes into sight", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  for (const width of [360, 375, 390, 402, 430]) {
    await page.setViewportSize({ width, height: 800 });
    await open(page, "/");
    const library = page.getByRole("region", { name: "The library" });
    const filter = library.getByRole("button", { name: "Filter" });
    const saved = library.getByRole("button", { name: "Saved" });
    /** How far the end of a word is from where the row stops. */
    const room = async (word: Locator) => (await filter.boundingBox())!.x - (await word.boundingBox())!.x - (await word.boundingBox())!.width;
    /* The last word is cut, which is what says that there is more. */
    expect(await room(saved)).toBeLessThan(0);
    await saved.press("Enter");
    await expect(saved).toHaveAttribute("aria-pressed", "true");
    await expect.poll(() => room(saved)).toBeGreaterThanOrEqual(0);
    /* Also when the button gets a word and takes more of the row. */
    await filter.press("Enter");
    await page.getByRole("menuitemradio", { name: "Free" }).press("Enter");
    await expect(filter).toHaveText("Free");
    await expect.poll(() => room(saved)).toBeGreaterThanOrEqual(0);
    /* Until the menu is gone, the keyboard goes back to its button. */
    await expect(page.getByRole("menu")).toBeHidden();
    await expect(filter).toBeFocused();
    await library.getByRole("button", { name: "Latest" }).press("Enter");
    await expect.poll(async () => (await library.getByRole("button", { name: "Latest" }).boundingBox())!.x).toBeGreaterThanOrEqual(0);
  }
});

test("someone who has Pro is never asked to buy it, from the first paint, and is again when it ends", async ({ page, context, browser, baseURL }) => {
  const now = await server(page, { email: "mara@example.com", purchase: YEARLY });
  const at = { page, browser, baseURL };
  const cookie = (value: string) => context.addCookies([{ name: "plain_account", value, url: baseURL! }]);
  const badges = (on: Page) => on.locator(".pro-badge:visible");
  const offers = (on: Page) => on.getByRole("main").getByRole("link", { name: /Unlock Pro|See pricing|a year$/ }).or(on.getByRole("main").getByRole("button", { name: /Unlock Pro/ }));
  const command = (on: Page, text: string) => on.getByRole("main").getByText(text, { exact: true });
  const PAGES = ["/products", "/products/ai-assistant-app", "/products/ai-assistant-app/chat-screen", "/screens", "/blocks", "/components", "/skills"];

  for (const who of ["", "free"]) {
    if (who) await cookie(who);
    for (const path of PAGES)
      await first(at, path, async (bare) => {
        await expect(badges(bare).first(), `${who} ${path}`).toBeVisible();
        await expect(bare.getByText("Included in your Pro."), `${who} ${path}`).toBeHidden();
      });
  }
  await cookie("pro");
  for (const path of [...PAGES, "/pricing", "/pro"])
    await first(at, path, async (bare) => {
      /* On these two it is the name of the plan. */
      await expect(badges(bare), path).toHaveCount(path === "/pricing" || path === "/pro" ? 1 : 0);
      await expect(offers(bare).filter({ visible: true }), path).toHaveCount(0);
    });

  await open(page, "/products/ai-assistant-app");
  await expect(command(page, "npx shadcn@latest add @plain-pro/loft-app")).toBeVisible();
  await page.getByRole("tab", { name: /^Flows/ }).click();
  await page.getByRole("link", { name: "Sign up", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByText(/^npx shadcn@latest add @plain-pro\/loft-\S+( @plain-pro\/loft-\S+)*$/)).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Unlock Pro" })).toBeHidden();
  await page.keyboard.press("Escape");

  /* The plan ended. The browser finds out when its last answer is half a day old. */
  now.purchase!.pro = false;
  await page.route(/\/api\/account$/, async (route) => {
    await cookie("free");
    await route.fallback();
  });
  await page.evaluate(() => localStorage.setItem("plain-face", JSON.stringify({ ...JSON.parse(localStorage.getItem("plain-face")!), at: Date.now() - 13 * 3_600_000 })));
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 }).getByText("Pro", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "From $79 a year" })).toBeVisible();
  await expect(command(page, "npx shadcn@latest add @plain-pro/loft-app")).toBeHidden();
});
