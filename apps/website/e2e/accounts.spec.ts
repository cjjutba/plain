import AxeBuilder from "@axe-core/playwright";
import type { Browser, BrowserContext, Frame, Locator, Page } from "@playwright/test";

import { ON_SALE } from "../lib/pricing";
import { PEOPLE, SIZES, expect, open, pick, ready, settled, test, wheel } from "./test";

/*
 * Joining, the account and the page after paying. The account server is not in this
 * repository, so a small one in the test answers for it, with the same words.
 */
const CODE = "482913";
const KEY = "PLAIN-SAMPLE-7F3K-92QD";

type Purchase = { pro: boolean; key?: string; plan?: "once" | "yearly"; renewal?: { state: string; until: string }; receipts: unknown[]; yearly?: { state: string; until: string } };
const RECEIPT = { id: "order-1", date: "2026-12-24T09:00:00Z", amount: 7900, currency: "usd", refunded: false };
const YEARLY: Purchase = { pro: true, key: KEY, plan: "yearly", renewal: { state: "on", until: "2027-12-24T09:00:00Z" }, receipts: [RECEIPT] };

async function server(page: Page, start: { email?: string; name?: string; picture?: string; saved?: string[]; purchase?: Purchase } = {}) {
  const now = { email: start.email, name: start.name, picture: start.picture, news: false, saved: start.saved ?? [], purchase: start.purchase && { ...start.purchase }, down: false, bought: [] as unknown[], /** What each question for a receipt gets. The last one stays. */ receipt: [{}] as { url?: string; error?: string; status?: number }[], asked: [] as string[] };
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
      return answer(one, one.status ?? (one.url ? 200 : one.error ? 503 : 202));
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
 * says it about a picture that a test takes away. Safari's engine names the picture of someone by a
 * number while the page reads it, and reports that number when the page is left in between.
 */
const GONE = "https://lh3.googleusercontent.com/a/gone";
test.afterEach(({ problems }) => {
  const rest = problems.filter((one) => !one.includes(GONE) && !/^(\d{3} for \S+\/api\/|The console says: Failed to load resource|The page threw: \S+\/(api\/\S+|[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}) due to access control checks\.$)/.test(one));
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
      /* It is a window over the library, and not a page. */
      await expect(page.getByRole("dialog", { name: "Join or sign in" }).getByRole("heading", { name: "Sign in to Plain UI" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Library", includeHidden: true })).toBeVisible();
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
      await expect(page.getByRole("tab", { name: "License" })).toHaveAttribute("aria-selected", "true");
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
      await open(page, "/account#billing");
      const said = "That didn't work. Try again in a minute.";
      now.receipt = [{ error: said }];
      await page.getByRole("button", { name: "Open the receipt of 24 Dec 2026" }).click();
      await expect(page.getByRole("alert").filter({ hasText: said })).toBeVisible();
      await expect(page).toHaveURL(/\/account#billing$/);

      now.receipt = [{}, {}, { url: "/docs" }];
      const asked = now.asked.length;
      await page.getByRole("button", { name: "Try again to open the receipt of 24 Dec 2026" }).click();
      await expect(page.getByText(said)).toHaveCount(0);
      await page.waitForURL("**/docs");
      expect(now.asked.slice(asked).filter((one) => one.includes("/receipt/order-1"))).toHaveLength(3);
    });

    test("a receipt that there is none of is not offered again", async ({ page }) => {
      const now = await server(page, { email: "mara@example.com", purchase: YEARLY });
      await open(page, "/account#billing");
      const said = "There is no receipt for this order. Write to support@plainui.dev if you need one.";
      now.receipt = [{ error: said, status: 404 }];
      const button = page.getByRole("button", { name: "Open the receipt of 24 Dec 2026" });
      await button.click();
      await expect(page.getByRole("alert").filter({ hasText: said })).toBeVisible();
      await expect(button).toHaveText("Open");
    });

    test("an order that cost nothing has no receipt to open", async ({ page }) => {
      await server(page, { email: "mara@example.com", purchase: { pro: true, key: KEY, plan: "once", receipts: [{ ...RECEIPT, amount: 0 }] } });
      await open(page, "/account#billing");
      await expect(page.getByRole("listitem").filter({ hasText: "24 Dec 2026" })).toHaveText(/\$0\s*Free, so no receipt$/);
      await expect(page.getByRole("button", { name: /receipt of/ })).toHaveCount(0);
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

const signIn = (page: Page) => page.getByRole("dialog", { name: "Join or sign in" });

for (const [from, path] of [
  ["the account", "/account#billing"],
  ["the old page", "/signin"],
  ["Google", "/signin?google=failed"],
  ["an email", `/signin#email=mara%40example.com&code=${CODE}`],
] as const)
  test(`closing the window to sign in leaves the library, and it does not come back, from ${from}`, async ({ page }) => {
    await server(page);
    await open(page, "/pricing");
    await page.goto(path);
    await expect(signIn(page)).toBeVisible();
    await page.keyboard.press("Escape");
    await page.waitForURL("**/library");
    await expect(signIn(page)).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Library", exact: true })).toBeVisible();
    /* Its address is the plain one, so a reload has nothing to open. Safari's engine stops now and then when a list is left while its pictures come, on any page of the site. */
    await expect(page.getByRole("button", { name: "Join free" })).toBeVisible();
    await page.waitForFunction(() => [...document.images].every((one) => one.complete || one.getBoundingClientRect().top > innerHeight || !one.checkVisibility()));
    await page.goBack();
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(signIn(page)).toHaveCount(0);
  });

test("the part of the account someone asked for opens after signing in", async ({ page }) => {
  await server(page);
  await page.goto("/account#billing");
  await page.getByRole("textbox", { name: "Email" }).fill("mara@example.com");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("textbox", { name: "6 digit code" })).toBeFocused();
  await page.keyboard.type(CODE);
  await page.waitForURL("**/account#billing");
  await expect(page.getByRole("tab", { name: "Billing" })).toHaveAttribute("aria-selected", "true");
});

test("a late answer about the account takes nobody off the page they went to", async ({ page, context, baseURL }) => {
  const now = await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  for (const [path, email] of [["/signin?next=/account", "mara@example.com"], ["/signin?next=/account", undefined], ["/account", undefined]] as const) {
    now.email = email;
    let answer = () => {};
    const held = new Promise<void>((go) => (answer = go));
    await page.route(/\/api\/account$/, async (route) => {
      await held;
      await route.fallback();
    });
    const asked = page.waitForRequest(/\/api\/account$/);
    await page.goto(path);
    await asked;
    /* Before the page's code listens, a link loads a whole new page, and the question goes away with the old one. */
    await ready(page);
    await page.evaluate(() => document.querySelector<HTMLAnchorElement>('a[href="/pricing"]')!.click());
    await page.waitForURL("**/pricing");
    const came = page.waitForResponse(/\/api\/account$/);
    answer();
    await came;
    /* Anything that still moves people does it before the next page has been drawn twice. */
    await page.evaluate(() => new Promise((go) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(go)))));
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(signIn(page)).toHaveCount(0);
    await page.unroute(/\/api\/account$/);
  }
});

test("nothing in the library opens before the window to sign in is there", async ({ page, context, baseURL }) => {
  await server(page);
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  let answer = () => {};
  const held = new Promise<void>((go) => (answer = go));
  await page.route(/\/api\/account$/, async (route) => {
    await held;
    await route.fallback();
  });
  const asked = page.waitForRequest(/\/api\/account$/);
  await page.goto("/signin");
  await asked;
  const card = (await page.locator("[data-item-link]").first().boundingBox())!;
  await page.mouse.click(card.x + card.width / 2, card.y + card.height / 2);
  answer();
  await expect(signIn(page)).toBeVisible();
  await expect(page).toHaveURL(/\/signin$/);
  await page.keyboard.press("Escape");
  await page.waitForURL("**/library");
});

test("a link in the window to sign in leads there, and Back opens it again", async ({ page }) => {
  await server(page);
  await open(page, "/signin?next=/account");
  await signIn(page).getByRole("link", { name: "What we keep about you" }).click();
  await page.waitForURL("**/privacy");
  await expect(signIn(page)).toHaveCount(0);
  await page.goBack();
  await page.waitForURL("**/signin?next=/account");
  await expect(signIn(page)).toBeVisible();
});

test("a second email opened in the same tab takes the place of the first", async ({ page }) => {
  await server(page);
  await open(page, "/signin#email=mara%40example.com&code=000000");
  await expect(signIn(page).getByText("mara@example.com")).toBeVisible();
  await page.evaluate((code) => (window.location.hash = `email=joe%40example.com&code=${code}`), CODE);
  await expect(signIn(page).getByText("joe@example.com")).toBeVisible();
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL("**/account");
});

test("signing in from the page after paying is a window over it", async ({ page }) => {
  const now = await server(page);
  now.bought = [{ state: "elsewhere" }];
  await open(page, "/welcome?checkout=1");
  const link = page.getByRole("link", { name: "Sign in" });
  await link.click();
  await expect(signIn(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(signIn(page)).toHaveCount(0);
  await expect(link).toBeFocused();
  await expect(page).toHaveURL(/\/welcome\?checkout=1$/);
});

test("someone who is signed in goes from the page after paying to their account", async ({ page, context, baseURL }) => {
  const now = await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  now.bought = [{ state: "elsewhere" }];
  await open(page, "/welcome?checkout=1");
  await expect(page.getByRole("main").getByRole("link", { name: "Sign in" })).toHaveCount(0);
  await page.getByRole("link", { name: "Open your account" }).click();
  await expect(page).toHaveURL(/\/account$/);
});

test("Saved in the library asks a visitor to join, and leads to what they saved", async ({ page }) => {
  await server(page, { saved: ["components/button"] });
  await open(page, "/library");
  const saved = page.getByRole("button", { name: "Saved", exact: true });
  await saved.click();
  await expect(page.getByRole("heading", { name: "Join to save" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(signIn(page)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Latest", exact: true })).toHaveAttribute("aria-pressed", "true");
  await saved.click();
  await page.getByLabel("Email", { exact: true }).fill("mara@example.com");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("textbox", { name: "6 digit code" })).toBeFocused();
  await page.keyboard.type(CODE);
  await page.waitForURL("**/account#saved");
  await expect(page.getByRole("tab", { name: "Saved" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("heading", { name: "Button", exact: true })).toBeVisible();
});

test("on a phone the picked part of the account is in sight in its row", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com", purchase: YEARLY });
  await context.addCookies([{ name: "plain_account", value: "pro", url: baseURL! }]);
  await page.setViewportSize(SIZES.phone);
  for (const [part, name] of [["settings", "Settings"], ["news", "What's new"], ["downloads", "Downloads"]]) {
    await open(page, `/account#${part}`);
    const tab = page.getByRole("tab", { name });
    await expect(tab).toHaveAttribute("aria-selected", "true");
    /* The row can stop between two pixels. */
    await expect(tab).toBeInViewport({ ratio: 0.95 });
  }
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
  /* While the sale of lib/pricing.ts runs, which the form says. */
  await page.clock.setFixedTime(new Date("2027-01-05T10:00:00Z"));
  const now = await server(page);
  const paid: (string | null)[] = [];
  await page.route("**/api/buy", (route) => {
    paid.push(route.request().postData());
    return route.fulfill({ contentType: "text/html", body: "<title>Checkout</title>" });
  });
  /* They pressed the button of Pro, and Google sent them back. */
  await page.addInitScript(() => {
    if (location.pathname === "/signin") localStorage.setItem("plain-joining", JSON.stringify({ buy: "once", at: Date.now() }));
  });
  for (const [purchase, lands] of [[undefined, "/api/buy"], [YEARLY, "/account"]] as const) {
    now.purchase = purchase;
    now.email = undefined;
    await open(page, "/signin?google=failed");
    await page.getByRole("textbox", { name: "Email" }).fill("mara@example.com");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("textbox", { name: "6 digit code" })).toBeFocused();
    await page.keyboard.type(CODE);
    await page.waitForURL("**" + lands);
  }
  expect(paid).toEqual(["plan=once&needs=account&sale=on"]);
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
  await expect(page.getByRole("tab", { name: "License" })).toBeVisible();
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

test("a renewal that is not paid yet asks for a card, and never for a second plan", async ({ page }) => {
  const now = await server(page, { email: "mara@example.com" });
  now.purchase = { ...YEARLY, pro: false, key: undefined, renewal: { state: "failed", until: "2027-12-24T09:00:00Z" } };
  await open(page, "/account#billing");
  await expect(page.getByText("Your key is off until it is paid")).toBeVisible();
  await expect(page.getByRole("button", { name: "Update card" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Card and renewal" })).toBeVisible();
  await expect(page.getByText("Your yearly plan ended")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Renew for a year" })).toHaveCount(0);
  await page.getByRole("tab", { name: "License" }).click();
  await expect(page.getByText("Update your card to install again.")).toBeVisible();
});

test("after a refund nobody is told to keep the code", async ({ page }) => {
  const now = await server(page, { email: "mara@example.com" });
  const receipts = [{ ...RECEIPT, refunded: true }];
  for (const plan of [{ plan: undefined, renewal: undefined }, { plan: "yearly" as const, renewal: { state: "ended", until: "2026-12-25T09:00:00Z" } }]) {
    now.purchase = { ...YEARLY, ...plan, pro: false, key: undefined, receipts };
    await open(page, "/account#billing");
    await page.reload();
    await expect(page.getByText("You got your money back")).toBeVisible();
    await expect(page.getByText("delete the Pro code you have")).toBeVisible();
    await expect(page.getByText("yours to keep")).toHaveCount(0);
    await expect(page.getByText("Refunded")).toBeVisible();
    await expect(page.getByText("Stopped", { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Pay yearly" })).toBeVisible();
  }
});

test("someone who paid once sees the yearly plan they had while it still runs, and can manage it", async ({ page }) => {
  const now = await server(page, { email: "mara@example.com" });
  const until = "2027-12-24T09:00:00Z";
  const billing = page.getByRole("button", { name: "Card and renewal" });
  for (const [state, line] of [["off", "Ends 24 Dec 2027"], ["on", "Renews 24 Dec 2027"], ["failed", "Payment due 24 Dec 2027"]]) {
    now.purchase = { ...YEARLY, plan: "once", renewal: undefined, yearly: { state, until } };
    await open(page, "/account#billing");
    await page.reload();
    await expect(page.getByText(line)).toBeVisible();
    await expect(billing).toBeVisible();
    await expect(page.getByText("Pro works until")).toHaveCount(0);
  }
  for (const yearly of [undefined, { state: "ended", until }]) {
    now.purchase = { ...YEARLY, plan: "once", renewal: undefined, yearly };
    await open(page, "/account#billing");
    await page.reload();
    await expect(page.getByText("Never")).toBeVisible();
    await expect(billing).toHaveCount(0);
  }
});

test("every part of the account is as wide as the others, and switching moves nothing around it", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  await page.setViewportSize(SIZES.desktop);
  await open(page, "/account#news");
  const panel = page.getByRole("tabpanel");
  const places = new Set<string>();
  for (const name of ["What's new", "Saved", "Billing", "Downloads", "Settings"]) {
    await page.getByRole("tab", { name }).click();
    await expect(page.getByRole("heading", { level: 2, name, exact: true })).toBeVisible();
    const { x, width } = (await panel.boundingBox())!;
    const title = (await page.getByRole("heading", { level: 1 }).boundingBox())!;
    places.add([x, width, title.x, title.y].map(Math.round).join(" "));
    for (const box of await panel.locator("section").all()) expect(Math.round((await box.boundingBox())!.width), name).toBe(Math.round(width));
  }
  expect([...places]).toHaveLength(1);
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

test("the bookmark beside View preview saves a product, also with a flow open over it", async ({ page, context, baseURL }) => {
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
  await expect(page.locator("[data-item-view=open]")).toBeVisible();
  await page.keyboard.press("Escape");
  /* The page behind takes no keys until the view is back in its card. */
  await expect(page.locator("[data-item-view=open], [data-item-view=leaving]")).toHaveCount(0);
  await expect(save).toHaveAttribute("aria-pressed", "true");
  await save.press("Enter");
  await expect(save).toHaveAttribute("aria-pressed", "false");
  await expect.poll(() => now.saved).toEqual([]);
});

test("someone who is signed in has a menu in the header, and saves a page", async ({ page, context, baseURL }) => {
  const now = await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  await open(page, "/screens/pill-auth-screen");
  const save = page.getByRole("button", { name: "Save Pill auth" });
  await save.click();
  await expect(save).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => now.saved).toEqual(["screens/pill-auth-screen"]);
  /* The page of a screen has no menu at the top. */
  await page.getByRole("link", { name: "Back to the list" }).click();
  await page.waitForURL("**/screens");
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

test("a gradient is saved from its view, and waits in the account", async ({ page, context, baseURL }) => {
  const now = await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  await open(page, "/gradients");
  await page.getByRole("link", { name: "Sunrise" }).click();
  const save = page.getByRole("button", { name: "Save Sunrise" });
  await save.click();
  await expect(save).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => now.saved).toEqual(["gradients/sunrise"]);
  await open(page, "/account#saved");
  await expect(page.getByRole("link", { name: "Sunrise" })).toBeVisible();
});

test("what is saved opens in place in the library and in the account, and one that is taken away there leaves the list after it", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  const view = page.locator("[data-item-view=open]");
  const steps = view.locator("[data-item-steps]").filter({ visible: true });
  for (const [path, home] of [["/library", /\/library$/], ["/account#saved", /\/account#saved$/]] as const) {
    const now = await server(page, { email: "mara@example.com", saved: ["screens/pill-auth-screen", "components/button", "products/ai-assistant-app", "gradients/sunrise", "products/ai-assistant-app/flow-sign-up"] });
    await page.goto("about:blank");
    await open(page, path);
    if (path === "/library") await page.getByRole("button", { name: "Saved", exact: true }).click();
    const main = page.getByRole("main");
    await main.getByRole("link", { name: "Pill auth" }).click();
    await expect(page).toHaveURL(/\/screens\/pill-auth-screen$/);
    /* The whole product has a page of its own, so the arrows leave it out. */
    await expect(steps).toContainText("1 of 4");
    for (const at of [/\/components\/button$/, /\/gradients\/sunrise$/, /\/products\/ai-assistant-app\/flow-sign-up$/]) {
      await steps.getByRole("button", { name: "Next" }).click();
      await expect(page).toHaveURL(at);
    }
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(home);
    await expect(main.getByRole("link", { name: /^Sign up/ })).toBeFocused();

    await main.getByRole("link", { name: "Button" }).click();
    await view.getByRole("button", { name: "Save Button" }).click();
    await expect.poll(() => now.saved).not.toContain("components/button");
    await expect(steps).toContainText("2 of 4");
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(home);
    await expect(page.locator("[data-item-view=open], [data-item-view=leaving]")).toHaveCount(0);
    await expect(main.getByRole("link", { name: "Button" })).toHaveCount(0);
    /* The card before it, or the one that moved up, has the focus now. */
    await expect(main.locator("a[data-item-link]:focus")).toHaveCount(1);
  }
});

test("Back to what was opened from a saved list opens it again, also after so many pages that the list is made anew", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  await server(page, { email: "mara@example.com", saved: ["screens/feed-images-screen", "components/button"] });
  const view = page.locator("[data-item-view=open]");
  for (const path of ["/library", "/account#saved"]) {
    await page.goto("about:blank");
    await open(page, path);
    if (path === "/library") await page.getByRole("button", { name: "Saved", exact: true }).click();
    await page.getByRole("main").getByRole("link", { name: "Feed images" }).click();
    await view.getByRole("link", { name: "Pricing" }).or(view.locator('a[href="/pricing"]')).filter({ visible: true }).first().click();
    await expect(page).toHaveURL(/\/pricing$/);
    const trip = ["/docs", "/skills", "/gradients", "/components"];
    for (const to of trip) {
      await page.locator(`a[href="${to}"]`).filter({ visible: true }).first().click();
      await expect(page).toHaveURL(new RegExp(`${to}$`));
      await settled(page);
    }
    for (const to of [...trip.slice(0, -1).reverse(), "/pricing"]) {
      await page.goBack();
      await expect(page).toHaveURL(new RegExp(`${to}$`));
    }
    await page.goBack();
    await expect(page).toHaveURL(/\/screens\/feed-images-screen$/);
    await expect(view).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(view).toHaveCount(0);
    await expect(page.getByRole("main").getByRole("link", { name: "Feed images" })).toBeVisible();
  }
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
  const save = page.getByRole("button", { name: "Save Pill auth" });
  const toasts = page.locator("[data-sonner-toast]");
  await save.focus();
  await page.keyboard.press("Enter");
  await expect(save).toHaveAttribute("aria-pressed", "true");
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
  await expect(save).toHaveAttribute("aria-pressed", "true");
  now.down = false;
  await save.click();
  await expect(save).toHaveAttribute("aria-pressed", "false");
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
  const save = page.getByRole("button", { name: "Save Pill auth" });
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
  await page.getByRole("button", { name: "Save Pill auth" }).click();
  await page.getByRole("link", { name: "Back to the list" }).click();
  await page.waitForURL("**/screens");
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
  await expect.poll(() => drawn(page)).toEqual({ image: "url(data:image/png;", letters: '"MS"' });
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
  await settled(page);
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
  /* The bar of the docs has nothing for a visitor while accounts are off, so they are not here. */
  const pages = ["/", "/pricing"];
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
    await expect(bare.getByRole("banner").getByRole("link", { name: /^(Unlock Pro|Get notified)$/ })).toBeHidden();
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
  /* The window that says someone is being signed in is over the header, so it is asked for as it looks and not as it is read out. */
  await expect(signIn(page).getByRole("status", { name: "Signing in" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(signIn(page)).toBeVisible();
  await expect(page.getByRole("button", { name: "Your account", includeHidden: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Join free", includeHidden: true })).toBeHidden();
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
  await expect(signIn(page).getByRole("textbox", { name: "Email" })).toBeVisible();
  await page.keyboard.press("Escape");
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
  const PARTS = [["Saved", "Saved"], ["Settings", "Settings"], ["License key", "License"]] as const;
  await open(page, "/account");
  await tab("License");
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
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menuitem", { name: "Saved" })).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(page.getByRole("menuitem", { name: "License key" })).toBeFocused();
  await page.keyboard.press("Enter");
  await tab("License");
  await page.goBack();
  await tab("Saved");
  await page.goForward();
  await tab("License");
  /* Back from another page finds the part that was open. */
  await page.locator('[data-sidebar] a[href="/privacy"]').click();
  await page.waitForURL("**/privacy");
  await expect(page.getByRole("tab", { name: "License" })).toHaveCount(0);
  await page.goBack();
  await tab("License");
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

test.describe("the menu of the picture on a phone", () => {
  test.use({ viewport: SIZES.phone, hasTouch: true });

  const rows = (page: Page) => page.getByRole("dialog", { name: "Your account" }).locator("li").allTextContents();

  for (const [plan, first] of [["free", /^(Unlock Pro|Get notified)$/], ["pro", /^License key$/]] as const)
    test(`it is a sheet as wide as the screen with what someone with ${plan} needs, and closes by Escape, a press outside and a link`, async ({ page, context, baseURL }) => {
      await context.addCookies([{ name: "plain_account", value: plan, url: baseURL! }]);
      await server(page, { email: "mara@example.com", name: "Mara Stone", purchase: plan === "pro" ? YEARLY : undefined });
      await open(page, "/components");
      const sheet = page.getByRole("dialog", { name: "Your account" });
      await expect(me(page)).toHaveAttribute("aria-haspopup", "dialog");
      await me(page).tap();
      await expect(sheet.getByText("mara@example.com")).toBeVisible();
      await settled(page);
      const box = (await sheet.boundingBox())!;
      /* A desktop browser this narrow keeps room for its scrollbar, and a phone has none. */
      const all = (await page.locator("[data-slot=drawer-overlay]").boundingBox())!;
      expect([box.x, box.width, Math.round(box.y + box.height)]).toEqual([0, all.width, 844]);
      const [one, ...rest] = await rows(page);
      expect(one).toMatch(first);
      /* Never on Sign out: a second Enter would do it. */
      await expect(sheet.getByRole("link", { name: first })).toBeFocused();
      expect(rest).toEqual(["Saved", "Downloads", "Billing", "Settings", "Sign out"]);

      await page.keyboard.press("Escape");
      await expect(sheet).toHaveCount(0);
      await expect(me(page)).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(sheet).toBeVisible();
      await settled(page);
      await page.touchscreen.tap(195, 60);
      await expect(sheet).toHaveCount(0);
      await expect(me(page)).toBeFocused();

      await me(page).tap();
      await sheet.getByRole("link", { name: "Settings" }).tap();
      await page.waitForURL("**/account#settings");
      await expect(sheet).toHaveCount(0);
      await expect(page.getByRole("tab", { name: "Settings" })).toHaveAttribute("aria-selected", "true");
      /* From the account itself, where Next says nothing of a new part. */
      await me(page).tap();
      await sheet.getByRole("link", { name: "Downloads" }).tap();
      await expect(page.getByRole("tab", { name: "Downloads" })).toHaveAttribute("aria-selected", "true");
      await expect(sheet).toHaveCount(0);
    });

  test("it follows the pointer, comes back after a short pull and goes after a long one", async ({ page, context, baseURL }) => {
    await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
    await server(page, { email: "mara@example.com" });
    await open(page, "/components");
    await wheel(page, 600);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(300);
    await settled(page);
    const at = await page.evaluate(() => scrollY);
    const sheet = page.getByRole("dialog", { name: "Your account" });
    /* By its place: asked by name, Playwright scrolls the page to where the bar began. */
    const face = (await me(page).boundingBox())!;
    await page.touchscreen.tap(face.x + face.width / 2, face.y + face.height / 2);
    await expect(sheet.getByText("mara@example.com")).toBeVisible();
    await settled(page);
    const top = (await sheet.boundingBox())!.y;
    const pull = async (by: number) => {
      await page.mouse.move(195, top + 40);
      await page.mouse.down();
      /* In steps with a frame between them, as a finger does. A jump counts as a flick. */
      for (let y = 0; y <= by; y += 5) {
        await page.mouse.move(195, top + 40 + y);
        await page.evaluate(() => new Promise((next) => requestAnimationFrame(() => requestAnimationFrame(next))));
      }
      const { y } = (await sheet.boundingBox())!;
      await page.mouse.up();
      return y - top;
    };
    /* The sheet takes no pull in its first half second, so that one that is still coming can be scrolled. */
    await expect.poll(() => pull(40)).toBeGreaterThan(30);
    await expect(sheet).toBeVisible();
    await expect.poll(async () => Math.round((await sheet.boundingBox())!.y - top)).toBe(0);
    await pull(250);
    await expect(sheet).toHaveCount(0);
    await expect(me(page)).toBeFocused();
    expect(await page.evaluate(() => scrollY)).toBe(at);
  });

  test("signing out from it leaves a page that works", async ({ page, context, baseURL }) => {
    await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
    await server(page, { email: "mara@example.com" });
    await page.route("**/api/auth/sign-out", async (route) => {
      await context.clearCookies();
      await route.fallback();
    });
    await open(page, "/components");
    await me(page).tap();
    await page.getByRole("dialog", { name: "Your account" }).getByRole("button", { name: "Sign out" }).tap();
    await expect(me(page)).toBeHidden();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.getByRole("button", { name: "Menu" }).tap();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu.getByRole("link", { name: "Changelog" })).toBeVisible();
    await expect(menu.getByRole("link", { name: "Landing page", exact: true })).toHaveCount(0);
  });

  test("what left it is in the main menu", async ({ page, context, baseURL }) => {
    await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
    await server(page, { email: "mara@example.com" });
    await open(page, "/components");
    await page.getByRole("button", { name: "Menu" }).tap();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu.getByRole("link", { name: "Changelog" })).toHaveAttribute("href", "/docs/changelog");
    await menu.getByRole("button", { name: "List Docs" }).tap();
    await expect(menu.getByRole("link", { name: "MCP server" })).toHaveAttribute("href", "/docs/mcp");
    await expect(menu.getByRole("link", { name: "Landing page", exact: true })).toHaveCount(0);
  });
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
  await expect.poll(async () => (await drawn(page)).letters).toBe('"MS"');
  await expect(button.locator("img")).toHaveCount(0);
});

test.describe("the circle at the top of a phone", () => {
  test.use({ viewport: SIZES.phone });

  test("shows the picture on the first page, after a reload and on the next page, also when the kept one is broken", async ({ page, context, baseURL }) => {
    await google(page);
    await server(page, { email: "mara@example.com", name: "Mara Stone", picture: PICTURE });
    await context.addCookies([{ name: "plain_account", value: "pro", url: baseURL! }]);
    /* As an <img>, because only that knows when it doesn't load. */
    const shows = () => expect.poll(() => me(page).locator("img").evaluateAll((all) => all.map((one) => (one as HTMLImageElement).naturalWidth))).toEqual([2]);
    await open(page, "/library");
    await shows();
    /* It is the same one when the kept picture takes the place of the address, so the letters don't blink. */
    await expect.poll(async () => (await drawn(page)).image).toContain("data:image/png");
    await expect(me(page).locator("img")).toHaveAttribute("src", /^data:/);
    await page.reload();
    await shows();
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page.getByRole("dialog").getByRole("link", { name: "Screens" }).click();
    await page.waitForURL("**/screens");
    await shows();
    await page.evaluate(() => localStorage.setItem("plain-face", JSON.stringify({ ...JSON.parse(localStorage.getItem("plain-face")!), image: "data:image/png;base64,AAAA" })));
    await page.reload();
    await shows();
  });

  test("shows the letters for as long as the picture doesn't arrive", async ({ page, context, baseURL }) => {
    /* One that never answers would hold the page back too. */
    let arrive = () => {};
    const held = new Promise<void>((go) => (arrive = go));
    await page.route("https://lh3.googleusercontent.com/**", async (route) => {
      await held;
      await route.abort().catch(() => {});
    });
    const now = await server(page, { email: "mara@example.com", name: "Mara Stone" });
    await context.addCookies([{ name: "plain_account", value: "pro", url: baseURL! }]);
    await open(page, "/library");
    await expect.poll(async () => (await drawn(page)).letters).toBe('"MS"');
    const letters = await me(page).screenshot();
    now.picture = PICTURE;
    await page.evaluate(() => localStorage.removeItem("plain-face"));
    await page.goto("/library", { waitUntil: "domcontentloaded" });
    await expect(me(page).locator("img")).toHaveCount(1);
    expect(await me(page).locator("img").evaluate((one) => (one as HTMLImageElement).complete)).toBe(false);
    expect((await me(page).screenshot()).equals(letters)).toBe(true);
    arrive();
  });
});

test("a visitor sees nothing about accounts while they are off", async ({ page }) => {
  test.skip(process.env.NEXT_PUBLIC_ACCOUNTS === "1", "They are on in this build");
  const now = await server(page);
  await open(page, "/screens/pill-auth-screen");
  await expect(page.getByRole("button", { name: /^(Save Pill auth|Save|Join free|Your account)$/ })).toHaveCount(0);
  expect(now.asked).toEqual([]);
});

test("someone leaves an email to hear about Pro, with only the keyboard", async ({ page }) => {
  test.skip(ON_SALE || process.env.NEXT_PUBLIC_ACCOUNTS === "1", "Pro is on sale, or people can go to the checkout in this build");
  const asked: unknown[] = [];
  const answers = [{ status: 429, json: { error: "That was a lot of tries." } }, { status: 200, json: { joined: true } }, { status: 200, json: { joined: false } }];
  await page.route("**/api/join", async (route) => {
    asked.push(route.request().postDataJSON());
    await route.fulfill(answers[asked.length - 1]);
  });
  await open(page, "/pricing");
  await page.getByRole("main").getByRole("link", { name: "Get notified" }).first().press("Enter");
  await expect(page).toHaveURL(/\/notify$/);
  const box = page.getByLabel("Email", { exact: true });
  await box.fill("mara");
  await box.press("Enter");
  await expect(page.getByText("Write a full email, like name@example.com.")).toBeVisible();
  expect(asked).toEqual([]);
  await box.fill("mara+plain@example.com");
  await box.press("Enter");
  await expect(page.getByText("That was a lot of tries.")).toBeVisible();
  await expect(box).toBeFocused();
  await box.press("Enter");
  await expect(page.getByRole("heading", { name: "You're on the list", exact: true })).toBeFocused();
  await expect(page.getByRole("link", { name: "Leave the list" })).toHaveAttribute("href", "/notify/leave");
  await page.getByRole("button", { name: "Add another email" }).press("Enter");
  await box.fill("mara+plain@example.com");
  await box.press("Enter");
  await expect(page.getByRole("heading", { name: "You're already on the list" })).toBeFocused();
  expect(asked).toEqual(Array(3).fill({ email: "mara+plain@example.com", website: "" }));

  let left: unknown;
  await page.route("**/api/leave", async (route) => {
    left = route.request().postDataJSON();
    await route.fulfill({ json: { left: true } });
  });
  await page.getByRole("link", { name: "Leave the list" }).press("Enter");
  await expect(page).toHaveURL(/\/notify\/leave$/);
  await page.getByLabel("Your email").fill("mara+plain@example.com");
  await page.getByLabel("Your email").press("Enter");
  await expect(page.getByRole("heading", { name: "You left the list" })).toBeFocused();
  expect(left).toEqual({ email: "mara+plain@example.com" });
});

test("the way in and the picture keep one place at the top right, with the sidebar open and shut", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com", name: "Mara Stone" });
  const bar = page.getByRole("banner");
  /** From the right edge of the window, with the sidebar open and then shut. */
  const places = async (one: Locator) => {
    const found: number[][] = [];
    for (const next of ["Hide the sidebar", "Show the sidebar"]) {
      await settled(page);
      const { x, y, width } = (await one.boundingBox())!;
      found.push([page.viewportSize()!.width - x - width, y].map(Math.round));
      await page.getByRole("button", { name: next }).click();
    }
    return found;
  };
  await open(page, "/components");
  const way = bar.getByRole("button", { name: "Join free" });
  let [out, shut] = await places(way);
  expect(out).toEqual(shut);
  await expect(page.locator("[data-sidebar]").getByRole("button", { name: /^Sign in/ })).toHaveCount(0);
  await way.click();
  await expect(page.getByRole("dialog", { name: "Join or sign in" })).toBeVisible();

  await context.addCookies([{ name: "plain_account", value: "pro", url: baseURL! }]);
  await open(page, "/components");
  [out, shut] = await places(me(page));
  expect(out).toEqual(shut);
  await expect(page.locator("[data-sidebar]")).not.toContainText("Mara Stone");
  /* The name and the plan are in the menu. */
  await me(page).click();
  await expect(page.getByRole("menu").getByText("Mara Stone")).toBeVisible();
  await expect(page.getByRole("menu").getByText("Pro", { exact: true })).toBeVisible();
});

/*
 * The rule: nobody who is signed in sees the landing page, and the library is their home (docs/ACCOUNTS.md). Don't loosen
 * these to let a new link or address through.
 */
for (const [size, viewport] of Object.entries(SIZES)) {
  test.describe(`signed in, the library is home, ${size}`, () => {
    test.use({ viewport });
    const landing = (page: Page) => page.getByRole("heading", { level: 1, name: /^Give/ });
    const atLibrary = async (page: Page) => {
      await expect(page).toHaveURL(/\/library$/);
      await expect(page.getByRole("heading", { level: 1, name: "Library" })).toBeVisible();
      await expect(landing(page)).toBeHidden();
    };
    const signIn = (context: BrowserContext, baseURL?: string) => context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);

    test("the logo leads to the library from every kind of page, and nothing leads to the landing page", async ({ page, context, baseURL }) => {
      await server(page, { email: "mara@example.com" });
      await signIn(context, baseURL);
      for (const path of ["/pro", "/pricing", "/docs", "/components", "/account"]) {
        await open(page, path);
        /* Every address on the way. The landing page is none of them. */
        const seen: string[] = [];
        const note = (frame: Frame) => void (frame === page.mainFrame() && seen.push(new URL(frame.url()).pathname));
        /* A link with an address of ours that is the home page, whatever it says after it. */
        expect(await page.evaluate(() => [...document.querySelectorAll("a")].filter((one) => one.origin === location.origin && one.pathname === "/").map((one) => one.outerHTML)), path).toEqual([]);
        page.on("framenavigated", note);
        await page.getByRole("link", { name: "Plain UI", exact: true }).filter({ visible: true }).first().click();
        await atLibrary(page);
        page.off("framenavigated", note);
        expect(new Set(seen), path).toEqual(new Set(["/library"]));
      }
    });

    test("the page for a missing address leads to the library too", async ({ page, context, baseURL, problems }) => {
      await server(page, { email: "mara@example.com" });
      await signIn(context, baseURL);
      for (const name of ["Plain UI", "Go to the home page"]) {
        await open(page, "/nothing-here");
        await page.getByRole("link", { name, exact: true }).filter({ visible: true }).first().click();
        await atLibrary(page);
      }
      /* The address is missing on purpose, and the browser says so. */
      problems.splice(0, problems.length, ...problems.filter((one) => !/404/.test(one)));
    });

    test("the address of the home page opens the library, and the landing page never shows on the way", async ({ page, context, baseURL }) => {
      await server(page, { email: "mara@example.com" });
      await signIn(context, baseURL);
      /* What each frame of the page at "/" shows. */
      await page.addInitScript(() => {
        if (window !== top || location.pathname !== "/") return;
        const look = () => {
          if (location.pathname === "/" && document.body && getComputedStyle(document.body).visibility !== "hidden") sessionStorage.setItem("showed", location.href);
          requestAnimationFrame(look);
        };
        look();
      });
      for (const path of ["/", "/?landing", "/#questions"]) {
        await page.goto(path);
        await expect(page).toHaveURL(path.includes("#") ? /\/library#questions$/ : /\/library$/);
        await ready(page);
        await expect(page.getByRole("heading", { level: 1, name: "Library" })).toBeVisible();
        expect(await page.evaluate(() => sessionStorage.getItem("showed")), path).toBeNull();
      }
    });

    test("joining on the landing page opens the library, and Back stays out of the landing page", async ({ page, context, baseURL }) => {
      test.skip(process.env.NEXT_PUBLIC_ACCOUNTS !== "1", "Nobody can join in this build");
      await server(page);
      await open(page, "/pricing");
      await open(page, "/");
      await page.getByRole("banner").getByRole("button", { name: "Join free" }).click();
      await page.getByRole("dialog").getByRole("textbox", { name: "Email" }).fill("mara@example.com");
      await page.getByRole("button", { name: "Continue with email" }).click();
      await expect(page.getByRole("textbox", { name: "6 digit code" })).toBeFocused();
      /* The real server leaves the cookie with its answer. */
      await signIn(context, baseURL);
      await page.keyboard.type(CODE);
      await page.waitForURL("**/library");
      await ready(page);
      await atLibrary(page);
      await page.goBack();
      await expect(page).toHaveURL(/\/pricing$/);
      await page.goForward();
      await atLibrary(page);
    });

    test("joining to buy on the landing page goes to the checkout, and Back from there opens the library", async ({ page, context, baseURL }) => {
      test.skip(process.env.NEXT_PUBLIC_ACCOUNTS !== "1", "Nobody can join in this build");
      await server(page);
      let bought = 0;
      /* No content: the browser stays on the page, as it is when it was kept for Back. */
      await page.route("**/api/buy", (route) => (bought++, route.fulfill({ status: 204 })));
      await open(page, "/");
      await page.getByRole("button", { name: /^Unlock Pro once/ }).click();
      await page.getByRole("dialog").getByRole("textbox", { name: "Email" }).fill("mara@example.com");
      await page.getByRole("button", { name: "Continue with email" }).click();
      await expect(page.getByRole("textbox", { name: "6 digit code" })).toBeFocused();
      await signIn(context, baseURL);
      await page.keyboard.type(CODE);
      await expect.poll(() => bought).toBe(1);
      await expect(page).toHaveURL(/:\d+\/$/);
      await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })));
      await atLibrary(page);
      await expect(page.getByRole("dialog")).toHaveCount(0);
    });

    test("a landing page that is open leaves for the library when someone signs in from another tab, and Back can't bring it back", async ({ page, context, baseURL }) => {
      await server(page, { email: "mara@example.com" });
      await open(page, "/");
      await expect(landing(page)).toBeVisible();
      await page.getByRole("link", { name: "See pricing" }).first().click();
      await page.waitForURL("**/pricing");
      await signIn(context, baseURL);
      await page.goBack();
      await atLibrary(page);

      await context.clearCookies();
      await open(page, "/");
      await expect(landing(page)).toBeVisible();
      await signIn(context, baseURL);
      /* What the browser says when someone comes back to the tab, or to a page it kept. */
      await page.evaluate(() => window.dispatchEvent(new Event("focus")));
      await atLibrary(page);
    });

    test("signing out brings the landing page back, with its own bar and light", async ({ page, context, baseURL }) => {
      await server(page, { email: "mara@example.com" });
      await signIn(context, baseURL);
      /* The answer takes the cookie away, as the real server does. Before it, the menu would go with the person. */
      await page.route("**/api/auth/sign-out", async (route) => {
        await context.clearCookies();
        await route.fallback();
      });
      await open(page, "/library");
      await me(page).click();
      await page.getByText("Sign out", { exact: true }).click();
      await expect(page).toHaveURL(/:\d+\/$/);
      await expect(landing(page)).toBeVisible();
      /* Nothing lies behind the bar here, so it doesn't cut the light in two. */
      const bar = () => page.locator("[data-site-bar]").filter({ visible: true }).evaluate((one) => getComputedStyle(one).backgroundColor);
      expect(await bar()).toBe("rgba(0, 0, 0, 0)");
      /* An old link to it is the same page. */
      await open(page, "/?landing");
      await expect(landing(page)).toBeVisible();
      expect(await bar()).toBe("rgba(0, 0, 0, 0)");
      await expect(page.getByRole("link", { name: "Plain UI", exact: true }).filter({ visible: true }).first()).toHaveAttribute("href", "/");
    });
  });
}

test("a window of the account is closed when someone comes back to the page", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com", purchase: YEARLY });
  await context.addCookies([{ name: "plain_account", value: "pro", url: baseURL! }]);
  await open(page, "/pro");
  await page.getByRole("button", { name: "Your account" }).click();
  await page.getByRole("menuitem", { name: "Settings" }).click();
  const ask = page.getByRole("dialog", { name: "Delete your account?" });
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await expect(ask).toBeVisible();
  await page.goBack();
  await page.waitForURL("**/pro");
  await expect(ask).toHaveCount(0);
  await page.goForward();
  await page.waitForURL("**/account#settings");
  await expect(page.getByRole("button", { name: "Delete", exact: true })).toBeVisible();
  await expect(ask).toHaveCount(0);
});

test("someone who is signed in opens the library in place of the landing page, and signing out brings that back", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com", saved: ["products/ai-assistant-app/composer", "products/ai-assistant-app/flow-sign-up", "screens/sky-auth-screen"] });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  /* The right one is there before any script of the page has run. */
  await page.goto("/", { waitUntil: "commit" });
  const landing = page.getByRole("heading", { level: 1, name: /^Give/ });
  await expect(page.getByRole("heading", { level: 1, name: "Library" })).toBeAttached();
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
  await library.getByRole("button", { name: "Access: All access" }).press("Enter");
  await page.getByRole("menuitemradio", { name: "Free", exact: true }).press("Enter");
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

  /* End goes to the end of the list, and nothing is added. */
  await page.keyboard.press("End");
  await expect(library.getByRole("button", { name: "Show more" })).toBeAttached();
  await expect(library.getByText("12 of ")).toBeAttached();

  await page.mouse.move(400, 400);
  /* Each try starts at the end again, so a slow one doesn't scroll past it for good. The browser takes a moment to get there, and a turn of the wheel before that would stop it on the way. */
  const atEnd = () => page.evaluate(() => Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1);
  await expect(async () => {
    await page.keyboard.press("End");
    await expect.poll(atEnd, { timeout: 5000 }).toBe(true);
    await wheel(page, -100);
    await expect(loading).toBeInViewport({ timeout: 1000 });
  }).toPass();
  await expect(cards).toHaveCount(12);
  send();
  await expect(cards.nth(23)).toBeAttached();

  const link = cards.nth(20).getByRole("link");
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await expect(page).not.toHaveURL(/\/library$/);
  await page.goBack();
  await expect(link).toBeInViewport();
});

test("a Back before the next page is drawn leaves the sidebar and the bar of the library", async ({ page, context, baseURL }) => {
  await server(page, { email: "mara@example.com" });
  await context.addCookies([{ name: "plain_account", value: "free", url: baseURL! }]);
  await open(page, "/library");
  await settled(page);
  const sidebar = page.locator("[data-sidebar]");
  await expect(sidebar).toBeInViewport({ ratio: 1 });
  const card = page.getByRole("region", { name: "The library" }).getByRole("listitem").filter({ has: page.locator("img") }).nth(3).getByRole("link");
  const { width } = (await card.boundingBox())!;
  /* A result of the search has a page of its own, where a card of the library opens over the list. */
  await page.keyboard.press("ControlOrMeta+k");
  await expect(page.getByRole("dialog", { name: "Search" }).getByRole("option").first()).toBeVisible();
  await page.keyboard.type("popup membership offer");
  await expect(page.getByRole("dialog", { name: "Search" }).getByRole("option").first()).toContainText("Popup membership");
  /* The code of the next page comes when the test says so, which is after the Back. */
  let send = () => {};
  const asked = new Promise<void>((resolve) => (send = resolve));
  await page.route("**/_next/static/**/*.js*", async (route) => {
    await asked;
    await route.continue();
  });
  await page.keyboard.press("Enter");
  await expect(page).not.toHaveURL(/\/library$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/library$/);
  send();
  /* Now it is drawn, and hidden. */
  await expect(page.locator("[data-item-page]")).toBeAttached();
  await expect(sidebar).toBeInViewport({ ratio: 1 });
  await expect(page.locator("[data-site-bar]")).toBeVisible();
  await expect.poll(async () => (await card.boundingBox())!.width).toBe(width);
});

test("a Back before the view of a card is here leaves the library as it was", async ({ page }) => {
  let send = () => {};
  const asked = new Promise<void>((resolve) => (send = resolve));
  await open(page, "/library");
  const library = page.getByRole("region", { name: "The library" });
  await expect(library.locator("[data-item]").first()).toBeVisible();
  await page.route("**/api/items/**", async (route) => {
    await asked;
    await route.continue();
  });
  const link = library.locator("[data-item-link]").nth(5);
  await link.click();
  await expect(page).not.toHaveURL(/\/library$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/library$/);
  send();
  await expect(page.locator("[data-item-view=open], [data-item-view=leaving]")).toHaveCount(0);
  await expect(page.locator("[data-sidebar]")).toBeInViewport({ ratio: 1 });
  await expect(link).toBeVisible();
  await link.click();
  await expect(page.locator("[data-item-view=open]")).toBeVisible();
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

/* What says that something costs money, and what someone who has Pro gets in its place. */
const badges = (on: Page) => on.locator(".pro-badge:visible");
const offers = (on: Page) => on.getByRole("main").getByRole("link", { name: /Unlock Pro|Get notified|See pricing|a year$/ }).or(on.getByRole("main").getByRole("button", { name: /Unlock Pro/ }));
const command = (on: Page, text: string | RegExp) => on.getByRole("main").getByText(text, { exact: true });
const PRO_PAGES = ["/products", "/products/ai-assistant-app", "/products/ai-assistant-app/chat-screen", "/screens", "/blocks", "/components", "/skills"];
const plan = (context: BrowserContext, value: string, url: string) => context.addCookies([{ name: "plain_account", value, url }]);

for (const who of ["a visitor", "someone who has a free account"])
  test(`${who} sees what costs money from the first paint`, async ({ page, context, browser, baseURL }) => {
    if (who !== "a visitor") await plan(context, "free", baseURL!);
    /* The components start with the free ones, so the first badge there comes with the scroll. */
    for (const path of PRO_PAGES.filter((path) => path !== "/components"))
      await first({ page, browser, baseURL }, path, async (bare) => {
        await expect(badges(bare).first(), path).toBeVisible();
        await expect(bare.getByText("Included in your Pro."), path).toBeHidden();
      });
  });

test("someone who has Pro is never asked to buy it, from the first paint", async ({ page, context, browser, baseURL }) => {
  await plan(context, "pro", baseURL!);
  for (const path of [...PRO_PAGES, "/pricing", "/pro"])
    await first({ page, browser, baseURL }, path, async (bare) => {
      await expect(badges(bare), path).toHaveCount(0);
      await expect(offers(bare).filter({ visible: true }), path).toHaveCount(0);
    });
});

test("someone who has Pro gets to the code from a product and from a preview", async ({ page, context, baseURL, browserName }) => {
  await server(page, { email: "mara@example.com", purchase: YEARLY });
  await plan(context, "pro", baseURL!);
  await open(page, "/products/ai-assistant-app");
  await expect(command(page, "pnpm dlx shadcn@latest add @plain-pro/loft-app")).toBeVisible();
  await expect(page.getByText("Included in your Pro.")).toBeVisible();
  await page.getByRole("button", { name: "Copy command" }).filter({ visible: true }).click();
  /* Only Chromium lets a page read it back. */
  if (browserName === "chromium") await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe("pnpm dlx shadcn@latest add @plain-pro/loft-app");
  await page.getByRole("tab", { name: /^Flows/ }).click();
  await page.getByRole("link", { name: "Sign up", exact: true }).click();
  const view = page.getByRole("region", { name: "Sign up", exact: true });
  await expect(view.getByRole("link", { name: /^(Unlock Pro|Get notified)$/ }).filter({ visible: true })).toHaveCount(0);
  await expect(view.getByText(/^npx shadcn@latest add @plain-pro\/loft-\S+( @plain-pro\/loft-\S+)*$/, { exact: true })).toBeVisible();
});

test("badges and prices come back when a plan has ended", async ({ page, context, baseURL }) => {
  const now = await server(page, { email: "mara@example.com", purchase: YEARLY });
  await plan(context, "pro", baseURL!);
  await open(page, "/products/ai-assistant-app");
  /* Its answer about the account is kept now. */
  await expect.poll(() => page.evaluate(() => localStorage.getItem("plain-face"))).toBeTruthy();
  now.purchase!.pro = false;
  await page.route(/\/api\/account$/, async (route) => {
    /* In the page itself. From outside, Safari's engine can show the new cookie to the page too late. */
    await page.evaluate(() => void (document.cookie = "plain_account=free; path=/"));
    await route.fallback();
  });
  /* The browser asks again when that answer is half a day old. */
  await page.evaluate(() => localStorage.setItem("plain-face", JSON.stringify({ ...JSON.parse(localStorage.getItem("plain-face")!), at: Date.now() - 13 * 3_600_000 })));
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 }).getByText("Pro", { exact: true })).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: "Unlock Pro" }).filter({ visible: true })).toBeVisible();
  await expect(page.getByText("Included in your Pro.")).toBeHidden();
});

test("what someone opened and saved puts More like this in order, in their browser alone", async ({ page }) => {
  const now = await server(page, { saved: ["products/payments-app/transfers", "screens/till-checkout-screen"] });
  const sent: string[] = [];
  page.on("request", (request) => sent.push(`${request.url()} ${request.postData() ?? ""}`));
  const links = page.locator("main [data-recommended] a[data-item-link]");
  const order = async () => {
    await expect(async () => {
      await page.evaluate(() => window.scrollBy({ top: 1200, behavior: "instant" }));
      expect(await links.count()).toBeGreaterThanOrEqual(24);
    }).toPass();
    return links.evaluateAll((all) => all.slice(0, 24).map((link) => link.getAttribute("href")!));
  };
  const at = "/screens/mirror-booking-screen";
  const fresh = () => page.evaluate(() => (sessionStorage.clear(), localStorage.removeItem("plain-recent")));
  await open(page, at);
  const plain = await order();

  /* The first one was just seen now. */
  await fresh();
  await page.evaluate((href) => localStorage.setItem("plain-recent", JSON.stringify([href])), plain[0]);
  await page.reload();
  await ready(page);
  const seen = await order();
  expect(seen.slice(0, 6)).not.toContain(plain[0]);
  /* Something else that is opened since changes nothing about a list that was there. */
  await page.evaluate((href) => localStorage.setItem("plain-recent", JSON.stringify([href])), plain[1]);
  await page.reload();
  await ready(page);
  expect(await order()).toEqual(seen);

  now.email = "mara@example.com";
  await page.context().addCookies([{ name: "plain_account", value: "free", url: page.url() }]);
  await fresh();
  await page.reload();
  await ready(page);
  const mine = await order();
  expect(mine).not.toEqual(plain);
  expect(mine[0]).toBe(plain[0]);
  /* The list itself is one file, the same for everyone. */
  expect(sent.filter((one) => one.includes("/api/more")).every((one) => /\/api\/more $/.test(one))).toBe(true);
});
