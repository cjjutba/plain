"use client";

import { useSyncExternalStore } from "react";

import { moreLike, type MoreCard, type MoreFile, type Open } from "@/lib/more";
import { tasteFor, tasteReady } from "@/lib/taste";

/* One file for every list, asked for once someone gets near one. All of this is outside the page, so going back finds the same cards in the same order. */
let file: MoreFile | undefined;
let asking: Promise<void> | undefined;
let failed = false;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
/** After this a connection that hangs counts as lost, so there is a way to try again. */
const PATIENCE = 15_000;

function want() {
  if (file || asking) return;
  if (failed) {
    failed = false;
    tell();
  }
  const ready = tasteReady();
  asking = fetch("/api/more", { signal: AbortSignal.timeout(PATIENCE) })
    .then(async (answer) => {
      if (!answer.ok) throw new Error(`/api/more answered ${answer.status}`);
      const more = (await answer.json()) as MoreFile;
      await ready;
      file = more;
    })
    .catch(() => {
      failed = true;
    })
    .finally(() => {
      asking = undefined;
      tell();
    });
}

/* The order is made once for each thing that was open. It never changes under someone who scrolls or comes back. */
const orders = new Map<string, MoreCard[]>();
function orderFor({ cards }: MoreFile, { href, kind, about }: Omit<Open, "about"> & { about?: Open["about"] }) {
  const known = about ?? cards.find((card) => card.href === href)?.about;
  if (!known) return;
  let order = orders.get(href);
  /* The page of a product has all of its own parts already. */
  if (!order) orders.set(href, (order = moreLike(kind === "product" ? cards.filter((card) => card.about.home !== known.home) : cards, { href, kind, about: known }, tasteFor(href))));
  return order;
}

const now = () => file;
const broke = () => failed;
/** What goes under the open one, and `want`, which asks for it. `cards` is undefined until it is here. */
export function useMore(open: Omit<Open, "about"> & { about?: Open["about"] }) {
  const here = useSyncExternalStore(subscribe, now, () => undefined);
  const lost = useSyncExternalStore(subscribe, broke, () => false);
  return { cards: here && orderFor(here, open), homes: here?.homes, failed: lost, want };
}
