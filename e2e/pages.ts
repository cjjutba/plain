import { readFileSync } from "node:fs";

import { BLOCKS } from "@/lib/blocks";
import { COMPONENTS, DESIGN_PAGES, DOC_PAGES } from "@/lib/catalog";
import { SCREENS } from "@/lib/screens";

import { ownChange, touched, touchedDemo } from "./changed";

/** `later` is a page that opens twice on a pull request and not four times, such as a step after the first one. */
export type Opened = { name: string; path: string; later?: boolean };

/** The pages of the site itself that the change reaches. One component, block and screen page stand for the rest, which are built the same way. */
export const SITE: Opened[] = [
  "/",
  "/pricing",
  "/pro",
  "/products",
  "/products/ai-assistant-app",
  "/products/ai-assistant-app/flow-upgrade",
  "/products/ai-assistant-app/button",
  "/products/user-accounts-app",
  "/products/inspiration-gallery",
  "/products/code-review-app",
  "/products/product-analytics-app",
  "/products/clinic-notes-app",
  "/products/forms-and-surveys-app",
  "/products/business-account-app",
  "/products/developer-cloud",
  "/products/payments-app",
  "/screens/claret-checkout-screen",
  "/components",
  "/components/button",
  "/components/data-table",
  "/blocks",
  "/blocks/board",
  "/blocks/data",
  "/screens",
  "/screens/pill-auth-screen",
  "/screens/auth",
  "/screens/billing",
  "/try/issues-screen",
  "/icons",
  "/icons/lock",
  "/signin",
  "/welcome",
  "/privacy",
  "/terms",
  "/refunds",
  ...DOC_PAGES.map((page) => page.href),
  ...DESIGN_PAGES.map((page) => page.href),
]
  .filter(touched)
  .map((path) => ({ name: path, path }));

/** The page of every component a change reaches, with its live demo and examples. All of them at night. */
export const COMPONENT_PAGES: Opened[] = COMPONENTS.filter(({ name }) => touchedDemo(name)).map(({ name }) => ({ name, path: `/components/${name}`, later: true }));

/* Pages a demo opens by an address that is not in its list of steps. */
const MORE: Record<string, string[]> = {
  "settings-screen": ["", "?page=members", "?page=billing"],
};

/** The steps or views the menu on a demo lists, read from its source so that a new one is never forgotten. */
function views(screen: string) {
  const source = readFileSync(`components/docs/screen-demos/${screen}.tsx`, "utf8");
  const list = source.match(/^const (STEPS|VIEWS)\b[^=]*= \[\n([\s\S]*?)^\]/m);
  if (!list) return MORE[screen] ?? [];
  const values = [...list[2].matchAll(/^ {2}\{ value: "([^"]+)"/gm)].map((match) => match[1]);
  if (!values.length) throw new Error(`Can't read the steps of ${screen}. Its demo no longer looks the way e2e/pages.ts expects`);
  return values.map((value) => `?${list[1] === "STEPS" ? "step" : "view"}=${value}`);
}

/** Every screen the change reaches on its first page, and every other step or view when its own code changed. */
export const SCREEN_VIEWS: Opened[] = SCREENS.filter(({ name }) => touched(`/view/${name}`)).flatMap(({ name }) => {
  const [first = "", ...rest] = views(name);
  return [first, ...(ownChange(name) ? rest : [])].map((query) => ({ name: name + query, path: `/view/${name}${query}`, later: query !== first }));
});

export const BLOCK_VIEWS: Opened[] = BLOCKS.filter(({ name }) => touched(`/view/${name}`)).map(({ name }) => ({ name, path: `/view/${name}` }));
