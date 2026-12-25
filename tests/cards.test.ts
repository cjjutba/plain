import { expect, test } from "vitest";

import { CARDS_IN_FILE, cardFiles } from "@/lib/cards";
import { blockCards, latestCards } from "@/lib/latest";
import { library, type Entry } from "@/lib/library";

/** The cards of a list, put together from its files. */
function joined(files: ReturnType<typeof cardFiles>, list: string) {
  const cards = [];
  for (let at = 0; files.has(`${list}-${at}`); at++) cards.push(...files.get(`${list}-${at}`)!.cards);
  return cards;
}

test("the files of a list hold every card once and in order", () => {
  const entries = library();
  const files = cardFiles(entries);
  expect(joined(files, "latest-all")).toEqual(latestCards(entries));
  expect(joined(files, "block-pro")).toEqual(blockCards(entries));
  expect(joined(files, "screen-free")).toEqual(latestCards(entries).filter((card) => card.kind === "screen" && !card.pro));
  for (const [name, { total, cards }] of files) {
    expect(cards.length, name).toBeLessThanOrEqual(CARDS_IN_FILE);
    expect(total, name).toBe(joined(files, name.replace(/-\d+$/, "")).length);
  }
});

test("an empty list says so, and thousands stay in small files", () => {
  const product = library().find((entry) => entry.kind === "product")!;
  const many: Entry[] = Array.from({ length: 5000 }, (_, n) => ({ ...product, href: `/products/${n}` }));
  const files = cardFiles(many);
  expect(files.get("product-free-0")).toEqual({ total: 0, cards: [] });
  expect(joined(files, "product-all")).toHaveLength(5000);
  /* Cloudflare takes 20,000 files. */
  expect(files.size).toBeLessThan(500);
  for (const file of files.values()) expect(JSON.stringify(file).length).toBeLessThan(60_000);
});
