import { readdirSync } from "node:fs";

import { fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { LoadFirst, LoadNear, PAGES } from "@/components/site/near";
import { LoadOutline } from "@/components/site/quiet";

const router = vi.hoisted(() => ({ prefetch: vi.fn(), path: "/" }));
vi.mock("next/navigation", () => ({ useRouter: () => router, usePathname: () => router.path }));

const LINKS = ["/screens/one", "/screens/two?view=late#part", "/", "/components/button.md", "/r/button.json", "/api/account/leave", "/view/board", "https://example.com/docs", "#part"];

beforeEach(() => {
  vi.useFakeTimers();
  router.prefetch.mockClear();
  render(
    <>
      <LoadNear />
      <div dangerouslySetInnerHTML={{ __html: LINKS.map((href) => `<a href="${href}"><span>${href}</span></a>`).join("") + '<a href="/docs" target="_blank"><span>window</span></a>' }} />
    </>,
  );
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const label = (href: string) => [...document.querySelectorAll("span")].find((one) => one.textContent === href)!;
let x = 0;
/** A pointer that comes to a link from somewhere else. */
const point = (href: string, clientX = ++x) => fireEvent.pointerOver(label(href), { clientX, clientY: 5 });
const asked = () => router.prefetch.mock.calls.map(([href]) => href);

test("a page loads once a pointer rests on its link", () => {
  point("/screens/one");
  vi.advanceTimersByTime(40);
  expect(asked()).toEqual([]);
  vi.advanceTimersByTime(20);
  expect(router.prefetch.mock.calls).toEqual([["/screens/one", { kind: "full" }]]);
  point("/screens/two?view=late#part");
  vi.advanceTimersByTime(60);
  expect(asked()).toEqual(["/screens/one", "/screens/two?view=late"]);
});

test("a pointer that keeps moving over a list asks for nothing", () => {
  for (let step = 0; step < 30; step++) {
    fireEvent.pointerMove(label(step % 10 < 5 ? "/screens/one" : "/screens/two?view=late#part"), { clientX: 100 + step, clientY: 5 });
    vi.advanceTimersByTime(16);
  }
  expect(asked()).toEqual([]);
});

test("a list that scrolls under a still pointer asks for nothing, and a press after it does", () => {
  point("/screens/one", 400);
  fireEvent.scroll(document);
  vi.advanceTimersByTime(60);
  point("/screens/two?view=late#part", 400);
  vi.advanceTimersByTime(60);
  expect(asked()).toEqual([]);
  fireEvent.pointerDown(label("/screens/two?view=late#part"), { clientX: 400, clientY: 5 });
  vi.advanceTimersByTime(60);
  expect(asked()).toEqual(["/screens/two?view=late"]);
});

test("Tab loads the page of the link it stops at, also when it scrolls there", () => {
  fireEvent.focusIn(label("/screens/one").parentElement!);
  vi.advanceTimersByTime(20);
  fireEvent.focusIn(label("/screens/two?view=late#part").parentElement!);
  fireEvent.scroll(document);
  vi.advanceTimersByTime(60);
  expect(asked()).toEqual(["/screens/two?view=late"]);
});

test("a finger that scrolls the page asks for nothing", () => {
  point("/screens/one");
  fireEvent.pointerCancel(label("/screens/one"));
  vi.advanceTimersByTime(60);
  expect(asked()).toEqual([]);
});

test("only pages load ahead: no file, no address of an account, no other site, no new window and not this page", () => {
  for (const href of [...LINKS.slice(2), "window"]) {
    point(href);
    vi.advanceTimersByTime(60);
  }
  expect(asked()).toEqual([]);
});

test("nothing loads ahead for people who save data, have a very slow line or are offline", async () => {
  for (const connection of [{ saveData: true }, { effectiveType: "2g" }, { effectiveType: "slow-2g" }, null]) {
    /* Without a connection to speak of, it is offline. */
    vi.stubGlobal("navigator", connection ? { connection } : { onLine: false });
    point("/screens/one");
    vi.advanceTimersByTime(60);
    render(<LoadOutline href="/icons/bell" />);
    phone();
    render(<LoadFirst />);
    await vi.advanceTimersByTimeAsync(1000);
  }
  expect(asked()).toEqual([]);
});

test("the outline of a kind of page loads by itself", () => {
  render(<LoadOutline href="/icons/bell" />);
  vi.advanceTimersByTime(1000);
  expect(router.prefetch.mock.calls).toEqual([["/icons/bell", { kind: "shell" }]]);
});

test("the outline waits until the page has loaded and has nothing left to do, and is not asked for after someone left", () => {
  const state = vi.spyOn(document, "readyState", "get").mockReturnValue("interactive");
  const { unmount } = render(<LoadOutline href="/icons/bell" />);
  const left = render(<LoadOutline href="/icons/left" />);
  vi.advanceTimersByTime(5000);
  expect(asked()).toEqual([]);
  let quiet = () => {};
  vi.stubGlobal("requestIdleCallback", (run: () => void) => ((quiet = run), 1));
  const cancel = vi.fn();
  vi.stubGlobal("cancelIdleCallback", cancel);
  left.unmount();
  state.mockReturnValue("complete");
  fireEvent.load(window);
  expect(asked()).toEqual([]);
  quiet();
  expect(asked()).toEqual(["/icons/bell"]);
  unmount();
  expect(cancel).toHaveBeenCalledOnce();
});

const phone = (hover = false) => vi.stubGlobal("matchMedia", (query: string) => ({ matches: query === "(hover: none)" && !hover }));

test("a phone loads the first three pages in view where links load nothing, and a computer none", async () => {
  const list = ["/api/x", "/", "/docs", "/screens/off", "/docs", "/screens/one", "/blocks/two", "/icons/three"];
  document.body.insertAdjacentHTML("beforeend", `<main>${list.map((href) => `<a href="${href}"></a>`).join("")}</main>`);
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
    const top = this.getAttribute("href") === "/screens/off" ? 9000 : 10;
    return { top, bottom: top + 20, width: 100 } as DOMRect;
  });
  phone(true);
  render(<LoadFirst />);
  await vi.advanceTimersByTimeAsync(1000);
  expect(asked()).toEqual([]);
  phone();
  render(<LoadFirst />);
  expect(asked()).toEqual([]);
  await vi.advanceTimersByTimeAsync(1000);
  expect(router.prefetch.mock.calls).toEqual(["/docs", "/screens/one", "/blocks/two"].map((href) => [href, { kind: "full" }]));
  /* On a list, what it lists comes first. */
  router.prefetch.mockClear();
  router.path = "/icons";
  render(<LoadFirst />);
  await vi.advanceTimersByTimeAsync(1000);
  expect(asked()).toEqual(["/icons/three", "/docs", "/screens/one"]);
  router.path = "/";
  document.querySelector("main")!.remove();
});

/** Parts of the site that must not load ahead, and why. */
const NEVER = {
  account: "only for who is signed in, and its address answers differently to others",
  signin: "the page to sign in",
  welcome: "the page after paying",
  view: "a frame, which is never opened as a page from a link",
};

test("every part of the site with pages loads ahead, or is listed here as one that must not", () => {
  const pages = readdirSync("app", { recursive: true, encoding: "utf8" })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => file.endsWith("/page.tsx"))
    .map((file) => `/${file.slice(0, -"/page.tsx".length)}`.replace(/\/\([^)]+\)/g, "").replace(/\[[^\]]+\]/g, "some-name") || "/");
  expect(pages.length).toBeGreaterThan(20);
  const part = (page: string) => page.split("/")[1];
  /* Add a new part to PAGES in components/site/near.tsx, or to NEVER above. */
  expect(pages.filter((page) => !PAGES.test(page) && !(part(page) in NEVER))).toEqual([]);
  expect(pages.filter((page) => PAGES.test(page) && part(page) in NEVER)).toEqual([]);
  expect(Object.keys(NEVER).filter((name) => !pages.some((page) => part(page) === name))).toEqual([]);
});
