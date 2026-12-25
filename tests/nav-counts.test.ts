/* The numbers in the Library menu are the ones on the pages it opens. */
import { expect, test } from "vitest";

import { blockGroups, screenGroups } from "@/components/docs/groups";
import { navIndex } from "@/lib/catalog";
import { navCounts } from "@/lib/nav-counts";
import { proNav } from "@/lib/pro-nav";
import { SHOWCASE } from "@/lib/showcase";

test("the library counts what its pages list", () => {
  const cards = (groups: { cards: unknown[] }[]) => groups.reduce((sum, group) => sum + group.cards.length, 0);
  const pro = proNav();
  expect(navCounts()).toEqual({
    "/products": Object.keys(SHOWCASE).length,
    "/screens": cards(screenGroups()),
    "/blocks": cards(blockGroups()),
    "/components": navIndex().count + pro.components.reduce((sum, group) => sum + group.items.length, 0),
    "/icons": navIndex().icons,
  });
});
