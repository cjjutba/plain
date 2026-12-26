/*
 * The site's own controls: the D key, the sun and moon pair,
 * the search, the list of icons, the skip link and the one-demo-at-a-time loader.
 */
import { readFileSync } from "node:fs";

import { act, fireEvent, render, renderHook, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";

import { Example } from "@/components/docs/example";
import { IconLibrary } from "@/components/docs/icon-library";
import { drawingOf, drawingsOf } from "@/components/docs/icon-outlines";
import { iconSvg } from "@/lib/icon-svg";
import { ICONS, ICON_STYLES, type IconCategory } from "@/lib/icons";
import { PreviewCard } from "@/components/docs/preview-card";
import { ModeHotkey, ModePair, useFrameMode } from "@/components/site/look";
import { Search } from "@/components/site/search";
import { SkipLink } from "@/components/site/skip-link";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getLook, LOOK_KEY, parseLook, setLook } from "@/lib/look";
import { CONTENT_ID } from "@/lib/site";

/* Next changes the address with pushState, which fires no hashchange. */
const NO_PARAMS = new URLSearchParams();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: (href: string) => window.history.pushState(null, "", href) }), useSearchParams: () => NO_PARAMS }));

beforeEach(() => act(() => setLook({ mode: "dark" })));

test("D switches the mode, once per press", () => {
  render(<ModeHotkey />);
  fireEvent.keyDown(document.body, { key: "d" });
  expect(getLook().mode).toBe("light");
  fireEvent.keyDown(document.body, { key: "d", repeat: true });
  expect(getLook().mode).toBe("light");
});

test.each(["menu", "listbox", "combobox", "tree", "menubar"])("D is left alone inside a %s", (role) => {
  render(
    <>
      <ModeHotkey />
      <div role={role}>
        <button type="button">Item</button>
      </div>
    </>,
  );
  fireEvent.keyDown(screen.getByText("Item"), { key: "d" });
  expect(getLook().mode).toBe("dark");
});

test("D is left alone in a field, with a modifier, and once something else has used it", () => {
  render(
    <>
      <ModeHotkey />
      <input aria-label="Name" />
      <button type="button" onKeyDown={(e) => e.preventDefault()}>
        Mine
      </button>
    </>,
  );
  fireEvent.keyDown(screen.getByLabelText("Name"), { key: "d" });
  fireEvent.keyDown(document.body, { key: "d", metaKey: true });
  fireEvent.keyDown(screen.getByText("Mine"), { key: "d" });
  expect(getLook().mode).toBe("dark");
});

test("System is saved as a choice, shows what the device has, and a choice saved before still counts", () => {
  act(() => setLook({ mode: "system" }));
  /* The device of these tests is light. */
  expect(getLook()).toMatchObject({ mode: "light", choice: "system" });
  act(() => setLook({ density: "compact" }));
  expect(JSON.parse(localStorage.getItem(LOOK_KEY)!)).toEqual({ mode: "system", density: "compact" });
  act(() => setLook({ density: "comfortable" }));
  expect(parseLook('{"mode":"light","density":"compact"}')).toEqual({ mode: "light", choice: "light", density: "compact" });
  expect(parseLook('{"mode":"nope"}')).toMatchObject({ mode: "dark", choice: "dark" });
});

test("an app that runs keeps its mode when the device changes, and follows a new choice", () => {
  const real = window.matchMedia;
  let dark = false;
  const heard = new Set<() => void>();
  window.matchMedia = (() => ({
    get matches() {
      return dark;
    },
    addEventListener: (_: string, listener: () => void) => heard.add(listener),
    removeEventListener: (_: string, listener: () => void) => heard.delete(listener),
  })) as unknown as typeof window.matchMedia;
  try {
    act(() => setLook({ mode: "system" }));
    const app = renderHook(({ running }) => useFrameMode(running), { initialProps: { running: true } });
    act(() => {
      dark = true;
      heard.forEach((listener) => listener());
    });
    expect(getLook().mode).toBe("dark");
    expect(app.result.current).toBe("light");
    act(() => setLook({ mode: "dark" }));
    expect(app.result.current).toBe("dark");
    act(() => setLook({ mode: "system" }));
    app.rerender({ running: false });
    act(() => {
      dark = false;
      heard.forEach((listener) => listener());
    });
    expect(app.result.current).toBe("light");
  } finally {
    window.matchMedia = real;
  }
});

test("the sun and moon pair is one Tab stop and takes the arrow keys", async () => {
  const user = userEvent.setup();
  render(
    <TooltipProvider>
      <ModePair />
    </TooltipProvider>,
  );
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Dark mode" }));
  await user.keyboard("{ArrowLeft}");
  expect(getLook().mode).toBe("light");
  expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Light mode" }));
  await user.tab();
  expect(document.activeElement).toBe(document.body);
});

test("the skip link goes to the main part of the page, which takes focus for it alone", async () => {
  const user = userEvent.setup();
  render(
    <>
      <SkipLink />
      <a href="#first">In the bar</a>
      <main id={CONTENT_ID}>
        <p>Plain text</p>
        <a href="#next">In the page</a>
      </main>
    </>,
  );
  const main = screen.getByRole("main");
  const link = screen.getByRole("link", { name: "Skip to content" });
  expect(link.getAttribute("href")).toBe(`#${CONTENT_ID}`);

  await user.click(screen.getByText("Plain text"));
  expect(document.activeElement).toBe(document.body);

  link.focus();
  await user.keyboard("{Enter}");
  expect(document.activeElement).toBe(main);
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole("link", { name: "In the page" }));
  expect(main.hasAttribute("tabindex")).toBe(false);
});

test("an example loads by component and name, and an unknown one shows nothing", async () => {
  const { container } = render(<Example component="nope" id="Nope" />);
  expect(container.textContent).toBe("");
  render(<Example component="button" id="Variants" />);
  expect(await screen.findByRole("button", { name: "Save changes" })).toBeTruthy();
});

test("the icon list links to a page for every icon, in the style that is picked", async () => {
  const user = userEvent.setup();
  window.history.replaceState(null, "", "/icons");
  render(
    <TooltipProvider>
      <IconLibrary icons={ICONS} outlines={Object.fromEntries(ICONS.map(({ name }) => [name, drawingOf(name)]))} />
    </TooltipProvider>,
  );
  const links = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
  expect(links.sort()).toEqual(ICONS.map((icon) => `/icons/${icon.name}`).sort());

  await user.click(screen.getByRole("button", { name: "Solid" }));
  expect(window.location.search).toBe("?style=solid");
  await user.type(screen.getByRole("searchbox", { name: "Search icons" }), "padlock");
  expect(screen.getByRole("link", { name: "Lock" }).getAttribute("href")).toBe("/icons/lock?style=solid");
  window.history.replaceState(null, "", "/");
});

test("the icon list asks for the drawings of a category once, when a search needs them", async () => {
  const user = userEvent.setup();
  const answers = vi.spyOn(globalThis, "fetch").mockImplementation(async (address) => Response.json(drawingsOf(String(address).split("/").at(-1) as IconCategory)));
  render(
    <TooltipProvider>
      <IconLibrary icons={ICONS} outlines={{ check: drawingOf("check") }} />
    </TooltipProvider>,
  );
  const field = screen.getByRole("searchbox", { name: "Search icons" });
  await user.type(field, "padlock");
  await waitFor(() => expect(screen.getByRole("link", { name: "Lock" }).querySelector("svg")).toBeTruthy());
  await user.clear(field);
  await user.type(field, "padlock");
  expect(answers.mock.calls.filter(([address]) => address === "/api/icons/security")).toHaveLength(1);
  answers.mockRestore();
});

test("every icon has a drawing of its own in every style, and a file for each", () => {
  for (const { name } of ICONS) {
    const files = ICON_STYLES.map((style) => iconSvg(name, style.id));
    for (const svg of files) expect(svg, name).toMatch(/^<svg [^>]*viewBox="0 0 16 16"[^>]*>[\s\S]*<(path|circle|rect|line|g)\b[\s\S]*<\/svg>\s*$/);
    expect(new Set(files).size, name).toBe(files.length);
  }
});

test("every icon marks its stone, moves only parts it has, and is soon at rest again", () => {
  for (const { name } of ICONS) {
    const { drawing, motion } = drawingOf(name);
    expect(drawing.some((shape) => shape.stone), `${name} has no stone`).toBe(true);
    const parts = new Set(drawing.map((shape) => shape.part));
    for (const [part, moves] of Object.entries(motion)) {
      expect(parts, `${name} moves ${part}`).toContain(part);
      for (const { to, frames, draw, duration = 500, delay = 0, lag = 0 } of [moves].flat()) {
        expect(duration + delay + lag, `${name} ${part}`).toBeLessThanOrEqual(1250);
        expect(to ?? draw ?? frames, `${name} ${part} has a move that does nothing`).toBeTruthy();
      }
    }
  }
});

test("letters typed before the search dialog has loaded go into its field, and not to the page's own keys", async () => {
  render(
    <>
      <ModeHotkey />
      <Search />
    </>,
  );
  fireEvent.keyDown(window, { key: "k", ctrlKey: true });
  for (const key of ["d", "a", "x", "Backspace"]) fireEvent.keyDown(document.body, { key });
  expect(((await screen.findByRole("combobox", { name: "Search" })) as HTMLInputElement).value).toBe("da");
  expect(getLook().mode).toBe("dark");
});

test("a press somewhere else calls off a search that has not loaded yet", async () => {
  render(
    <>
      <Search />
      <input aria-label="Name" />
    </>,
  );
  fireEvent.keyDown(window, { key: "k", ctrlKey: true });
  fireEvent.pointerDown(screen.getByLabelText("Name"));
  expect(fireEvent.keyDown(screen.getByLabelText("Name"), { key: "b" })).toBe(true);
  await act(() => import("@/components/site/search-dialog"));
  expect(screen.queryByRole("dialog")).toBeNull();
});

test("the file icons take their values from is not a client one, or an icon loses its moves on the server", () => {
  expect(readFileSync("components/icons/icon.tsx", "utf8")).not.toMatch(/^["']use client["']/m);
});

test("a card on the components page keeps its link and loads its demo when it comes near", async () => {
  /* next/link watches its links too, so take only the card's own. */
  const seen: ((entries: object[], observer: object) => void)[] = [];
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(call: (typeof seen)[number], options?: { rootMargin?: string }) {
        if (options?.rootMargin === "600px 0px") seen.push(call);
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  render(<PreviewCard name="button" title="Button" />);
  expect(screen.getByRole("link", { name: /^Button/ })).toHaveProperty("pathname", "/components/button");
  expect(document.querySelector("[data-slot=button]")).toBeNull();
  await act(async () => seen[0]([{ isIntersecting: true }], {}));
  await waitFor(() => expect(document.querySelector("[data-slot=button]")).not.toBeNull());
});
