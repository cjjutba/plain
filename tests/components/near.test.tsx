import { fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { LoadNear, LoadOutline } from "@/components/site/near";

const router = vi.hoisted(() => ({ prefetch: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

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

test("nothing loads ahead for people who save data or have a very slow line", () => {
  for (const connection of [{ saveData: true }, { effectiveType: "2g" }]) {
    vi.stubGlobal("navigator", { connection });
    point("/screens/one");
    vi.advanceTimersByTime(60);
    render(<LoadOutline href="/icons/bell" />);
  }
  expect(asked()).toEqual([]);
});

test("the outline of a kind of page loads by itself", () => {
  render(<LoadOutline href="/icons/bell" />);
  expect(router.prefetch.mock.calls).toEqual([["/icons/bell", { kind: "shell" }]]);
});
