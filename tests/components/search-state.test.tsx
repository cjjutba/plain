import { afterEach, expect, test } from "vitest";

import type { Entry } from "@/lib/library";
import { isOnList, isShown } from "@/lib/list-match";
import { getListPage, readListQuery, setListPage, writeListQuery } from "@/lib/list-query";
import { addRecent, clearRecent, getRecent } from "@/lib/recent";

afterEach(() => {
  clearRecent();
  window.history.replaceState(null, "", "/");
});

test("what was opened last comes first, once, and only the page of one thing counts", () => {
  for (const path of ["/", "/screens", "/docs/theming", "/blocks/board", "/icons/bell", "/products/ai-assistant-app/flow-welcome", "/blocks/board"]) addRecent(path);
  expect(getRecent()).toEqual(["/blocks/board", "/products/ai-assistant-app/flow-welcome", "/icons/bell"]);
  for (let n = 0; n < 20; n++) addRecent(`/components/part-${n}`);
  expect(getRecent()).toHaveLength(12);
  clearRecent();
  expect(getRecent()).toEqual([]);
  expect(localStorage.getItem("plain-recent")).toBeNull();
});

test("words that led somewhere are kept with the pages, once", () => {
  for (const one of ["?checkout", "/icons/bell", "?", "? ", `?${"x".repeat(41)}`, "?checkout"]) addRecent(one);
  expect(getRecent()).toEqual(["?checkout", "/icons/bell"]);
});

test("a list that was edited by hand can't break the search or lead somewhere else", () => {
  localStorage.setItem("plain-recent", JSON.stringify(["https://example.com", 4, null, "/blocks/board"]));
  addRecent("/icons/bell");
  expect(getRecent()).toEqual(["/icons/bell", "/blocks/board"]);
  localStorage.setItem("plain-recent", "{");
  addRecent("/icons/x");
  expect(getRecent()).toEqual(["/icons/x"]);
});

test("the search writes its words in the address of a list page, and nowhere else", () => {
  window.history.replaceState(null, "", "/screens?show=pro#auth");
  writeListQuery("pay");
  expect(location.search).toBe("?show=pro");
  const leave = setListPage({ kind: "screen" });
  writeListQuery(" pay & go ");
  expect(readListQuery()).toBe("pay & go");
  expect(location.search).toContain("show=pro");
  expect(location.hash).toBe("#auth");
  writeListQuery("");
  expect(location.search).toBe("?show=pro");
  leave();
  expect(getListPage()).toBeNull();
});

test("a list page shows its own kind and group, and never a screen of a product", () => {
  const entry = (part: Partial<Entry>): Entry => ({ kind: "screen", title: "", text: "", from: "Auth", href: "/screens/a", pro: false, words: "", ...part });
  expect(isOnList({ kind: "screen" }, entry({}))).toBe(true);
  expect(isOnList({ kind: "screen", group: "Auth" }, entry({}))).toBe(true);
  expect(isOnList({ kind: "screen", group: "Booking" }, entry({}))).toBe(false);
  expect(isOnList({ kind: "block" }, entry({}))).toBe(false);
  expect(isOnList({ kind: "screen" }, entry({ href: "/products/app/chat" }))).toBe(false);
  expect(isOnList({ kind: "block" }, entry({ kind: "block", href: "/products/app/composer" }))).toBe(true);
});

test("the filter for free and Pro counts for the matches too", () => {
  const entry = (pro: boolean) => ({ pro }) as Entry;
  expect([isShown(entry(true), "free"), isShown(entry(false), "free"), isShown(entry(true), "pro"), isShown(entry(false), "pro")]).toEqual([false, true, true, false]);
  expect([isShown(entry(true), null), isShown(entry(false), "x")]).toEqual([true, true]);
});
