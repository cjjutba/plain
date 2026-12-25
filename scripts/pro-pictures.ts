/*
 * Takes the pictures of Plain Pro that this site shows, from Plain Pro running
 * on this computer. It takes the ones that are missing, so run it after
 * pnpm pro:sync.
 *
 *   pnpm pro:pictures                       the missing ones, from localhost:3001
 *   pnpm pro:pictures claret-checkout-screen loft     these again: names, sets or products
 *   pnpm pro:pictures --url http://localhost:4000
 *   pnpm pro:pictures --links                no pictures, only where the links are
 *
 * Pictures land in public/pro and their sizes in content/pro/pictures.json.
 * A screen gets one in each mode, one at phone width, and up to three of its
 * other views. The ones in CLOSE_UPS get a part of a view too, cut out large
 * enough to read. A wide one in a mode also gets a small copy for the cards,
 * made from the file, so a missing copy needs no Plain Pro.
 *
 * It also writes down where the links on each page of a product are, and which
 * picture shows the page they open. With that the preview on the site can be
 * clicked through. A run for a whole product, or for everything, does this.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { chromium, type Browser, type BrowserContext, type Page } from "@playwright/test";
import sharp from "sharp";

import { SCALE, SMALL, hasSmall, type ProCatalogue, type ProLink, type ProLinks, type ProProduct, type ProScreen } from "@/lib/pro";
import type { Mode } from "@/lib/look";

const FOLDER = "public/pro";
const SIZES = "content/pro/pictures.json";
const LINKS = "content/pro/links";
const WIDE = { width: 1440, height: 900 };
/* Tall enough to hold every close-up. */
const CLOSE = { width: 1440, height: 1000 };
const PHONE = { width: 390, height: 780 };
const AT_ONCE = 4;

const args = process.argv.slice(2);
const at = args.indexOf("--url");
const URL = at < 0 ? "http://localhost:3001" : args.splice(at, 2)[1];
const only = args.indexOf("--links");
const onlyLinks = only >= 0 && args.splice(only, 1).length > 0;
const asked = new Set(args);

/** The files this run took. */
const taken = new Set<string>();

const sizes: Record<string, [number, number]> = JSON.parse(readFileSync(SIZES, "utf8"));
const catalogue: ProCatalogue = JSON.parse(readFileSync("content/pro/catalogue.json", "utf8"));

type Shot = {
  file: string;
  /** The screen, set or product it belongs to, for naming it on the command line. */
  of: string[];
  mode: Mode;
  phone?: boolean;
  path: string;
  /** Runs once the page is open. It may answer the one element to take. */
  act?: (page: Page) => Promise<unknown>;
  /** How long the page needs to settle. */
  wait?: number;
  signIn?: boolean;
  /** Only this part of the page, in pixels, at twice the size. */
  clip?: { x: number; y: number; width: number; height: number };
};

/* The menu that picks a view is not part of the screen, and neither are the tools of the dev server. */
const HIDE = '[data-react-grab], nextjs-portal, div:has(> [aria-label="View to show"]), div:has(> [aria-label="Step to show"]) { display: none !important }';

/* A screen that types or moves before it is worth a picture, and how long that takes. */
const SLOW: Record<string, number> = { "bubble-insurance-screen": 9000, "claret-checkout-screen": 6000, "atelier-product-screen": 9000, "ember-dashboard-screen": 6000, "slides-deck-screen": 6000, "yard-canvas-screen": 5000 };

/* What the Pro page shows of a hard case, by screen: the view and the part of it that says it. */
const CLOSE_UPS: Record<string, { view: string; clip: NonNullable<Shot["clip"]> }> = {
  "coach-booking-screen": { view: "taken", clip: { x: 130, y: 233, width: 876, height: 546 } },
  "glacier-checkout-screen": { view: "declined", clip: { x: 736, y: 512, width: 460, height: 417 } },
  "popup-membership-screen": { view: "late", clip: { x: 440, y: 54, width: 560, height: 438 } },
  "frost-billing-screen": { view: "offer", clip: { x: 435, y: 282, width: 560, height: 438 } },
  "cells-tables-screen": { view: "confirm", clip: { x: 470, y: 305, width: 500, height: 391 } },
};

/* States that say little in a picture. */
const DULL = /load|error|empty|fail|broke|save|nothing|free$|no-|not-/;

function shotsOfScreen(set: string, screen: ProScreen): Shot[] {
  const { name, mode, param, views } = screen;
  const other = mode === "dark" ? "light" : "dark";
  const path = (to: Mode, view: string) => `/view/${name}?mode=${to}&${param}=${view}`;
  const good = views.slice(1).filter((view) => !DULL.test(view.id));
  /* Three, spread over the flow. */
  const more = new Set([1, 3, 5].map((sixth) => good[Math.min(good.length - 1, Math.round((sixth * good.length) / 6 - 0.5))]).filter(Boolean));
  const of = [name, set];
  const wait = SLOW[name];
  const close = CLOSE_UPS[name];
  return [
    { file: `${name}-${mode}`, of, mode, path: path(mode, views[0].id), wait },
    { file: `${name}-${other}`, of, mode: other, path: path(other, views[0].id), wait },
    { file: `${name}-phone`, of, mode, phone: true, path: path(mode, views[0].id), wait },
    ...[...more].map((view) => ({ file: `${name}--${view.id}`, of, mode, path: path(mode, view.id), wait })),
    ...(close ? [{ file: `${name}--close-${close.view}`, of, mode, path: path(mode, close.view), wait: wait ?? 4000, clip: close.clip }] : []),
  ];
}

/** Opens the first thing of a list, or a later one. */
const first = (link: string, skip = 0) => async (page: Page) => {
  await page.locator(`a[href*="${link}"]`).filter({ visible: true }).nth(skip).click();
  await page.waitForURL(`**${link}*`);
  await page.waitForTimeout(1500);
};

const press = (name: string) => (page: Page) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first().click();

/** One thing, and then another. */
const both = (one: (page: Page) => Promise<void>, two: (page: Page) => Promise<void>) => async (page: Page) => {
  await one(page);
  await two(page);
};

/** Makes a link to the open page, and goes to what someone with the link sees. */
async function share(page: Page) {
  await press("Share")(page);
  await page.getByRole("button", { name: "Make a link" }).click();
  await page.goto(await page.getByRole("dialog").locator('input[value*="/s/"]').inputValue());
  await page.waitForTimeout(1500);
}

/** The same in the analytics app, which writes the link out. */
async function shareDashboard(page: Page) {
  await press("Share")(page);
  await press("Make a link")(page);
  await page.goto((await page.getByRole("dialog").getByText("/vane/s/").first().innerText()).trim());
  await page.waitForTimeout(1500);
}

/** The page a customer gets for an invoice. The newest one is a draft, so nobody has a page for it. */
async function openBill(page: Page) {
  const invoices = await page.locator('a[href*="/tender/invoices/inv_"]').evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href")!))]);
  await page.goto(page.url().replace(/\/tender.*/, invoices[1].replace("/invoices/", "/bill/")));
  await page.waitForTimeout(1500);
}

/** The sample keeps how far an account is, so the page after the last step opens without filling in all of them. */
async function waitForAccount(page: Page) {
  await page.evaluate(() => {
    const kept = JSON.parse(localStorage.getItem("coffer-sample")!);
    localStorage.setItem("coffer-sample", JSON.stringify({ ...kept, stage: "review", business: { ...kept.business, name: "Tidewell Ceramics" } }));
  });
  await page.reload();
  await page.waitForTimeout(1500);
}

/** Someone who does not pay yet makes a project, and goes on to the card. */
async function payForAnalytics(page: Page) {
  await page.getByRole("textbox", { name: "Name" }).fill("Clementine");
  await press("Continue")(page);
  await press("I will do this later")(page);
  await press("Open the project")(page);
  await page.waitForURL((url) => !url.pathname.endsWith("/welcome"));
  await page.goto(page.url().replace(/\/vane.*/, "/vane/settings/pay"));
  await page.waitForTimeout(1500);
}

/* Where the screens of a product are in the app itself, when no flow starts on them. */
const PLACES: Record<string, Pick<Shot, "path" | "act">> = {
  "loft-chat-screen": { path: "/loft/c/launch-plan" },
  "loft-project-screen": { path: "/loft/projects/launch" },
  "loft-checkout-screen": { path: "/loft/checkout?plan=pro&cycle=monthly" },
  "loft-assistant-form-screen": { path: "/loft/assistants/salon/edit" },
  "loft-settings-screen": { path: "/loft?settings=general" },
  "loft-voice-screen": { path: "/loft", act: (page) => page.getByRole("button", { name: "Talk" }).filter({ visible: true }).click() },
  "loft-shared-screen": { path: "/loft/c/launch-plan", act: share },
  "latch-user-screen": { path: "/latch/a/kilnbook/live/users", act: first("/live/users/") },
  "latch-organization-screen": { path: "/latch/a/kilnbook/live/organizations", act: first("/live/organizations/") },
  "latch-webhook-screen": { path: "/latch/a/kilnbook/live/webhooks", act: first("/live/webhooks/") },
  "latch-app-settings-screen": { path: "/latch/a/kilnbook/live/settings" },
  "latch-checkout-screen": { path: "/latch/checkout?plan=grow&cycle=monthly" },
  "latch-my-organizations-screen": { path: "/latch/visit/kilnbook/live/organizations" },
  "alcove-welcome-screen": { path: "/alcove/welcome" },
  "alcove-explore-screen": { path: "/alcove/explore" },
  "alcove-search-screen": { path: "/alcove/search?q=chair" },
  "alcove-shared-screen": { path: "/alcove/c/warm-kitchen", act: share },
  "alcove-checkout-screen": { path: "/alcove/checkout?plan=plus&cycle=monthly" },
  "weft-setup-screen": { path: "/weft/setup" },
  "alcove-add": { path: "/alcove", act: press("Add") },
  "alcove-share": { path: "/alcove/c/warm-kitchen", act: press("Share") },
  /* The first one is still being read, the next one has something to say. */
  "weft-review-running": { path: "/weft/reviews", act: first("/weft/reviews/") },
  "weft-review-screen": { path: "/weft/reviews", act: first("/weft/reviews/", 1) },
  "weft-repository-screen": { path: "/weft/repositories", act: first("/weft/repositories/") },
  "weft-checkout-screen": { path: "/weft/checkout?cycle=monthly" },
  "vane-insight-screen": { path: "/vane/insights/week-planners" },
  "vane-dashboard-screen": { path: "/vane/dashboards/monday" },
  "vane-person-screen": { path: "/vane/people", act: first("/vane/people/") },
  "vane-cohort-screen": { path: "/vane/cohorts/planners" },
  "vane-group-screen": { path: "/vane/homes/h077" },
  "vane-flag-screen": { path: "/vane/flags/aisle-list" },
  "vane-experiment-screen": { path: "/vane/experiments/short-form" },
  "vane-survey-screen": { path: "/vane/surveys/planning" },
  "vane-query-screen": { path: "/vane/queries/daily" },
  "vane-pipe-screen": { path: "/vane/sources/groceries" },
  "vane-plans-screen": { path: "/vane/settings/plans" },
  "vane-pay-screen": { path: "/vane/welcome", act: payForAnalytics },
  "vane-shared-screen": { path: "/vane/dashboards/monday", act: shareDashboard },
  "vane-profile-screen": { path: "/vane/settings/you" },
  "vane-replay-screen": { path: "/vane/replays", act: first("/vane/replays/") },
  "tender-payment-screen": { path: "/tender/payments", act: first("/tender/payments/") },
  "tender-dispute-screen": { path: "/tender/disputes", act: first("/tender/disputes/") },
  "tender-customer-screen": { path: "/tender/customers", act: first("/tender/customers/", 3) },
  "tender-product-screen": { path: "/tender/products", act: first("/tender/products/") },
  "tender-subscription-screen": { path: "/tender/subscriptions", act: first("/tender/subscriptions/") },
  "tender-invoice-screen": { path: "/tender/invoices", act: first("/tender/invoices/inv_", 1) },
  "tender-link-screen": { path: "/tender/links", act: first("/tender/links/") },
  "tender-payout-screen": { path: "/tender/payouts", act: first("/tender/payouts/") },
  "tender-webhook-screen": { path: "/tender/webhooks", act: first("/tender/webhooks/") },
  "tender-payments-screen": { path: "/tender/payments" },
  "tender-disputes-screen": { path: "/tender/disputes" },
  "tender-customers-screen": { path: "/tender/customers" },
  "tender-products-screen": { path: "/tender/products" },
  "tender-subscriptions-screen": { path: "/tender/subscriptions" },
  "tender-invoices-screen": { path: "/tender/invoices" },
  "tender-links-screen": { path: "/tender/links" },
  "tender-payouts-screen": { path: "/tender/payouts" },
  "tender-webhooks-screen": { path: "/tender/webhooks" },
  "tender-home-screen": { path: "/tender" },
  "tender-refunds-screen": { path: "/tender/refunds" },
  "tender-logs-screen": { path: "/tender/logs" },
  "tender-invoice-form-screen": { path: "/tender/invoices/new/edit" },
  "tender-link-form-screen": { path: "/tender/links/new/edit" },
  "tender-keys-screen": { path: "/tender/developers" },
  "tender-bill-screen": { path: "/tender/invoices", act: openBill },
  "tender-search-open": { path: "/tender", act: (page) => page.keyboard.press("Control+k") },
  "gantry-sign-up": { path: "/gantry/sign-in", act: (page) => page.getByText("Don't have an account?").first().click() },
  "gantry-new-database-screen": { path: "/gantry/new/postgres" },
  "gantry-project-screen": { path: "/gantry/projects/bakery" },
  "gantry-projects-screen": { path: "/gantry" },
  "gantry-groups-screen": { path: "/gantry/variables" },
  "gantry-group-screen": { path: "/gantry/variables/mail" },
  "gantry-deploy-screen": { path: "/gantry/services/order-mailer", act: first("/deploys/") },
  "gantry-service-screen": { path: "/gantry/services/shop-web" },
  "gantry-service-settings-screen": { path: "/gantry/services/shop-web/settings" },
  "gantry-waking-screen": { path: "/gantry/visit/shop-web-staging" },
  "gantry-database-settings-screen": { path: "/gantry/databases/shop-db/settings" },
  "gantry-activity-screen": { path: "/gantry/activity" },
  "coffer-review-screen": { path: "/coffer/apply", act: waitForAccount },
  "coffer-account-screen": { path: "/coffer/accounts/main" },
  "coffer-movement-screen": { path: "/coffer/activity/r5" },
  "coffer-person-screen": { path: "/coffer/people/glaze" },
  "coffer-bill-screen": { path: "/coffer/bills/b3" },
  "coffer-invoice-form-screen": { path: "/coffer/invoices/new/edit" },
  "coffer-invoice-screen": { path: "/coffer/invoices/inv-1040" },
  "coffer-shared-invoice-screen": { path: "/coffer/i/tidewell-1042" },
  "coffer-card-screen": { path: "/coffer/cards/workshop" },
  "parley-question-rules": {
    path: "/parley/f/spring/build",
    /* On a phone the rules are behind one more press. */
    act: async (page) => {
      await page.getByRole("button", { name: /Which class/ }).filter({ visible: true }).first().click();
      const settings = page.getByText("Settings", { exact: true }).filter({ visible: true });
      if (await settings.count()) await settings.first().click();
      await page.getByText("Then", { exact: true }).filter({ visible: true }).first().click();
    },
  },
  "parley-checkout-screen": { path: "/parley/checkout?cycle=monthly" },
  "sorrel-visit-screen": { path: "/sorrel/visits?show=check", act: first("/sorrel/visits/") },
  "sorrel-sign-up": { path: "/sorrel/sign-in", act: (page) => page.getByText("Create one").click() },
  "sorrel-visit-planned": { path: "/sorrel/visits", act: first("/sorrel/visits/") },
  "sorrel-visit-letter": { path: "/sorrel/visits?show=done", act: both(first("/sorrel/visits/"), press("Make a letter")) },
  "sorrel-visit-ask": { path: "/sorrel/visits?show=done", act: both(first("/sorrel/visits/"), (page) => page.getByRole("tab", { name: "Ask", exact: true }).filter({ visible: true }).first().click()) },
  "sorrel-patient-screen": { path: "/sorrel/patients", act: first("/sorrel/patients/") },
  "sorrel-template-form-screen": { path: "/sorrel/templates", act: first("/sorrel/templates/") },
  "sorrel-checkout-screen": { path: "/sorrel/checkout?cycle=monthly" },
};
/* The same for a flow whose first page says little about it. */
const FLOW_PLACES: Record<string, string> = { "tender-flow-take": "tender-payment-screen", "tender-flow-dispute": "tender-dispute-screen", "tender-flow-customer": "tender-customer-screen", "tender-flow-product": "tender-product-screen", "tender-flow-subscribe": "tender-subscription-screen", "tender-flow-invoice": "tender-invoice-screen", "tender-flow-link": "tender-link-screen", "tender-flow-find": "tender-search-open", "gantry-flow-sign-up": "gantry-sign-up", "gantry-flow-projects": "gantry-project-screen", "gantry-flow-fix": "gantry-deploy-screen", "coffer-flow-accounts": "coffer-account-screen", "coffer-flow-bills": "coffer-bill-screen", "coffer-flow-invoices": "coffer-invoice-screen", "parley-flow-rules": "parley-question-rules", "loft-flow-ask": "loft-chat-screen", "loft-flow-talk": "loft-voice-screen", "loft-flow-share": "loft-shared-screen", "loft-flow-upgrade": "loft-plans-screen", "latch-flow-help": "latch-user-screen", "alcove-flow-search": "alcove-search-screen", "alcove-flow-add": "alcove-add", "alcove-flow-share": "alcove-share", "weft-flow-run": "weft-review-running", "weft-flow-problems": "weft-review-screen", "sorrel-flow-check": "sorrel-visit-screen", "vane-flow-insights": "vane-insight-screen", "vane-flow-dashboards": "vane-dashboard-screen", "vane-flow-replays": "vane-replay-screen", "vane-flow-people": "vane-person-screen", "vane-flow-cohorts": "vane-cohort-screen", "vane-flow-groups": "vane-group-screen", "vane-flow-flags": "vane-flag-screen", "vane-flow-experiments": "vane-experiment-screen", "vane-flow-surveys": "vane-survey-screen", "vane-flow-queries": "vane-query-screen", "sorrel-flow-sign-up": "sorrel-sign-up", "sorrel-flow-record": "sorrel-visit-planned", "sorrel-flow-letters": "sorrel-visit-letter", "sorrel-flow-ask": "sorrel-visit-ask" };

function shotsOfProduct(product: ProProduct): Shot[] {
  const of = [product.name, product.slug];
  const everyLook = (file: string, place: Pick<Shot, "path" | "act">, name: string): Shot[] => [
    { file: `${file}-light`, of: [name, ...of], mode: "light", signIn: true, ...place },
    { file: `${file}-dark`, of: [name, ...of], mode: "dark", signIn: true, ...place },
    { file: `${file}-phone`, of: [name, ...of], mode: "light", phone: true, signIn: true, ...place },
  ];
  const flows = product.flows.flatMap((flow) => {
    const name = `${product.name}-flow-${flow.id}`;
    return everyLook(name, PLACES[FLOW_PLACES[name]] ?? { path: flow.href }, name);
  });
  const parts = product.groups.flatMap((group) =>
    group.parts.flatMap(({ name }): Shot[] => {
      if (group.kind === "screen") {
        const place = PLACES[name] ?? { path: product.flows.find((flow) => flow.parts[0] === name)?.href ?? product.href };
        return everyLook(name, place, name);
      }
      /* A part on its own, cut out of its page in Plain Pro. */
      const cut = async (page: Page) => page.locator("div.grid.min-w-0.min-h-32 > *").first();
      return (["light", "dark"] as const).map((mode) => ({ file: `${name}-${mode}`, of: [name, ...of], mode, path: `/products/${product.name}/${name}`, act: cut, wait: 2500 }));
    }),
  );
  return [...flows, ...parts];
}

/* The least a part takes up, and the room around it. Plain Pro shows a small part in the middle of a wide box, and a card would make it tiny. */
const LEAST = { width: 480, height: 200 };
const ROOM = 40;

/** The part without the empty sides of its box, in the middle of the picture. */
async function cutOut(shot: Buffer) {
  const { data, info: whole } = await sharp(shot).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const at = (x: number, y: number) => (y * whole.width + x) * whole.channels;
  /* The box has a thin edge and round corners of its own, and those are not the part. */
  const edge = Math.round(3 * SCALE);
  const corner = Math.round(24 * SCALE);
  const ground = at(whole.width >> 1, edge);
  let [x0, y0, x1, y1] = [whole.width, whole.height, 0, 0];
  for (let y = edge; y < whole.height - edge; y++) {
    const skip = y < corner || y >= whole.height - corner ? corner : edge;
    for (let x = skip; x < whole.width - skip; x++) {
      if ([0, 1, 2].every((c) => Math.abs(data[at(x, y) + c] - data[ground + c]) < 6)) continue;
      [x0, y0, x1, y1] = [Math.min(x0, x), Math.min(y0, y), Math.max(x1, x), Math.max(y1, y)];
    }
  }
  if (x1 < x0) [x0, y0, x1, y1] = [0, 0, whole.width - 1, whole.height - 1];
  const side = (all: number, start: number, length: number, least: number) => {
    const size = Math.min(all, Math.round(Math.max(length + 2 * ROOM * SCALE, least * SCALE)));
    return [Math.round(Math.max(0, Math.min(all - size, start + length / 2 - size / 2))), size];
  };
  const [left, width] = side(whole.width, x0, x1 - x0 + 1, LEAST.width);
  const [top, height] = side(whole.height, y0, y1 - y0 + 1, LEAST.height);
  return { png: await sharp(shot).extract({ left, top, width, height }).toBuffer(), width: width / SCALE, height: height / SCALE };
}

/** A page of an app. Its links are where they are in both modes, so one is enough. */
const hasLinks = (shot: Shot) => Boolean(shot.signIn) && shot.mode === "light";

/** Where each page is, and the links someone sees on it, by the file of its picture. */
const pages = new Map<string, { at: string; /** Something was opened over the page, so no link leads to what the picture shows. */ over: boolean; links: { href: string; box: [number, number, number, number] }[] }>();

/** The links that can be pressed in the picture. One under a menu or a dialog can't. */
const linksOn = (page: Page) =>
  page.locator("a[href^='/']").evaluateAll((all) =>
    all.flatMap((link) => {
      const box = link.getBoundingClientRect();
      const [left, top, right, bottom] = [Math.max(0, box.left), Math.max(0, box.top), Math.min(innerWidth, box.right), Math.min(innerHeight, box.bottom)];
      if (right - left < 8 || bottom - top < 8) return [];
      if (!link.contains(document.elementFromPoint((left + right) / 2, (top + bottom) / 2))) return [];
      return [{ href: link.getAttribute("href")!, box: [left, top, right - left, bottom - top].map(Math.round) as [number, number, number, number] }];
    }),
  );

/** An address without what only says how a page is shown. */
const bare = (address: string) => address.split(/[?#]/)[0];

/**
 * Links each picture of a product to the pictures of the pages it leads to, and
 * writes that down. A page can be in two pictures, one of a flow and one of a
 * screen, and then the first is it. A link to a page without a picture is left out.
 */
function connect(product: ProProduct) {
  const shots = shotsOfProduct(product).filter(hasLinks);
  if (!shots.every((shot) => pages.has(shot.file))) return;
  const links: ProLinks = {};
  for (const phone of [false, true]) {
    const own = shots.filter((shot) => Boolean(shot.phone) === phone).map((shot) => ({ name: shot.file.replace(/-(light|phone)$/, ""), ...pages.get(shot.file)! }));
    const goals = own.filter((one) => !one.over);
    for (const { name, at, links: found } of own) {
      const spots = found.flatMap(({ href, box }): ProLink[] => {
        const to = goals.find((one) => one.at === href) ?? goals.find((one) => bare(one.at) === bare(href));
        return to && to.name !== name && to.at !== at ? [[...box, to.name]] : [];
      });
      if (spots.length) (links[name] ??= {})[phone ? "phone" : "wide"] = spots;
    }
  }
  const lines = Object.entries(links).map(([name, spots]) => ` ${JSON.stringify(name)}: ${JSON.stringify(spots)}`);
  writeFileSync(join(LINKS, `${product.name}.json`), `{\n${lines.join(",\n")}\n}\n`);
}

async function take(browser: Browser, shot: Shot) {
  const context: BrowserContext = await browser.newContext({ viewport: shot.phone ? PHONE : shot.clip ? CLOSE : WIDE, deviceScaleFactor: shot.phone || shot.clip ? 2 : SCALE, reducedMotion: "reduce", locale: "en-US", timezoneId: "America/New_York" });
  try {
    await context.addInitScript((mode) => localStorage.setItem("plain-look", JSON.stringify({ mode })), shot.mode);
    const page = await context.newPage();
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    if (shot.signIn) {
      /* Plain Pro's own preview page signs the right person in for every product, then goes on. */
      await page.goto(`${URL}/preview?${new URLSearchParams({ mode: shot.mode, to: shot.path })}`);
      await page.waitForURL((url) => url.pathname !== "/preview");
      await page.waitForLoadState();
    } else await page.goto(URL + shot.path);
    await page.evaluate(() => document.fonts.ready.then(() => {}));
    await page.waitForTimeout(shot.wait ?? 1800);
    const before = page.url();
    const element = await shot.act?.(page);
    await page.addStyleTag({ content: HIDE });
    if (shot.act) await page.waitForTimeout(600);
    if (hasLinks(shot)) {
      const { pathname, search } = new globalThis.URL(page.url());
      pages.set(shot.file, { at: pathname + search, over: Boolean(shot.act) && page.url() === before, links: await linksOn(page) });
    }
    if (onlyLinks) return;
    await page.evaluate(() => {
      if (!document.querySelector("[role=dialog], [role=menu], [role=listbox]")) (document.activeElement as HTMLElement | null)?.blur();
    });
    /* A link that a page writes out has the address of this computer in it. */
    await page.evaluate((here) => {
      const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (texts.nextNode()) texts.currentNode.nodeValue = texts.currentNode.nodeValue!.replaceAll(`http://${here}`, "https://app.example.com").replaceAll(here, "app.example.com");
    }, URL.replace("http://", ""));
    const box = element && typeof element === "object" && "screenshot" in element ? (element as ReturnType<Page["locator"]>) : null;
    const { png, width, height } = await (async () => {
      if (box) return cutOut(await box.screenshot());
      const whole = await page.screenshot();
      if (!shot.clip) return { png: whole, ...page.viewportSize()! };
      /* Cut from the whole page: the browser draws a blur wrong when it is asked for a part. */
      const { x, y, width, height } = shot.clip;
      return { png: await sharp(whole).extract({ left: x * 2, top: y * 2, width: width * 2, height: height * 2 }).toBuffer(), width, height };
    })();
    if (problems.length) throw new Error(problems[0]);
    const { size } = await sharp(png).avif({ quality: 50, effort: 3 }).toFile(join(FOLDER, `${shot.file}.avif`));
    taken.add(join(FOLDER, `${shot.file}.avif`));
    sizes[shot.file] = [Math.round(width), Math.round(height)];
    /* One colour from edge to edge packs into almost nothing. */
    if (!box && size < 2500) console.warn(`${shot.file} looks empty`);
  } finally {
    await context.close();
  }
}

/** The small copy of each wide picture that has none, and of each one that was just taken. */
async function shrink(files: string[]) {
  const queue = files.map((file) => [join(FOLDER, `${file}.avif`), join(FOLDER, `${file}-small.avif`)]).filter(([from, to]) => existsSync(from) && (!existsSync(to) || taken.has(from)));
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      for (let one = queue.shift(); one; one = queue.shift()) await sharp(one[0]).resize({ width: SMALL }).avif({ quality: 50, effort: 3 }).toFile(one[1]);
    }),
  );
}

async function run() {
  const all = [...catalogue.products.flatMap(shotsOfProduct), ...catalogue.sets.flatMap((set) => set.screens.flatMap((screen) => shotsOfScreen(set.id, screen)))];
  const queue = all.filter((shot) => !onlyLinks || hasLinks(shot)).filter((shot) => (onlyLinks && !asked.size) || (asked.size ? shot.of.some((name) => asked.has(name)) || asked.has(shot.file) : !sizes[shot.file] || !existsSync(join(FOLDER, `${shot.file}.avif`))));
  console.log(`${queue.length} of ${all.length} pictures to ${onlyLinks ? "read the links of" : "take"}`);
  const browser = await chromium.launch();
  const failed: string[] = [];
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      for (let shot = queue.shift(); shot; shot = queue.shift()) await take(browser, shot).catch((error: Error) => failed.push(`${shot!.file}: ${error.message.split("\n")[0]}`));
    }),
  );
  await browser.close();
  mkdirSync(LINKS, { recursive: true });
  for (const product of catalogue.products) connect(product);
  for (const file of readdirSync(LINKS)) if (!catalogue.products.some((product) => file === `${product.name}.json`)) rmSync(join(LINKS, file));
  const known = new Set(all.map((shot) => shot.file));
  const lines = Object.keys(sizes).filter((file) => known.has(file)).sort().map((file) => ` ${JSON.stringify(file)}: [${sizes[file].join(", ")}]`);
  const small = Object.keys(sizes).filter((file) => known.has(file) && hasSmall(file, sizes[file][0]));
  await shrink(small);
  for (const file of small) known.add(`${file}-small`);
  writeFileSync(SIZES, `{\n${lines.join(",\n")}\n}\n`);
  /* What is gone from Plain Pro goes from here too, or it would stay public. */
  for (const file of readdirSync(FOLDER)) if (file.endsWith(".avif") && !known.has(file.slice(0, -5))) rmSync(join(FOLDER, file));
  if (failed.length) {
    console.error(failed.join("\n"));
    process.exitCode = 1;
  }
}

void run();
