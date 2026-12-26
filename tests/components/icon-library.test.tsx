import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { beforeEach, expect, test, vi } from "vitest";

import { IconLibrary } from "@/components/docs/icon-library";
import { drawingOf } from "@/components/docs/icon-outlines";
import { rankIcons } from "@/lib/icon-search";
import { ICONS, ICON_CATEGORIES } from "@/lib/icons";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push() {}, replace() {} }), useSearchParams: () => new URLSearchParams(), usePathname: () => "/icons" }));

/* Stands in for the browser: a test says which cards are near. next/link has an observer of its own, so take the one that watches cards. */
type Entry = { target: Element; isIntersecting: boolean };
const cards = vi.hoisted(() => ({ made: 0, watched: new Set<Element>(), tell: (() => {}) as (entries: Entry[]) => void }));
vi.hoisted(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(readonly call: typeof cards.tell) {}
      observe(target: Element) {
        if (!target.matches("li span")) return;
        if (cards.tell !== this.call) cards.made++;
        cards.tell = this.call;
        cards.watched.add(target);
      }
      unobserve(target: Element) {
        cards.watched.delete(target);
      }
      disconnect() {}
    },
  );
});

const OUTLINES = Object.fromEntries(ICONS.map(({ name }) => [name, drawingOf(name)]));
const list = () => render(<IconLibrary icons={ICONS} outlines={OUTLINES} />);
const drawn = () => document.querySelectorAll("li a[href^='/icons/'] svg").length;
const cardOf = (name: string) => document.querySelector(`li a[href^='/icons/${name}']`)!;
const scroll = (name: string, isIntersecting: boolean) => act(async () => cards.tell([{ target: cardOf(name).querySelector("span")!, isIntersecting }]));

const first = ICONS.filter((icon) => icon.category === ICON_CATEGORIES[0].id).length;
const far = ICONS.findLast((icon) => icon.category === ICON_CATEGORIES.at(-1)!.id)!;

beforeEach(() => window.history.replaceState(null, "", "/icons"));

test("every icon has its card and its name, and only the ones near the window are drawn", async () => {
  const { unmount } = list();
  expect(document.querySelectorAll("li a[href^='/icons/']")).toHaveLength(ICONS.length);
  expect(cardOf(far.name).textContent).toBe(far.title);
  expect(drawn()).toBe(first);

  await scroll(far.name, true);
  expect(cardOf(far.name).querySelector("svg")).not.toBeNull();
  expect(drawn()).toBe(first + 1);
  await scroll(far.name, false);
  expect(drawn()).toBe(first);

  /* One observer for all of them, which lets go of a card that is gone. */
  expect(cards.watched.size).toBe(ICONS.length);
  expect(cards.made).toBe(1);
  unmount();
  expect(cards.watched.size).toBe(0);
});

test("another style draws the icons near the window again and no others", async () => {
  list();
  await scroll(far.name, true);
  fireEvent.click(screen.getByRole("button", { name: "Glass" }));
  expect(drawn()).toBe(first + 1);
  expect(cardOf(far.name).querySelector("filter")).not.toBeNull();
  expect(cardOf(far.name).getAttribute("href")).toBe(`/icons/${far.name}?style=glass`);
});

test("the first matches of a search are drawn at once", async () => {
  list();
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: far.title } });
  await waitFor(() => expect(cardOf(far.name).querySelector("svg")).not.toBeNull());
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "" } });
  expect(drawn()).toBe(first);
});

test("the page from the server has the first icons drawn", () => {
  const page = document.createElement("div");
  page.innerHTML = renderToString(<IconLibrary icons={ICONS} outlines={OUTLINES} />);
  expect(page.querySelectorAll("li a[href^='/icons/'] svg")).toHaveLength(first);
  expect(page.querySelectorAll("li a[href^='/icons/']")).toHaveLength(ICONS.length);
});

test("paper gets the whole list", () => {
  list();
  fireEvent(window, new Event("beforeprint"));
  expect(drawn()).toBe(ICONS.length);
  fireEvent(window, new Event("afterprint"));
  expect(drawn()).toBe(first);
});

test("a letter that fits many icons shows the first of them at once, and then the others", async () => {
  list();
  const field = screen.getByRole("searchbox");
  const cardsNow = () => document.querySelectorAll("li a[href^='/icons/']").length;
  const matches = rankIcons(ICONS, "s");
  const seen: { cards: number; title: string | null }[] = [];
  const watch = new MutationObserver(() => seen.push({ cards: cardsNow(), title: screen.getAllByRole("heading")[0].textContent }));
  watch.observe(document.body, { childList: true, subtree: true, characterData: true });
  /* Outside of act, so that React draws the two steps one after the other as it does in a browser. */
  const env = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
  env.IS_REACT_ACT_ENVIRONMENT = false;
  try {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(field, "s");
    field.dispatchEvent(new Event("input", { bubbles: true }));
    await vi.waitFor(() => expect(cardsNow()).toBe(matches.length));
  } finally {
    env.IS_REACT_ACT_ENVIRONMENT = true;
    watch.disconnect();
  }
  expect(matches.length).toBeGreaterThan(240);
  /* The count is of all of them from the start. */
  expect(seen[0]).toEqual({ cards: 120, title: `${matches.length} matches` });
  expect([...document.querySelectorAll("li a[href^='/icons/']")].map((a) => a.getAttribute("href"))).toEqual(matches.map(({ name }) => `/icons/${name}`));
});
