/*
 * Takes the pictures of Plain Pro that this site shows, from Plain Pro running
 * on this computer. It takes the ones that are missing, so run it after
 * pnpm pro:sync.
 *
 *   pnpm pro:pictures                       the missing ones, from localhost:3001
 *   pnpm pro:pictures claret-checkout-screen loft     these again: names, sets or products
 *   pnpm pro:pictures --url http://localhost:4000
 *   pnpm pro:pictures --at-once 10           for many of them, with Plain Pro built and started
 *   pnpm pro:pictures --links                no pictures, only where the links are
 *   pnpm pro:pictures --addresses            no pictures, only the address of each screen
 *
 * Pictures land in public/pro and their sizes in content/pro/pictures.json.
 * A screen gets one in each mode, one at phone width, and up to three of its
 * other views. A page of a product gets one at phone width in each mode. The ones in CLOSE_UPS get a part of a view too, cut out large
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

import { SCALE, SMALL, hasSmall, partsOfKind, type ProCatalogue, type ProLink, type ProLinks, type ProProduct, type ProScreen } from "@/lib/pro";
import type { Mode } from "@/lib/look";

import { HIDE, fourAtOnce, siteUrl } from "./pictures";

const FOLDER = "public/pro";
const SIZES = "content/pro/pictures.json";
const LINKS = "content/pro/links";
const ADDRESSES = "content/pro/addresses.json";
const WIDE = { width: 1440, height: 900 };
const TABLET = { width: 900, height: 900 };
/* Tall enough to hold every close-up. */
const CLOSE = { width: 1440, height: 1000 };
const PHONE = { width: 390, height: 780 };

const args = process.argv.slice(2);
const URL = siteUrl(args, 3001);
/* Most of the time a page only settles, so more than four at a time go together when the server is quick. */
const many = args.indexOf("--at-once");
const lanes = many < 0 ? 4 : Number(args.splice(many, 2)[1]);
const only = args.indexOf("--links");
const onlyLinks = only >= 0 && args.splice(only, 1).length > 0;
const addressesAt = args.indexOf("--addresses");
const onlyAddresses = addressesAt >= 0 && args.splice(addressesAt, 1).length > 0;
const asked = new Set(args);

/** The files this run took. */
const taken = new Set<string>();

/** The size of each picture, and for a flow that has none of its own the name of the one it shows. */
const sizes: Record<string, [number, number] | string> = JSON.parse(readFileSync(SIZES, "utf8"));
const catalogue: ProCatalogue = JSON.parse(readFileSync("content/pro/catalogue.json", "utf8"));

type Shot = {
  file: string;
  /** The screen, set or product it belongs to, for naming it on the command line. */
  of: string[];
  mode: Mode;
  phone?: boolean;
  /** In a window of a tablet, where a part shows that a wide one hides. */
  narrow?: boolean;
  path: string;
  /** Runs once the page is open. It may answer the one element to take. */
  act?: (page: Page) => Promise<unknown>;
  /** What runs changes the page itself and opens nothing over it, so links lead to this picture. */
  whole?: boolean;
  /** How long the page needs to settle. */
  wait?: number;
  signIn?: boolean;
  /** Only this part of the page, in pixels, at twice the size. */
  clip?: { x: number; y: number; width: number; height: number };
};

/** Where a picture is taken. */
type Place = Pick<Shot, "path" | "act" | "whole">;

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

/** Goes to a page under the open one. */
const goOn = (more: string) => async (page: Page) => {
  await page.goto(page.url() + more);
  await page.waitForTimeout(1500);
};

/** A report while it is being made, with the first pages read. */
async function startReading(page: Page) {
  await press("Start reading")(page);
  await page.waitForTimeout(3000);
}

/** A note that was shared, with the code that came by email. */
async function readShared(page: Page) {
  await page.getByRole("textbox").first().click();
  await page.keyboard.type("246810");
  const read = page.getByRole("button", { name: "Read it", exact: true });
  if (await read.isVisible()) await read.click();
  await page.waitForTimeout(1500);
}

/** What a database shows once it is paused. */
async function pauseDatabase(page: Page) {
  await press("Pause it")(page);
  await page.getByRole("alertdialog").getByRole("button", { name: "Pause it" }).click();
  await page.waitForTimeout(1500);
  await page.goto(page.url().replace(/\/settings$/, ""));
  await page.waitForTimeout(1500);
}

/** Someone whose trial is over logs in, and finds this in place of every page. */
async function afterTrial(page: Page) {
  await page.getByRole("textbox", { name: "Enter work email" }).fill("trial@example.com");
  await page.getByLabel("Enter password", { exact: true }).fill("a long password");
  await press("Log in")(page);
  await page.getByRole("heading", { name: /trial/ }).first().waitFor();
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
const PLACES: Record<string, Place> = {
  "loft-chat-screen": { path: "/loft/c/launch-plan" },
  "loft-project-screen": { path: "/loft/projects/launch" },
  "loft-checkout-screen": { path: "/loft/checkout?plan=pro&cycle=monthly" },
  "loft-assistant-form-screen": { path: "/loft/assistants/salon/edit" },
  "loft-settings-screen": { path: "/loft?settings=general" },
  "loft-voice-screen": { path: "/loft", act: (page) => page.getByRole("button", { name: "Talk" }).filter({ visible: true }).click() },
  "loft-shared-screen": { path: "/loft/c/launch-plan", act: share },
  "loft-assistant-about-screen": { path: "/loft/assistants/salon/about" },
  "loft-assistant-numbers-screen": { path: "/loft/assistants/salon/numbers" },
  "loft-maker-screen": { path: "/loft/assistants/by/Plain" },
  "loft-app-screen": { path: "/loft/apps/mail" },
  "loft-connect-app-screen": { path: "/loft/apps/mail/connect" },
  "loft-room-screen": { path: "/loft/together/launch-dinner" },
  "loft-room-about-screen": { path: "/loft/together/launch-dinner/about" },
  "loft-record-screen": { path: "/loft/meetings/new" },
  "loft-meeting-screen": { path: "/loft/meetings/launch-talk" },
  "loft-live-screen": { path: "/loft/live" },
  "loft-page-screen": { path: "/loft/pages/launch-plan" },
  "loft-present-screen": { path: "/loft/pages/salon-talk/show" },
  "loft-templates-screen": { path: "/loft/pages/templates" },
  "loft-bin-screen": { path: "/loft/pages/bin" },
  "loft-research-plan-screen": { path: "/loft/research/reminders" },
  "loft-research-run-screen": { path: "/loft/research/reminders", act: startReading },
  "loft-subject-screen": { path: "/loft/learn/color" },
  "loft-quiz-screen": { path: "/loft/learn/color/test" },
  "loft-person-screen": { path: "/loft/by/jo-rivera" },
  "loft-help-article-screen": { path: "/loft/help/first-chat" },
  "loft-contact-screen": { path: "/loft/help/contact" },
  "loft-trouble-screen": { path: "/loft/nowhere" },
  "loft-measure-screen": { path: "/loft/health/sleep" },
  "loft-visit-screen": { path: "/loft/health/visits/lind" },
  "loft-spending-screen": { path: "/loft/money/payments" },
  "loft-shop-list-screen": { path: "/loft/shop/lamp" },
  "loft-goods-screen": { path: "/loft/shop/lamp/tilt" },
  "loft-kept-screen": { path: "/loft/shop/kept" },
  "loft-site-screen": { path: "/loft/sites/studio" },
  "loft-site-visitors-screen": { path: "/loft/sites/studio/visitors" },
  "loft-site-live-screen": { path: "/loft/site/rivera-studio" },
  "loft-code-task-screen": { path: "/loft/code/full-day" },
  "loft-code-place-screen": { path: "/loft/code/places/website" },
  "loft-job-screen": { path: "/loft/jobs/dinner" },
  "loft-job-activity-screen": { path: "/loft/jobs/activity" },
  "loft-passkey-screen": { path: "/loft/passkey" },
  "loft-age-screen": { path: "/loft/age" },
  "loft-paused-screen": { path: "/loft/paused" },
  "loft-cancel-screen": { path: "/loft/cancel" },
  "loft-redeem-screen": { path: "/loft/redeem" },
  "loft-admin-billing-screen": { path: "/loft/admin/billing" },
  "loft-admin-person-screen": { path: "/loft/admin/people/ada" },
  "loft-admin-groups-screen": { path: "/loft/admin/groups" },
  "loft-admin-apps-screen": { path: "/loft/admin/apps" },
  "loft-admin-log-screen": { path: "/loft/admin/log" },
  "loft-new-team-screen": { path: "/loft/new-team" },
  "loft-works-screen": { path: "/loft/pages" },
  "loft-learn-screen": { path: "/loft/learn" },
  "loft-shop-screen": { path: "/loft/shop" },
  "loft-sites-screen": { path: "/loft/sites" },
  "loft-site-about-screen": { path: "/loft/sites/studio/about" },
  "loft-code-screen": { path: "/loft/code" },
  "loft-code-reviews-screen": { path: "/loft/code/reviews" },
  "loft-jobs-screen": { path: "/loft/jobs" },
  "loft-old-link-screen": { path: "/loft/old-link" },
  "loft-change-plan-screen": { path: "/loft/change-plan?plan=solo&cycle=monthly" },
  "loft-invoice-screen": { path: "/loft/invoices/P-1042" },
  "loft-admin-usage-screen": { path: "/loft/admin/usage" },
  "loft-assistant-share-screen": { path: "/loft/assistants/salon/share" },
  "latch-user-screen": { path: "/latch/a/kilnbook/live/users", act: first("/live/users/user_") },
  "latch-organization-screen": { path: "/latch/a/kilnbook/live/organizations", act: first("/live/organizations/org_") },
  "latch-webhook-screen": { path: "/latch/a/kilnbook/live/webhooks", act: first("/live/webhooks/") },
  "latch-app-settings-screen": { path: "/latch/a/kilnbook/live/settings" },
  "latch-checkout-screen": { path: "/latch/checkout?plan=grow&cycle=monthly" },
  "latch-my-organizations-screen": { path: "/latch/visit/kilnbook/live/organizations" },
  "latch-apps-screen": { path: "/latch" },
  "latch-take-over-screen": { path: "/latch/take-over/shelf-club" },
  "latch-start-screen": { path: "/latch/a/kilnbook/live/start" },
  "latch-changes-screen": { path: "/latch/a/kilnbook/live/changes" },
  "latch-organization-rules-screen": { path: "/latch/a/kilnbook/live/organizations/settings" },
  "latch-role-screen": { path: "/latch/a/kilnbook/live/roles/owner" },
  "latch-payment-screen": { path: "/latch/a/kilnbook/live/payments", act: first("/live/payments/") },
  "latch-money-settings-screen": { path: "/latch/a/kilnbook/live/money/settings" },
  "latch-second-step-screen": { path: "/latch/a/kilnbook/live/ways/second" },
  "latch-stops-screen": { path: "/latch/a/kilnbook/live/safety/stops" },
  "latch-limits-screen": { path: "/latch/a/kilnbook/live/safety/limits" },
  "latch-pages-screen": { path: "/latch/a/kilnbook/live/pages" },
  "latch-words-screen": { path: "/latch/a/kilnbook/live/words" },
  "latch-pictures-screen": { path: "/latch/a/kilnbook/live/pictures" },
  "latch-texts-screen": { path: "/latch/a/kilnbook/live/texts" },
  "latch-events-screen": { path: "/latch/a/kilnbook/live/webhooks/events" },
  "latch-client-apps-screen": { path: "/latch/a/kilnbook/live/apps" },
  "latch-phone-apps-screen": { path: "/latch/a/kilnbook/live/phones" },
  "latch-invoice-screen": { path: "/latch/billing/SAMPLE-0043" },
  "latch-workspace-screen": { path: "/latch/workspace" },
  "latch-team-history-screen": { path: "/latch/history" },
  "latch-security-screen": { path: "/latch/account/security" },
  "latch-preferences-screen": { path: "/latch/account/preferences" },
  "latch-subscription-screen": { path: "/latch/a/kilnbook/live/subscriptions", act: first("/live/subscriptions/") },
  "latch-service-screen": { path: "/latch/a/kilnbook/live/connections/google" },
  "latch-log-screen": { path: "/latch/a/kilnbook/live/logs/log_first" },
  "latch-my-plan-screen": { path: "/latch/visit/kilnbook/live/plan" },
  "latch-client-app-screen": { path: "/latch/a/kilnbook/live/apps/client-shop" },
  "latch-my-organization-screen": { path: "/latch/visit/kilnbook/live/organizations", act: first("/live/organizations/org_") },
  "latch-agree-screen": { path: "/view/latch-agree-screen" },
  "alcove-welcome-screen": { path: "/alcove/welcome" },
  "alcove-explore-screen": { path: "/alcove/explore" },
  "alcove-search-screen": { path: "/alcove/search?q=chair" },
  "alcove-shared-screen": { path: "/alcove/c/warm-kitchen", act: share },
  "alcove-checkout-screen": { path: "/alcove/checkout?plan=plus&cycle=monthly" },
  "weft-setup-screen": { path: "/weft/setup" },
  "alcove-add": { path: "/alcove", act: press("Add") },
  "alcove-share": { path: "/alcove/c/warm-kitchen", act: press("Share") },
  "alcove-keep-screen": { path: "/alcove/keep?url=https://example.com/paper-lamp&title=Paper%20lamp" },
  "alcove-settings-screen": { path: "/alcove/settings/profile" },
  /* The first one is still being read, the next one has something to say. */
  "weft-review-running": { path: "/weft/reviews", act: first("/weft/reviews/") },
  "weft-review-screen": { path: "/weft/reviews", act: first("/weft/reviews/", 1) },
  "weft-repository-screen": { path: "/weft/repositories/storefront" },
  "weft-checkout-screen": { path: "/weft/checkout?cycle=monthly" },
  "weft-news-screen": { path: "/weft/new" },
  "weft-help-screen": { path: "/weft/help" },
  "weft-lost-screen": { path: "/weft/no-such-page" },
  "weft-test-run-screen": { path: "/weft/testing/runs/pay-0" },
  "weft-flow-screen": { path: "/weft/testing/tests/pay" },
  "weft-write-test-screen": { path: "/weft/testing/write" },
  "weft-environments-screen": { path: "/weft/testing/environments" },
  "weft-rule-screen": { path: "/weft/rules/cents" },
  "weft-guides-screen": { path: "/weft/rules/files" },
  "weft-knowledge-screen": { path: "/weft/knowledge" },
  "weft-groups-screen": { path: "/weft/repositories/groups" },
  "weft-year-screen": { path: "/weft/insights/year" },
  "weft-workspaces-screen": { path: "/weft/workspaces" },
  "weft-trial-screen": { path: "/weft/sign-in", act: afterTrial },
  "weft-tool-screen": { path: "/weft/developers/editor" },
  "weft-environment-screen": { path: "/weft/testing/environments/copy" },
  "weft-note-screen": { path: "/weft/knowledge/payments" },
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
  "vane-big-screen": { path: "/vane/screen/monday" },
  "vane-heatmap-screen": { path: "/vane/heatmaps/page" },
  "vane-alert-screen": { path: "/vane/alerts/many-errors" },
  "vane-ai-calls-screen": { path: "/vane/ai/calls" },
  "vane-ai-call-screen": { path: "/vane/ai/calls", act: first("/vane/ai/calls/") },
  "vane-feature-screen": { path: "/vane/features/leftovers" },
  "vane-early-page-screen": { path: "/vane/features/page" },
  "vane-notebook-screen": { path: "/vane/notebooks/stop" },
  "vane-message-screen": { path: "/vane/messages/we-miss-you" },
  "vane-template-screen": { path: "/vane/messages/templates/welcome" },
  "vane-action-screen": { path: "/vane/definitions/actions/got-it" },
  "vane-welcome-screen": { path: "/vane/welcome" },
  "vane-error-screen": { path: "/vane/errors/list-500" },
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
  "tender-refunds-screen": { path: "/tender/refunds" },
  "tender-logs-screen": { path: "/tender/logs" },
  "tender-invoice-form-screen": { path: "/tender/invoices/new/edit" },
  "tender-link-form-screen": { path: "/tender/links/new/edit" },
  "tender-bill-screen": { path: "/tender/invoices", act: openBill },
  "tender-search-open": { path: "/tender", act: (page) => page.keyboard.press("Control+k") },
  "tender-home-screen": { path: "/tender" },
  "tender-movement-screen": { path: "/tender/balance/activity", act: first("/tender/balance/activity/") },
  "tender-statement-screen": { path: "/tender/reports/statements/2026-12" },
  "tender-saved-reports-screen": { path: "/tender/reports/yours" },
  "tender-sellers-screen": { path: "/tender/marketplace/sellers" },
  "tender-seller-screen": { path: "/tender/marketplace/sellers/brightside" },
  "tender-transfer-screen": { path: "/tender/marketplace/transfers/transfer-1" },
  "tender-market-fees-screen": { path: "/tender/marketplace/fees" },
  "tender-seller-home-screen": { path: "/tender/sell/join-willow" },
  "tender-places-screen": { path: "/tender/in-person/places" },
  "tender-place-screen": { path: "/tender/in-person/places/harbor" },
  "tender-reader-screen": { path: "/tender/in-person/readers/counter" },
  "tender-automation-ideas-screen": { path: "/tender/automations/ideas" },
  "tender-automation-form-screen": { path: "/tender/automations/new/edit" },
  "tender-automation-screen": { path: "/tender/automations/thanks" },
  "tender-automation-run-screen": { path: "/tender/automations/runs/run-1" },
  "tender-developers-screen": { path: "/tender/developers/overview" },
  "tender-event-screen": { path: "/tender/developers/events", act: first("/tender/developers/events/") },
  "tender-api-versions-screen": { path: "/tender/developers/versions" },
  "tender-test-areas-screen": { path: "/tender/developers/areas" },
  "tender-app-screen": { path: "/tender/apps/ledger" },
  "tender-reviews-screen": { path: "/tender/fraud/reviews" },
  "tender-review-screen": { path: "/tender/fraud/reviews/review-4" },
  "tender-rule-form-screen": { path: "/tender/fraud/rules/big-first" },
  "tender-people-lists-screen": { path: "/tender/fraud/lists" },
  "tender-risk-screen": { path: "/tender/fraud/settings" },
  "tender-growth-screen": { path: "/tender/billing/growth" },
  "tender-retries-screen": { path: "/tender/billing/failed/rules" },
  "tender-meter-screen": { path: "/tender/usage/messages" },
  "tender-usage-alerts-screen": { path: "/tender/usage/alerts" },
  "tender-prepaid-screen": { path: "/tender/usage/prepaid" },
  "tender-prepaid-one-screen": { path: "/tender/usage/prepaid/prepaid-3" },
  "tender-time-test-screen": { path: "/tender/time-tests/card-fails" },
  "tender-quotes-screen": { path: "/tender/quotes" },
  "tender-quote-screen": { path: "/tender/quotes/quote-6" },
  "tender-offer-screen": { path: "/tender/quote/quote-5" },
  "tender-portal-sign-in-screen": { path: "/tender/portal" },
  "tender-portal-plan-screen": { path: "/tender/portal/plan/sub_12fualxcm" },
  "tender-portal-cancel-screen": { path: "/tender/portal/cancel/sub_12fualxcm" },
  "tender-portal-card-screen": { path: "/tender/portal/card" },
  "tender-receipt-screen": { path: "/view/tender-receipt-screen" },
  "tender-try-call-screen": { path: "/tender/developers/try", act: (page) => page.getByRole("button", { name: "Change to test payments" }).click(), whole: true },
  "tender-discounts-screen": { path: "/tender/discounts" },
  "tender-discount-screen": { path: "/tender/discounts/hello" },
  "tender-shipping-screen": { path: "/tender/shipping" },
  "tender-features-screen": { path: "/tender/features" },
  "tender-price-tables-screen": { path: "/tender/price-tables" },
  "tender-price-table-screen": { path: "/tender/price-tables/plans" },
  "tender-prices-screen": { path: "/tender/prices/plans" },
  "tender-checkout-rules-screen": { path: "/tender/settings/checkout" },
  "tender-ways-screen": { path: "/tender/settings/ways" },
  "tender-invoice-rules-screen": { path: "/tender/settings/invoices" },
  "tender-portal-rules-screen": { path: "/tender/settings/customer-pages" },
  "tender-registrations-screen": { path: "/tender/settings/tax" },
  "tender-documents-screen": { path: "/tender/settings/documents" },
  "tender-letter-screen": { path: "/tender/settings/letters/receipt" },
  "tender-sessions-screen": { path: "/tender/settings/devices" },
  "tender-trail-screen": { path: "/tender/settings/log" },
  "tender-roles-screen": { path: "/tender/settings/roles" },
  "tender-fraud-screen": { path: "/tender/fraud" },
  "tender-credit-screen": { path: "/tender/customers", act: both(first("/tender/customers/"), goOn("/credit")) },
  "tender-quote-form-screen": { path: "/tender/quotes/quote-6/edit" },
  "tender-discount-form-screen": { path: "/tender/discounts/hello/edit" },
  "tender-price-table-form-screen": { path: "/tender/price-tables/plans/edit" },
  "gantry-sign-up": { path: "/gantry/sign-in", act: (page) => page.getByText("Don't have an account?").first().click() },
  "gantry-new-database-screen": { path: "/gantry/new/postgres" },
  "gantry-project-screen": { path: "/gantry/projects/bakery" },
  "gantry-groups-screen": { path: "/gantry/variables" },
  "gantry-group-screen": { path: "/gantry/variables/mail" },
  "gantry-deploy-screen": { path: "/gantry/services/order-mailer", act: first("/deploys/") },
  "gantry-service-screen": { path: "/gantry/services/shop-web" },
  "gantry-service-settings-screen": { path: "/gantry/services/shop-web/settings" },
  "gantry-waking-screen": { path: "/gantry/visit/shop-web-staging" },
  "gantry-database-settings-screen": { path: "/gantry/databases/shop-db/settings" },
  "gantry-activity-screen": { path: "/gantry/activity" },
  "gantry-incident-screen": { path: "/gantry/status/slow-answers-dallas" },
  "gantry-maintenance-screen": { path: "/gantry/status/maintenance" },
  "gantry-article-screen": { path: "/gantry/help/articles/first-app" },
  "gantry-question-screen": { path: "/gantry/help/questions/london" },
  "gantry-projects-screen": { path: "/gantry" },
  "gantry-environment-screen": { path: "/gantry/projects/bakery/environments/staging" },
  "gantry-setup-settings-screen": { path: "/gantry/setup/bakery-setup/settings" },
  "gantry-run-screen": { path: "/gantry/services/shop-web/runs/migrate" },
  "gantry-task-screen": { path: "/gantry/tasks/send-receipt" },
  "gantry-task-run-screen": { path: "/gantry/tasks/send-receipt/runs/send-receipt-4" },
  "gantry-sandbox-terminal-screen": { path: "/gantry/sandboxes/agent-4f2a" },
  "gantry-sandbox-files-screen": { path: "/gantry/sandboxes/agent-4f2a/files" },
  "gantry-sandbox-snapshots-screen": { path: "/gantry/sandboxes/agent-4f2a/snapshots" },
  "gantry-folder-files-screen": { path: "/gantry/files/uploads" },
  "gantry-folder-users-screen": { path: "/gantry/files/uploads/users" },
  "gantry-query-screen": { path: "/gantry/databases/shop-db/queries/orders-of-customer" },
  "gantry-delivery-screen": { path: "/gantry/connections/webhooks/hook/deliveries/3" },
  "gantry-alert-screen": { path: "/gantry/alerts/memory" },
  "gantry-alert-form-screen": { path: "/gantry/alerts/memory/edit" },
  "gantry-failed-payment-screen": { path: "/view/gantry-failed-payment-screen" },
  "gantry-database-paused-screen": { path: "/gantry/databases/shop-db/settings", act: pauseDatabase },
  "coffer-review-screen": { path: "/coffer/apply", act: waitForAccount },
  "coffer-account-screen": { path: "/coffer/accounts/main" },
  "coffer-movement-screen": { path: "/coffer/activity/r5" },
  "coffer-person-screen": { path: "/coffer/people/glaze" },
  "coffer-bill-screen": { path: "/coffer/bills/b3" },
  "coffer-invoice-form-screen": { path: "/coffer/invoices/new/edit" },
  "coffer-invoice-screen": { path: "/coffer/invoices/inv-1040" },
  "coffer-shared-invoice-screen": { path: "/coffer/i/tidewell-1042" },
  "coffer-card-screen": { path: "/coffer/cards/workshop" },
  "coffer-inbox-screen": { path: "/coffer/inbox" },
  "coffer-article-screen": { path: "/coffer/help/send-money" },
  "coffer-letters-screen": { path: "/coffer/messages" },
  "coffer-letter-screen": { path: "/coffer/messages/l1" },
  "coffer-outside-screen": { path: "/coffer/elsewhere" },
  "coffer-statement-screen": { path: "/coffer/statements/main-2026-11" },
  "coffer-shop-screen": { path: "/coffer/names/Parcelwise" },
  "coffer-arrival-screen": { path: "/coffer/bill-inbox/a1" },
  "coffer-payment-screen": { path: "/coffer/payments/p1" },
  "coffer-invoice-look-screen": { path: "/coffer/invoice-look" },
  "coffer-customer-screen": { path: "/coffer/customers/fern" },
  "coffer-request-screen": { path: "/coffer/payment-links/q1" },
  "coffer-shared-request-screen": { path: "/coffer/r/tidewell-class" },
  "coffer-owed-screen": { path: "/coffer/owed" },
  "coffer-budget-form-screen": { path: "/coffer/budgets/trade-fair/edit" },
  "coffer-budget-screen": { path: "/coffer/budgets/trade-fair" },
  "coffer-guides-screen": { path: "/coffer/spending-guide" },
  "coffer-changes-screen": { path: "/coffer/what-changed" },
  "coffer-profit-screen": { path: "/coffer/books/profit" },
  "coffer-balance-screen": { path: "/coffer/books/balance" },
  "coffer-ledger-screen": { path: "/coffer/books/ledger/account-main" },
  "coffer-entries-screen": { path: "/coffer/books/entries" },
  "coffer-entry-screen": { path: "/coffer/books/entries/new" },
  "coffer-close-screen": { path: "/coffer/books/close" },
  "coffer-join-screen": { path: "/coffer/join/tidewell-noor" },
  "coffer-leave-screen": { path: "/coffer/leave" },
  "coffer-tasks-screen": { path: "/coffer/to-do" },
  "coffer-match-screen": { path: "/coffer/books/match" },
  "coffer-mate-screen": { path: "/coffer/team/sam" },
  "coffer-settings-screen": { path: "/coffer/settings/business" },
  "coffer-shared-details-screen": { path: "/coffer/w/tidewell-numbers" },
  "coffer-questions-screen": { path: "/view/coffer-questions-screen" },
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
  "parley-logic-screen": { path: "/parley/f/quiz/logic" },
  "parley-kit-screen": { path: "/parley/brand/k/kit-studio" },
  "parley-person-screen": { path: "/parley/contacts", act: first("/parley/contacts/p/") },
  "parley-automation-screen": { path: "/parley/automations/a/after-class" },
  "parley-search-screen": { path: "/parley/search" },
  "parley-cancel-plan-screen": { path: "/parley/plans/cancel" },
  "parley-landings-screen": { path: "/parley/pages" },
  "parley-landing-screen": { path: "/parley/pages/p/page-spring" },
  "parley-article-screen": { path: "/parley/help/first-form" },
  "parley-lost-screen": { path: "/parley/nowhere" },
  "parley-automations-screen": { path: "/parley/automations" },
  "parley-welcome-screen": { path: "/parley/welcome" },
  "parley-two-step-screen": { path: "/view/parley-two-step-screen" },
  "sorrel-visit-screen": { path: "/sorrel/visits?show=check", act: first("/sorrel/visits/v-") },
  "sorrel-sign-up": { path: "/sorrel/sign-in", act: (page) => page.getByText("Create one").click() },
  "sorrel-visit-planned": { path: "/sorrel/visits", act: first("/sorrel/visits/v-") },
  "sorrel-visit-letter": { path: "/sorrel/visits?show=done", act: both(first("/sorrel/visits/v-"), press("Make a letter")) },
  "sorrel-visit-ask": { path: "/sorrel/visits?show=done", act: both(first("/sorrel/visits/v-"), (page) => page.getByRole("tab", { name: "Ask", exact: true }).filter({ visible: true }).first().click()) },
  "sorrel-patient-screen": { path: "/sorrel/patients", act: first("/sorrel/patients/") },
  "sorrel-template-form-screen": { path: "/view/sorrel-template-form-screen" },
  "sorrel-checkout-screen": { path: "/sorrel/checkout?cycle=monthly" },
  "sorrel-invoice-screen": { path: "/sorrel/settings/billing", act: first("/sorrel/invoices/") },
  "sorrel-help-article-screen": { path: "/sorrel/help/first-visit" },
  "sorrel-news-screen": { path: "/sorrel/help/news" },
  "sorrel-lost-screen": { path: "/sorrel/nowhere" },
  "sorrel-offline-screen": { path: "/view/sorrel-offline-screen" },
  "sorrel-company-sign-in-screen": { path: "/view/sorrel-company-sign-in-screen" },
  "sorrel-payment-problem-screen": { path: "/view/sorrel-payment-problem-screen" },
  "sorrel-clinic-person-screen": { path: "/sorrel/clinic/people/bea" },
  "sorrel-clinic-roles-screen": { path: "/sorrel/clinic/roles" },
  "sorrel-clinic-consent-screen": { path: "/sorrel/clinic/consent" },
  "sorrel-clinic-sharing-screen": { path: "/sorrel/clinic/sharing" },
  "sorrel-new-clinic-screen": { path: "/sorrel/new-clinic" },
  "sorrel-shared-note-screen": { path: "/sorrel/shared/sh1", act: readShared },
  "sorrel-template-detail-screen": { path: "/sorrel/templates/library/lib-take-home" },
  "sorrel-answer-screen": { path: "/sorrel/ask/q-missed" },
  "sorrel-source-screen": { path: "/sorrel/ask/sources/house-rules" },
  "sorrel-talk-screen": { path: "/sorrel/messages/talk-mira" },
  "sorrel-call-screen": { path: "/sorrel/calls/c-hanna" },
  "sorrel-system-screen": { path: "/sorrel/systems/calendar" },
  "sorrel-pair-device-screen": { path: "/sorrel/clinic/rooms/pair" },
  "trellis-start-screen": { path: "/trellis/start" },
  "trellis-lost-screen": { path: "/trellis/nowhere" },
  "trellis-results-screen": { path: "/trellis/find/results?what=Hair" },
  "trellis-booked-screen": { path: "/trellis/me/bookings/bk-spa?booked=1" },
  "trellis-free-spot-screen": { path: "/trellis/offer/w3" },
  "trellis-move-booking-screen": { path: "/trellis/me/bookings/bk-spa/move" },
  "trellis-cancel-booking-screen": { path: "/trellis/me/bookings/bk-spa/cancel" },
  "trellis-fill-form-screen": { path: "/trellis/me/bookings/bk-spa/form" },
  "trellis-favourites-screen": { path: "/trellis/me/favourites" },
  "trellis-my-settings-screen": { path: "/trellis/me/settings" },
  "trellis-my-orders-screen": { path: "/trellis/me/orders" },
  "trellis-segment-form-screen": { path: "/trellis/clients/segments/loyal" },
  "trellis-rewards-screen": { path: "/trellis/clients/points/rewards" },
  "trellis-register-screen": { path: "/trellis/sales/register" },
  "trellis-payouts-screen": { path: "/trellis/sales/payouts" },
  "trellis-payout-screen": { path: "/trellis/sales/payouts/payout-2" },
  "trellis-gift-card-screen": { path: "/trellis/sales/gift-cards/g2" },
  "trellis-subscription-screen": { path: "/trellis/sales/memberships/sub1" },
  "trellis-bundle-form-screen": { path: "/trellis/services/packages/fresh" },
  "trellis-membership-form-screen": { path: "/trellis/services/memberships/barber" },
  "trellis-product-screen": { path: "/trellis/stock/mask" },
  "trellis-product-form-screen": { path: "/trellis/stock/mask/edit" },
  "trellis-stock-order-form-screen": { path: "/trellis/stock/orders/new?supplier=north" },
  "trellis-stock-order-screen": { path: "/trellis/stock/orders/po2" },
  "trellis-stocktake-screen": { path: "/trellis/stock/counts/st1" },
  "trellis-supplier-form-screen": { path: "/trellis/stock/suppliers/north" },
  "trellis-team-form-screen": { path: "/trellis/team/ines/edit" },
  "trellis-weekly-hours-screen": { path: "/trellis/team/ines/hours" },
  "trellis-pay-run-screen": { path: "/trellis/team/pay/pr1" },
  "trellis-commission-screen": { path: "/trellis/team/commission" },
  "trellis-role-form-screen": { path: "/trellis/team/roles/desk" },
  "trellis-campaign-designs-screen": { path: "/trellis/marketing/campaigns/new" },
  "trellis-campaign-form-screen": { path: "/trellis/marketing/campaigns/c3/write" },
  "trellis-automation-form-screen": { path: "/trellis/marketing/automatic/remind-day" },
  "trellis-deal-form-screen": { path: "/trellis/marketing/deals/d1/edit" },
  "trellis-deal-screen": { path: "/trellis/marketing/deals/d1" },
  "trellis-tool-screen": { path: "/trellis/online/apps/calendar" },
  "trellis-assistant-talks-screen": { path: "/trellis/online/assistant/chats" },
  "trellis-report-screen": { path: "/trellis/reports/sales-by-day" },
  "trellis-locations-screen": { path: "/trellis/settings/locations" },
  "trellis-location-form-screen": { path: "/trellis/settings/locations/main" },
  "trellis-closed-days-screen": { path: "/trellis/settings/closed" },
  "trellis-calendar-settings-screen": { path: "/trellis/settings/calendar" },
  "trellis-waitlist-rules-screen": { path: "/trellis/settings/waitlist" },
  "trellis-rooms-screen": { path: "/trellis/settings/rooms" },
  "trellis-lists-screen": { path: "/trellis/settings/lists" },
  "trellis-form-builder-screen": { path: "/trellis/settings/forms/f-colour" },
  "trellis-fee-rules-screen": { path: "/trellis/settings/fees" },
  "trellis-taxes-screen": { path: "/trellis/settings/taxes" },
  "trellis-tips-screen": { path: "/trellis/settings/tips" },
  "trellis-receipts-screen": { path: "/trellis/settings/receipts" },
  "trellis-gift-rules-screen": { path: "/trellis/settings/gift-cards" },
  "trellis-hours-rules-screen": { path: "/trellis/settings/hours" },
  "trellis-notice-settings-screen": { path: "/trellis/settings/notices" },
  "trellis-security-screen": { path: "/trellis/settings/security" },
  "trellis-activity-screen": { path: "/trellis/settings/activity" },
  "trellis-pay-plan-screen": { path: "/trellis/plans/pay?plan=house&cycle=monthly" },
  "trellis-billing-screen": { path: "/trellis/billing" },
  "trellis-invoice-screen": { path: "/trellis/billing/invoices/INV-118" },
  "trellis-leave-plan-screen": { path: "/trellis/billing/cancel" },
  "trellis-pay-problem-screen": { path: "/trellis/billing/problem" },
  "trellis-help-article-screen": { path: "/trellis/help/no-shows" },
  "trellis-contact-screen": { path: "/trellis/help/contact" },
  "trellis-whats-new-screen": { path: "/trellis/help/new" },
  "trellis-venue-screen": { path: "/trellis/at/wrenfield" },
  "trellis-sale-screen": { path: "/trellis/sales/s-paid" },
  "trellis-receipt-screen": { path: "/trellis/sales/s-paid/receipt" },
  "trellis-my-details-screen": { path: "/trellis/me/details" },
  /* Today is empty when the shop has just opened, so this shows the day before. */
  "trellis-day-summary-screen": {
    path: "/trellis/sales/day",
    whole: true,
    act: async (page) => {
      await page.getByRole("button", { name: /^Day: / }).filter({ visible: true }).click();
      await page.locator('[role="dialog"] td button:focus').waitFor();
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("Enter");
    },
  },
  "trellis-payments-screen": { path: "/trellis/sales/payments" },
  "trellis-stock-orders-screen": { path: "/trellis/stock/orders" },
  "trellis-business-form-screen": { path: "/trellis/settings/business" },
  "trellis-forms-screen": { path: "/trellis/settings/forms" },
  "trellis-account-screen": { path: "/trellis/settings/account" },
};
/* The same for a flow whose first page says little about it. */
const FLOW_PLACES: Record<string, string> = { "vane-flow-error": "vane-error-screen", "gantry-flow-failed-payment": "gantry-failed-payment-screen", "coffer-flow-supplier-numbers": "coffer-shared-details-screen", "coffer-flow-questions": "coffer-questions-screen", "coffer-flow-person": "coffer-mate-screen", "latch-flow-visit-terms": "latch-agree-screen", "gantry-flow-pause-database": "gantry-database-paused-screen", "tender-flow-take": "tender-payment-screen", "tender-flow-dispute": "tender-dispute-screen", "tender-flow-customer": "tender-customer-screen", "tender-flow-product": "tender-product-screen", "tender-flow-subscribe": "tender-subscription-screen", "tender-flow-invoice": "tender-invoice-screen", "tender-flow-link": "tender-link-screen", "tender-flow-find": "tender-search-open", "gantry-flow-sign-up": "gantry-sign-up", "gantry-flow-projects": "gantry-project-screen", "gantry-flow-fix": "gantry-deploy-screen", "coffer-flow-accounts": "coffer-account-screen", "coffer-flow-bills": "coffer-bill-screen", "coffer-flow-invoices": "coffer-invoice-screen", "parley-flow-rules": "parley-question-rules", "loft-flow-ask": "loft-chat-screen", "loft-flow-talk": "loft-voice-screen", "loft-flow-share": "loft-shared-screen", "latch-flow-help": "latch-user-screen", "alcove-flow-search": "alcove-search-screen", "alcove-flow-add": "alcove-add", "alcove-flow-share": "alcove-share", "weft-flow-run": "weft-review-running", "weft-flow-problems": "weft-review-screen", "sorrel-flow-check": "sorrel-visit-screen", "vane-flow-insights": "vane-insight-screen", "vane-flow-dashboards": "vane-dashboard-screen", "vane-flow-replays": "vane-replay-screen", "vane-flow-people": "vane-person-screen", "vane-flow-cohorts": "vane-cohort-screen", "vane-flow-groups": "vane-group-screen", "vane-flow-flags": "vane-flag-screen", "vane-flow-experiments": "vane-experiment-screen", "vane-flow-surveys": "vane-survey-screen", "vane-flow-queries": "vane-query-screen", "sorrel-flow-sign-up": "sorrel-sign-up", "sorrel-flow-record": "sorrel-visit-planned", "sorrel-flow-letters": "sorrel-visit-letter", "sorrel-flow-ask": "sorrel-visit-ask", "sorrel-flow-failed-payment": "sorrel-payment-problem-screen", "sorrel-flow-company-sign-in": "sorrel-company-sign-in-screen", "tender-flow-try-call": "tender-try-call-screen" };

/** Where the pages of a product are, by the name of their picture. A screen that has no place is where a flow starts on it. */
function placesOf(product: ProProduct) {
  const screens = partsOfKind(product, "screen").map(({ name }): [string, Place] => {
    const href = product.flows.find((flow) => flow.parts[0] === name)?.href;
    const place = PLACES[name] ?? (href ? { path: href } : undefined);
    if (!place) throw new Error(`No flow starts on ${name}, so it needs a line in PLACES`);
    return [name, place];
  });
  const flows = product.flows.map((flow): [string, Place] => {
    const name = `${product.name}-flow-${flow.id}`;
    return [name, PLACES[FLOW_PLACES[name]] ?? { path: flow.href }];
  });
  const places = new Map<string, Place>();
  /** A flow that starts on a page which has a picture already, and the name of that picture. */
  const same = new Map<string, string>();
  for (const [name, place] of [...screens, ...flows]) {
    const [first] = [...places].find(([, one]) => one.path === place.path && one.act === place.act) ?? [];
    /* Two screens on one page would show the same thing twice, so that is a mistake in PLACES. */
    if (first && !name.startsWith(`${product.name}-flow-`)) throw new Error(`${name} and ${first} have the same place`);
    if (first) same.set(name, first);
    else places.set(name, place);
  }
  return { places, same };
}

/** Parts that a wide window hides, because the page has them beside it there. */
const NARROW = new Set(["loft-work-tools"]);

/** The file of a part. The stills of a product's video are called <product>-video, so a part with that name takes another. */
const fileOf = (product: ProProduct, name: string) => (name === `${product.name}-video` ? `${name}-part` : name);

function shotsOfProduct(product: ProProduct): Shot[] {
  const of = [product.name, product.slug];
  const everyLook = (file: string, place: Place, name: string): Shot[] => [
    { file: `${file}-light`, of: [name, ...of], mode: "light", signIn: true, ...place },
    { file: `${file}-dark`, of: [name, ...of], mode: "dark", signIn: true, ...place },
    { file: `${file}-phone`, of: [name, ...of], mode: "light", phone: true, signIn: true, ...place },
    { file: `${file}-phone-dark`, of: [name, ...of], mode: "dark", phone: true, signIn: true, ...place },
  ];
  const pages = [...placesOf(product).places].flatMap(([name, place]) => everyLook(name, place, name));
  const parts = product.groups.filter((group) => group.kind !== "screen").flatMap((group) =>
    group.parts.flatMap(({ name }): Shot[] => {
      /* A part on its own, cut out of its page in Plain Pro. */
      const cut = async (page: Page) => page.locator("div.grid.min-w-0:is(.min-h-32, [class~='min-h-[430px]']) > *").first();
      return (["light", "dark"] as const).map((mode) => ({ narrow: NARROW.has(name), file: `${fileOf(product, name)}-${mode}`, of: [name, ...of], mode, path: `/products/${product.name}/${name}`, act: cut, wait: 2500 }));
    }),
  );
  return [...pages, ...parts];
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

/* A demo is a small window with a frame and room around it. This makes it fill the page, at its real size. */
const FILL = `
  .min-h-dvh.p-6 { padding: 0; }
  .min-h-dvh.p-6 > *, .min-h-dvh.p-6 > * > *, .min-h-dvh.p-6 [inert].overflow-hidden { height: 100dvh !important; }
  .min-h-dvh.p-6 > * > * { border: 0; border-radius: 0; padding: 0; margin: 0; max-width: none; background: var(--page); }
  .min-h-dvh.p-6 [inert].overflow-hidden > .absolute { inset: 0; width: 100%; height: 100%; scale: 1; }
`;

async function take(browser: Browser, shot: Shot) {
  const context: BrowserContext = await browser.newContext({ viewport: shot.phone ? PHONE : shot.clip ? CLOSE : shot.narrow ? TABLET : WIDE, deviceScaleFactor: shot.phone || shot.clip ? 2 : SCALE, reducedMotion: "reduce", locale: "en-US", timezoneId: "America/New_York" });
  try {
    await context.addInitScript((mode) => {
      /* It runs in every frame, and the code of a visitor's own page is in one that may store nothing. */
      if (window.origin !== "null") localStorage.setItem("plain-look", JSON.stringify({ mode }));
    }, shot.mode);
    const page = await context.newPage();
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    /* A page that nobody gets to by an address alone is taken from its demo. */
    const demo = shot.path.startsWith("/view/");
    if (shot.signIn && !demo) {
      /* Plain Pro's own preview page signs the right person in for every product, then goes on. */
      await page.goto(`${URL}/preview?${new URLSearchParams({ mode: shot.mode, to: shot.path })}`);
      await page.waitForURL((url) => url.pathname !== "/preview");
      await page.waitForLoadState();
    } else await page.goto(URL + shot.path);
    if (demo) await page.addStyleTag({ content: FILL });
    await page.evaluate(() => document.fonts.ready.then(() => {}));
    await page.waitForTimeout(shot.wait ?? 1800);
    /* The buttons of a development server can lie over the one to press. A new page has them again, so they go once more below. */
    if (shot.act) await page.addStyleTag({ content: HIDE });
    const before = page.url();
    const element = await shot.act?.(page);
    await page.addStyleTag({ content: HIDE });
    if (shot.act) await page.waitForTimeout(600);
    if (hasLinks(shot)) {
      const { pathname, search } = new globalThis.URL(page.url());
      pages.set(shot.file, { at: pathname + search, over: Boolean(shot.act) && !shot.whole && page.url() === before, links: await linksOn(page) });
    }
    if (onlyLinks) return;
    await page.evaluate(() => {
      if (!document.querySelector("[role=dialog], [role=menu], [role=listbox]")) (document.activeElement as HTMLElement | null)?.blur();
    });
    /* A link that a page writes out has the address of this computer in it. */
    await page.evaluate(
      ([from, host]) => {
        const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (texts.nextNode()) texts.currentNode.nodeValue = texts.currentNode.nodeValue!.replaceAll(from, "https://app.example.com").replaceAll(host, "app.example.com");
        for (const field of document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input:not([type=file]), textarea"))
          if (field.value.includes(host)) field.value = field.value.replaceAll(from, "https://app.example.com").replaceAll(host, "app.example.com");
      },
      [URL, URL.replace("http://", "")],
    );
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
  await fourAtOnce(queue, ([from, to]) => sharp(from).resize({ width: SMALL }).avif({ quality: 50, effort: 3 }).toFile(to));
}

/** The address of each screen, for its live preview. One that something has to be pressed for has none. */
function writeAddresses() {
  const all = catalogue.products.flatMap((product) => [...placesOf(product).places].flatMap(([name, { path, act }]) => (act || path.startsWith("/view/") ? [] : [[name, path]])));
  writeFileSync(ADDRESSES, `${JSON.stringify(Object.fromEntries(all), null, 1)}\n`);
}

async function run() {
  writeAddresses();
  if (onlyAddresses) return;
  const all = [...catalogue.products.flatMap(shotsOfProduct), ...catalogue.sets.flatMap((set) => set.screens.flatMap((screen) => shotsOfScreen(set.id, screen)))];
  const queue = all.filter((shot) => !onlyLinks || hasLinks(shot)).filter((shot) => (onlyLinks && !asked.size) || (asked.size ? shot.of.some((name) => asked.has(name)) || asked.has(shot.file) : !sizes[shot.file] || !existsSync(join(FOLDER, `${shot.file}.avif`))));
  console.log(`${queue.length} of ${all.length} pictures to ${onlyLinks ? "read the links of" : "take"}`);
  const browser = await chromium.launch();
  const failed: string[] = [];
  await fourAtOnce(queue, (shot) => take(browser, shot).catch((error: Error) => failed.push(`${shot.file}: ${error.message.split("\n")[0]}`)), lanes);
  await browser.close();
  mkdirSync(LINKS, { recursive: true });
  for (const product of catalogue.products) connect(product);
  for (const file of readdirSync(LINKS)) if (!catalogue.products.some((product) => file === `${product.name}.json`)) rmSync(join(LINKS, file));
  const known = new Set(all.map((shot) => shot.file));
  for (const [file, size] of Object.entries(sizes)) if (typeof size === "string" || !known.has(file)) delete sizes[file];
  const small = Object.keys(sizes).filter((file) => hasSmall(file, Number(sizes[file][0])));
  for (const product of catalogue.products) {
    for (const [flow, name] of placesOf(product).same) sizes[flow] = name;
    for (const { name } of partsOfKind(product, "component").concat(partsOfKind(product, "block"))) if (fileOf(product, name) !== name) sizes[name] = fileOf(product, name);
  }
  const lines = Object.keys(sizes).sort().map((file) => ` ${JSON.stringify(file)}: ${JSON.stringify(sizes[file]).replace(",", ", ")}`);
  await shrink(small);
  for (const file of small) known.add(`${file}-small`);
  writeFileSync(SIZES, `{\n${lines.join(",\n")}\n}\n`);
  /* What is gone from Plain Pro goes from here too, or it would stay public. The stills of the videos are not made here. */
  for (const file of readdirSync(FOLDER)) if (file.endsWith(".avif") && !/-video-(light|dark)\.avif$/.test(file) && !known.has(file.slice(0, -5))) rmSync(join(FOLDER, file));
  if (failed.length) {
    console.error(failed.join("\n"));
    process.exitCode = 1;
  }
}

void run();
