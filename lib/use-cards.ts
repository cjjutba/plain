"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

import type { CardFile } from "@/lib/cards";
import type { LibraryCard } from "@/lib/latest";

/** What came of a list so far. */
type Loaded = { cards: LibraryCard[]; /** How many there are in all. */ total: number; /** The files that came. */ files: number; busy?: boolean; failed?: boolean };

const EMPTY: Loaded = { cards: [], total: Infinity, files: 0 };
/** After this a connection that hangs counts as lost, so there is a way to try again. */
const PATIENCE = 15_000;

/* Outside the page, so that going back to it finds what was there. Each list has its own place: an answer that comes late never lands in another one. */
const lists = new Map<string, Loaded>();
const listeners = new Set<() => void>();
function put(list: string, next: Loaded) {
  lists.set(list, next);
  listeners.forEach((listener) => listener());
}
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

async function next(list: string) {
  const now = lists.get(list) ?? EMPTY;
  if (now.busy || now.cards.length >= now.total) return;
  put(list, { ...now, busy: true, failed: false });
  try {
    const answer = await fetch(`/api/cards/${list}-${now.files}`, { signal: AbortSignal.timeout(PATIENCE) });
    /* The site was published again and the list got shorter, so this is its end. */
    if (answer.status === 404 && now.files > 0) return put(list, { ...now, busy: false, failed: false, total: now.cards.length });
    if (!answer.ok) throw new Error(`The cards answered ${answer.status}`);
    const file = (await answer.json()) as CardFile;
    /* When a new one was added in the meantime, everything moved down and the last cards come again. */
    const known = new Set(now.cards.map(({ href }) => href));
    const cards = [...now.cards, ...file.cards.filter(({ href }) => !known.has(href))];
    put(list, { cards, files: now.files + 1, total: file.cards.length === 0 ? cards.length : Math.max(file.total, cards.length) });
  } catch {
    put(list, { ...now, busy: false, failed: true });
  }
}

/** The cards of a list that came, and `want`, which asks for the next file. */
export function useCards(list: string) {
  const { cards, total, files, failed } = useSyncExternalStore(
    subscribe,
    () => lists.get(list) ?? EMPTY,
    () => EMPTY,
  );
  const want = useCallback(() => void next(list), [list]);
  /* What failed is asked for again when someone comes back to the list, and when the connection does. */
  useEffect(() => {
    if (lists.get(list)?.failed) want();
  }, [list, want]);
  useEffect(() => {
    if (!failed) return;
    window.addEventListener("online", want);
    return () => window.removeEventListener("online", want);
  }, [failed, want]);
  return { cards, total, files, failed: !!failed, want };
}
