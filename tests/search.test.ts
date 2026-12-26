/* The site search: what it finds, the pictures it shows, and what it keeps. */
import { readFileSync, readdirSync } from "node:fs";

import { expect, test } from "vitest";

import { find, grouped } from "@/lib/find";
import { ICONS, searchIcons } from "@/lib/icons";
import { ALIASES, searchKit } from "@/lib/kit-search";
import { library } from "@/lib/library";
import { START } from "@/lib/search-start";
import { thumbFile } from "@/lib/thumbs";

const entries = library();
const titles = (query: string) => find(entries, query).hits.map((hit) => hit.entry.title);

test("a name finds the thing first, also when only its start is typed", () => {
  for (const [query, title] of [["date pick", "Date picker"], ["Button", "Button"], ["pill", "Pill auth"], ["codeblock", "Code block"], ["ai assistant", "AI assistant app"], ["dark mode", "Dark mode"]]) expect(titles(query)[0], query).toBe(title);
});

test("other names for a thing find it", () => {
  /* Two products have a screen that is called Log in, and those come first. */
  for (const [query, title] of [["modal", "Dialog"], ["snackbar", "Toast"], ["login", "Pill auth"], ["padlock", "Lock"]]) expect(titles(query).slice(0, 5), query).toContain(title);
});

test("the icons put the plain one before its variants", () => {
  for (const icon of ICONS.filter((i) => !i.name.includes("-"))) expect(searchIcons(icon.name)[0].name, icon.name).toBe(icon.name);
  expect(searchIcons("padlock")[0].name).toBe("lock");
});

test("what someone needs finds the screen with that state, and opens it there", () => {
  const { hits } = find(entries, "payment failed");
  expect(hits[0].view?.label).toBe("Payment failed");
  /* The name of a screen and then a state in it. */
  expect(find(entries, "popup membership payment failed").hits[0]).toMatchObject({ entry: { title: "Popup membership" }, view: { label: "Payment failed" } });
  /* It is not called that in every screen. */
  expect(find(entries, "my card was declined").hits.some((hit) => /declined|refused/i.test(hit.view?.label ?? ""))).toBe(true);
  expect(find(entries, "I need a page to book a hotel").hits[0].entry.from).toBe("Booking");
});

test("the kind of thing beside a name picks it, and a kind alone finds the page with all of them", () => {
  for (const [query, href] of [["bell icon", "/icons/bell"], ["dialog component", "/components/dialog"], ["code block", "/components/code-block"], ["icons", "/icons"], ["all icons", "/icons"], ["products", "/products"], ["skills", "/skills"], ["kill slop", "/skills#kill-ai-slop"], ["blocks", "/blocks"]]) {
    const { hits, loose } = find(entries, query);
    expect(hits[0].entry.href, query).toBe(href);
    expect(loose, query).toBe(false);
  }
  expect(find(entries, "calendar block").hits[0].entry.kind).toBe("block");
});

test("a typing mistake is read as the nearest word, and the search says which", () => {
  for (const [typed, meant] of [["calnedar", "calendar"], ["chekout", "checkout"], ["dashbord", "dashboard"], ["buton", "button"], ["btn", "button"]]) expect(find(entries, typed).fixed, typed).toBe(meant);
  expect(find(entries, "calendar").fixed).toBeUndefined();
});

test("with nothing to show it offers near words that do find something", () => {
  expect(find(entries, "").hits).toEqual([]);
  expect(find(entries, "?!").hits).toEqual([]);
  /* Nothing is near enough to offer. */
  expect(find(entries, "zzyzx")).toEqual({ hits: [], ideas: [] });
  const { hits, ideas } = find(entries, "breadstick");
  expect(hits).toEqual([]);
  expect(ideas).toContain("breadcrumb");
  for (const idea of ideas!) expect(titles(idea).length, idea).toBeGreaterThan(0);
  /* Words that never go together still give the ones that have some of them. */
  expect(find(entries, "zebra calendar").loose).toBe(true);
});

test("the group with the best match comes first", () => {
  expect(grouped(find(entries, "date picker").hits)[0].id).toBe("components");
  expect(grouped(find(entries, "loan").hits)[0].id).toBe("screens");
});

test("everything in the search has its small picture, and no picture is left over", () => {
  const wanted = new Set(
    entries.flatMap(({ thumb, views }) => [thumb, ...(views ?? []).map((view) => view.thumb)]).flatMap((thumb) => (thumb ? (thumb.mode ? [thumb.mode] : (["light", "dark"] as const)).map((mode) => thumbFile(thumb.name, mode)) : [])),
  );
  expect(readdirSync("public/thumbs").map((file) => `/thumbs/${file}`).sort(), "Run pnpm search:pictures with the site running").toEqual([...wanted].sort());
  for (const file of wanted) expect(readFileSync(`public${file}`).length, file).toBeLessThan(40_000);
  for (const entry of entries) if (entry.kind !== "doc") expect(entry.thumb ?? entry.shapes, entry.href).toBeTruthy();
});

test("everything has an address of its own, and what the search starts with is there", () => {
  const all = entries.map((entry) => entry.href);
  expect(new Set(all).size).toBe(all.length);
  for (const href of START) expect(all).toContain(href);
});

test("every other name in the search leads to a part that is still there", () => {
  for (const [word, names] of Object.entries(ALIASES)) {
    const found = searchKit(word, 100).map((hit) => hit.name);
    for (const name of names) expect(found, `${word} finds ${name}`).toContain(name);
  }
});
