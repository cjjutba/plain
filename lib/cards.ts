import type { Entry } from "@/lib/library";
import { blockCards, latestCards, type LibraryCard } from "@/lib/latest";

/*
 * The lists of the library home, cut into small files. The home page carries the first cards of
 * one, and someone who scrolls asks for a file at a time, so a list can grow to thousands and
 * nobody downloads more than they look at. /api/cards/<list>-<number> answers one.
 */
export const CARDS_IN_FILE = 48;

/** A file of a list, and how many cards the whole list has. */
export type CardFile = { total: number; cards: LibraryCard[] };

const KINDS = {
  latest: latestCards,
  product: (entries: Entry[]) => latestCards(entries).filter((card) => card.kind === "product"),
  screen: (entries: Entry[]) => latestCards(entries).filter((card) => card.kind === "screen"),
  block: blockCards,
};
const PRICES = { all: () => true, free: (card: LibraryCard) => !card.pro, pro: (card: LibraryCard) => card.pro };

/** Every file by its name, such as latest-all-0. An empty list has one file too, which says so. */
export function cardFiles(entries: Entry[]): Map<string, CardFile> {
  const files = new Map<string, CardFile>();
  for (const [kind, cardsOf] of Object.entries(KINDS)) {
    const all = cardsOf(entries);
    for (const [price, fits] of Object.entries(PRICES)) {
      const cards = all.filter(fits);
      for (let at = 0; at === 0 || at * CARDS_IN_FILE < cards.length; at++)
        files.set(`${kind}-${price}-${at}`, { total: cards.length, cards: cards.slice(at * CARDS_IN_FILE, (at + 1) * CARDS_IN_FILE) });
    }
  }
  return files;
}
