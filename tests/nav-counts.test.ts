/* The numbers in the Library menu are the ones on the pages it opens. */
import { expect, test } from "vitest";

import { navIndex } from "@/lib/catalog";
import { blockGroups, newest, screenGroups } from "@/lib/list-groups";
import { navCounts } from "@/lib/nav-counts";
import { proNav } from "@/lib/pro-nav";
import { SHOWCASE } from "@/lib/showcase";
import { SKILLS } from "@/lib/skills";

test("the library counts what its pages list", () => {
  const cards = (groups: { cards: unknown[] }[]) => groups.reduce((sum, group) => sum + group.cards.length, 0);
  const pro = proNav();
  expect(navCounts()).toEqual({
    "/products": Object.keys(SHOWCASE).length,
    "/screens": cards(screenGroups()),
    "/blocks": cards(blockGroups()),
    "/components": navIndex().count + pro.components.reduce((sum, group) => sum + group.items.length, 0),
    "/icons": navIndex().icons,
    "/skills": SKILLS.length,
  });
});

test("the New tab starts with the set or the product that came last, and is never the whole list", () => {
  const screens = screenGroups();
  const free = screens.filter(({ pro }) => !pro);
  expect(screens.find(({ cards }) => cards.some(({ href }) => href === newest("screen", screens)[0]))?.id).toBe("applications");
  /* Someone who adds a set gives it a place in the list by date. It comes first until then. */
  expect(newest("screen", [...screens, { ...screens[0], id: "not-listed", cards: [{ ...screens[0].cards[0], href: "/new" }] }])[0]).toBe("/new");
  for (const [kind, groups] of [["screen", screens], ["screen", free], ["block", blockGroups()]] as const) {
    const all = groups.flatMap(({ cards }) => cards);
    const some = newest(kind, [...groups]);
    expect(new Set(some).size).toBe(24);
    expect(some.length).toBeLessThan(all.length);
  }
});
