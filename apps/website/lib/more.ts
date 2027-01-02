import type { LibraryCard } from "@/lib/latest";
import type { ProductLogo } from "@/lib/product-logos";

/*
 * "More like this": what stands under something that is open, closest first. Everything is worked out in the browser from one
 * small file (/api/more, made by lib/more-data.ts), so no server runs for it and nobody hears what someone looks at.
 *
 * A card gets points for what it shares with the open one. The points are in WEIGHTS. What someone saved and
 * opened last adds a little (TASTE). Nothing else counts: not what it costs, and not how often others open it. Then `mix` keeps the order from being ten of one product in a row.
 */

/** What is known about something, to compare it. */
export type About = {
  /** What people do with it, such as "sign in" or "payments" (TOPICS in lib/more-data.ts). */
  does: string[];
  /** The words of its name and its text that other things have too. */
  words: string[];
  /** The product it is a part of, or its group of screens. */
  home: string;
  /** What that is about: the kinds of a product. */
  areas: string[];
  /** The product whose look it has. */
  look?: string;
};
export type MoreCard = LibraryCard & { about: About };
/** The name and the logo of each product, by its address. */
export type MoreHome = { label: string; logo?: ProductLogo };
export type MoreFile = { cards: MoreCard[]; homes: Record<string, MoreHome> };
/** The one that is open. */
export type Open = { href: string; kind: string; about: About };

/** The most each thing that is shared can give. What it does and what it says count most. */
export const WEIGHTS = { does: 5, words: 5, kind: 1.5, home: 1, look: 0.75, areas: 0.5 };

/** Each card of the same product or group among the last few takes points off the next one of it, and there are never more than IN_A_ROW. */
const AGAIN = 1.2;
const LAST = 6;
const IN_A_ROW = 3;

/** How rare each word is. One that two things have says more than one that a hundred have. */
function rarity(lists: string[][]) {
  const counts = new Map<string, number>();
  for (const list of lists) for (const one of list) counts.set(one, (counts.get(one) ?? 0) + 1);
  return (one: string) => Math.log(1 + lists.length / (counts.get(one) ?? 1));
}

/** How much other lists have in common with this one, from 0 to 1, where a rare one counts more. */
function sharedWith(list: string[], weigh: (one: string) => number) {
  const sum = (some: string[]) => some.reduce((all, one) => all + weigh(one) ** 2, 0);
  const has = new Set(list);
  const own = sum(list);
  return (other: string[]) => {
    const both = sum(other.filter((one) => has.has(one)));
    return both && both / Math.sqrt(own * sum(other));
  };
}

/** What someone likes, the newest first, by address. It is only ever in their browser (lib/taste.ts). */
export type Taste = { /** In their account. */ saved: string[]; /** Opened last. */ opened: string[] };
/** The most that what someone saved and opened can add, and what one they have just seen loses. Together less than what the open one gives, so that always leads. */
export const TASTE = { saved: 2.5, opened: 1.25, seen: 3 };
/** How many of each count. */
const MOST = { saved: 12, opened: 6 };
/** How close a part of a product is to the whole product. */
const PART = 0.5;

/** Every card with its points, the closest first. Two with the same points stay in the order of the file, so the answer is always the same. */
export function scored(cards: MoreCard[], open: Open, taste: Taste = { saved: [], opened: [] }) {
  const does = rarity(cards.map(({ about }) => about.does));
  const words = rarity(cards.map(({ about }) => about.words));
  const { about } = open;
  const sameDoes = sharedWith(about.does, does);
  const sameWords = sharedWith(about.words, words);
  const known = new Map(cards.map((card) => [card.href, card]));
  /* How close a card is to the closest of these, from 0 to 1. One thing that fits says more than ten that fit a little. */
  const closeTo = (hrefs: string[]) => {
    const likes = hrefs.flatMap((href) => {
      const card = known.get(href);
      const [, kind, product, part] = href.split("/");
      if (!card) return kind === "products" && !part ? [(one: MoreCard) => (one.about.home === product ? PART : 0)] : [];
      const [likeDoes, likeWords] = [sharedWith(card.about.does, does), sharedWith(card.about.words, words)];
      return [(one: MoreCard) => (one === card ? 0 : (likeDoes(one.about.does) + likeWords(one.about.words)) / 2)];
    });
    return (one: MoreCard) => likes.reduce((most, like) => Math.max(most, like(one)), 0);
  };
  const others = (hrefs: string[], most: number) => hrefs.filter((href) => href !== open.href).slice(0, most);
  const opened = others(taste.opened, MOST.opened);
  const seen = new Set(opened);
  const nearSaved = closeTo(others(taste.saved, MOST.saved));
  const nearOpened = closeTo(opened);
  return cards
    .filter(({ href }) => href !== open.href)
    .map((card) => {
      const own = card.about;
      const points =
        WEIGHTS.does * sameDoes(own.does) +
        WEIGHTS.words * sameWords(own.words) +
        (card.kind === open.kind ? WEIGHTS.kind : 0) +
        (own.home === about.home ? WEIGHTS.home : 0) +
        ((own.look ?? own.home) === (about.look ?? about.home) ? WEIGHTS.look : 0) +
        (own.areas.some((one) => about.areas.includes(one)) ? WEIGHTS.areas : 0) +
        TASTE.saved * nearSaved(card) +
        TASTE.opened * nearOpened(card) -
        (seen.has(card.href) ? TASTE.seen : 0);
      return { card, points };
    })
    .sort((a, b) => b.points - a.points);
}

/** On a phone two whole pages fit beside each other, and a block takes the row. */
const isHalf = (card: MoreCard) => !!card.pictures?.phone;

/**
 * Takes the best one again and again, and one of a product that was just there counts a little less. So a close one still comes before
 * one that has little to do with it, and the list is not all of one product. On a phone no page stands alone beside an empty place.
 */
export function mix(ranked: { card: MoreCard; points: number }[]) {
  const left = [...ranked];
  const out: MoreCard[] = [];
  let halves = 0;
  while (left.length) {
    const near = out.slice(-LAST).map(({ about }) => about.home);
    const row = near.slice(-IN_A_ROW);
    let best = -1;
    let most = -Infinity;
    /* First with every rule. The last few can all be of one product, and then they come all the same. */
    for (const strict of [true, false]) {
      for (const [at, { card, points }] of left.entries()) {
        /* The rest has less than this one even with nothing taken off. */
        if (points <= most) break;
        const { home } = card.about;
        if (strict && (halves % 2 ? !isHalf(card) : row.length === IN_A_ROW && row.every((one) => one === home))) continue;
        const now = points - AGAIN * near.filter((one) => one === home).length;
        if (now > most) [best, most] = [at, now];
      }
      if (best >= 0) break;
    }
    const [{ card }] = left.splice(best, 1);
    halves = isHalf(card) ? halves + 1 : 0;
    out.push(card);
  }
  return out;
}

/** What to show under the open one. */
export const moreLike = (cards: MoreCard[], open: Open, taste?: Taste) => mix(scored(cards, open, taste));
