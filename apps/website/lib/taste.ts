import { savedNow, chosenNow } from "@/components/site/account/saves";
import { accountOnce, whoNow } from "@/components/site/account/who";

import type { Taste } from "./more";
import { getRecent } from "./recent";

/*
 * What "More like this" knows about someone: what they saved, which their account says anyway, and what they opened last, which
 * this browser keeps for the search (lib/recent.ts). The list is put in order here, so none of it is sent anywhere.
 */

/* The list doesn't wait longer than this for the account. */
const PATIENCE = 1500;
let saved: string[] = [];

/** Asks for the account, which the page has mostly asked for already. */
export async function tasteReady() {
  if (whoNow() === "visitor") return;
  const late = new Promise<undefined>((done) => setTimeout(done, PATIENCE));
  const answer = accountOnce().then((account) => void (saved = account?.saved ?? []));
  await Promise.race([answer, late]);
}

/* What each list went by, for as long as the tab is open. So a reload and the way back have the same order, whatever was opened since. */
const KEY = "plain-taste";
const MOST = 30;
function kept(): [href: string, opened: string[], saved: string[]][] {
  try {
    const lists: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? "[]");
    return Array.isArray(lists) ? lists : [];
  } catch {
    return [];
  }
}

/** What to go by under this one. */
export function tasteFor(href: string): Taste {
  const member = whoNow() !== "visitor";
  const lists = kept();
  const before = lists.find(([of]) => of === href);
  /* After someone signed out, what they saved counts no more. */
  if (before) return { opened: before[1], saved: member ? before[2] : [] };
  const taste = { opened: getRecent().filter((one) => one.startsWith("/") && one !== href), saved: member ? savedNow(saved, chosenNow()).map((name) => `/${name}`) : [] };
  try {
    sessionStorage.setItem(KEY, JSON.stringify([[href, taste.opened, taste.saved], ...lists].slice(0, MOST)));
  } catch {}
  return taste;
}
