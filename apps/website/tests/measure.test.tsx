import { render } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const fetched = vi.fn(async () => new Response());
const bodies = () => (fetched.mock.calls as unknown as [string, RequestInit][]).map(([, init]) => JSON.parse(init.body as string));

/* Each test starts as a page that was just opened, because the file counts what it sent. */
async function open(path = "/") {
  window.history.replaceState(null, "", path);
  vi.resetModules();
  return import("@/lib/measure");
}

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "phc_test");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", window.location.origin);
  vi.stubGlobal("fetch", fetched);
});
afterEach(() => {
  fetched.mockClear();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("sends a page without what is after ? or #, and without an id of anyone", async () => {
  const { sendPage } = await open("/welcome?checkout=secret-1&utm_source=news&utm_medium=a%20b%40c.de#token");
  sendPage();
  sendPage();
  const [first, second] = bodies();
  expect(first.event).toBe("$pageview");
  expect(first.properties).toMatchObject({ distinct_id: "$posthog_cookieless", $cookieless_mode: true, $pathname: "/welcome", $referring_domain: "$direct", utm_source: "news" });
  expect(first.properties).not.toHaveProperty("utm_medium");
  expect(second.properties).not.toHaveProperty("utm_source");
  expect(JSON.stringify([first, second])).not.toMatch(/secret|token/);
  expect(document.cookie).toBe("");
  expect(localStorage.length).toBe(0);
});

it("sends nothing without a key, at another address, in a test browser or after a no", async () => {
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "");
  (await open()).sendPage();
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "phc_test");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://plainui.dev");
  (await open()).sendPage();
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", window.location.origin);
  const { sendPage } = await open();
  for (const [name, value] of [["webdriver", true], ["doNotTrack", "1"], ["globalPrivacyControl", true]] as const) {
    Object.defineProperty(navigator, name, { value, configurable: true });
    sendPage();
    delete (navigator as unknown as Record<string, unknown>)[name];
  }
  expect(fetched).not.toHaveBeenCalled();
  sendPage();
  expect(fetched).toHaveBeenCalledTimes(1);
});

it("knows our install commands and no other text", async () => {
  const { installIn } = await open();
  expect(installIn("npx shadcn@latest add @plain-ui/button @plain-ui/input")).toEqual({ items: "@plain-ui/button @plain-ui/input", pro: false, as: "command" });
  expect(installIn("pnpm dlx shadcn@latest add @plain-pro/loft-app\n")).toEqual({ items: "@plain-pro/loft-app", pro: true, as: "command" });
  expect(installIn("I am me@home.de. Run npx shadcn@latest add @plain-ui/button, then")).toEqual({ items: "@plain-ui/button", pro: false, as: "text" });
  for (const text of ["PLAINPRO-1234", "PLAIN_LICENSE_KEY=PLAINPRO-1234", "npx shadcn@latest add https://other.dev/x.json"]) expect(installIn(text)).toBeUndefined();
});

it("sees a copy without getting in its way", async () => {
  const kept: string[] = [];
  const writeText = vi.fn(async (text: string) => void kept.push(text));
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
  const { listen } = await open();
  const stop = listen();
  await navigator.clipboard.writeText("npx shadcn@latest add @plain-ui/button");
  await navigator.clipboard.writeText("PLAINPRO-1234");
  writeText.mockRejectedValueOnce(new Error("no"));
  await expect(navigator.clipboard.writeText("npx shadcn@latest add @plain-ui/card")).rejects.toThrow("no");
  stop();
  expect(navigator.clipboard.writeText).toBe(writeText);
  expect(kept).toHaveLength(2);
  expect(bodies().map(({ properties }) => properties.items)).toEqual(["@plain-ui/button"]);
});

it("keeps words that could be someone's out of a search", async () => {
  const { send } = await open();
  for (const words of ["me@home.de", "PLAINPRO-1234", "0171 2345678", "x"]) send("search empty", { words });
  send("search empty", { words: " Kanban Board " });
  expect(bodies().map(({ properties }) => properties.words)).toEqual(["kanban board"]);
});

it("cleans an error and sends each one once", async () => {
  const { sendError } = await open("/account");
  const broken = new TypeError("No account me@home.de, jane%40home.de at /welcome?checkout=abc with K7F2-99AB for $49.00 (reading 'map')");
  broken.stack = `TypeError: x\n    at go (${window.location.origin}/_next/a.js?dpl=1:2:30)\n    at https://other.dev/b.js:1:1`;
  sendError(broken);
  sendError(broken);
  sendError({ email: "me@home.de" });
  expect(fetched).toHaveBeenCalledTimes(2);
  const [{ properties }, thrown] = bodies();
  expect(properties.$exception_list[0]).toMatchObject({ type: "TypeError", value: "No account [value] [value] at /welcome with [value] for [value] (reading 'map')" });
  expect(properties.$exception_list[0].stacktrace.frames.at(-1)).toMatchObject({ function: "go", filename: "/_next/a.js", lineno: 2, colno: 30, in_app: true });
  expect(JSON.stringify(thrown)).not.toContain("home.de");
});

it("leaves out errors that are not ours", async () => {
  const { sendError } = await open();
  const theirs = new Error("broke");
  theirs.stack = "Error: broke\n    at x (chrome-extension://abc/a.js:1:2)";
  sendError(theirs);
  sendError("Script error.");
  sendError(new DOMException("stopped", "AbortError"));
  expect(fetched).not.toHaveBeenCalled();
});

it("keeps what a browser quotes out of an error, and stays quick on a long one", async () => {
  const { clean, sendError, pathOf } = await open();
  expect(clean(`Unexpected token 'J', "Jane Doe, "... is not valid JSON`)).toBe("Unexpected token 'J', [text]... is not valid JSON");
  expect(clean("Can't find 'Jane Doe' here")).toBe("Can't find [text] here");
  expect(clean("Minified React error #418; visit https://react.dev/errors/418?args[]=Jane")).toBe("Minified React error #418; visit [value]");
  expect(clean("see bought?checkout=ab")).toBe("see bought");
  const started = performance.now();
  sendError(new Error("x".repeat(500_000)));
  expect(performance.now() - started).toBeLessThan(500);
  expect(["/components/input-2", "/icons/check", "/account/me@home.de", "/9f8e7d6c5b4a39281706aa"].map(pathOf)).toEqual(["/components/input-2", "/icons/check", "/other", "/other"]);
});

it.each(["https://plainui.dev", "https://staging.plainui.dev"])("knows which demo a link opens on %s", async (site) => {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", site);
  vi.stubEnv("NEXT_PUBLIC_PRO_URL", "https://demos.plainui.dev");
  const { demoOf } = await open();
  expect(demoOf(new URL("https://booking.plainui.dev/a?mode=dark"))).toBe("booking");
  expect(demoOf(new URL("/try/booking-app", window.location.href))).toBe("booking");
  expect(demoOf(new URL("https://demos.plainui.dev/view/composer?mode=dark"))).toBe("composer");
  expect(demoOf(new URL("https://demos.plainui.dev/preview?to=%2Floft%2Fchat"))).toBe("loft");
  for (const other of ["https://github.com/x", "https://notplainui.dev", site]) expect(demoOf(new URL(other))).toBeUndefined();
});

it("says where a press on the prices came from, and which recommendation was opened", async () => {
  const { listen } = await open("/screens/pill-auth-screen");
  document.body.innerHTML = `
    <a href="/pricing">menu</a>
    <aside aria-label="Offer"><a href="/pricing">offer</a></aside>
    <main><a href="/pricing">page</a>
      <div data-recommended>
        <div data-item="a"><a data-item-link href="/screens/a">no</a></div>
        <div data-item="loft/b"><a data-item-link href="/products/loft/b">second</a></div>
        <div><a data-item-link href="/products/booking-app">whole product</a></div>
      </div>
      <div data-item="c"><a data-item-link href="/screens/c">not recommended</a></div>
    </main>
    <div data-item-view><a href="/pricing">item</a></div>`;
  document.body.addEventListener("click", (e) => e.preventDefault());
  /* As a card does that opens in place, before anything on the page itself hears the press. */
  const inPlace = (e: Event) => void ((e.target as Element).textContent === "second" && history.pushState(null, "", "/products/loft/b"));
  document.addEventListener("click", inPlace, true);
  const stop = listen();
  for (const link of document.querySelectorAll("a")) if (link.textContent !== "no") link.click();
  stop();
  document.removeEventListener("click", inPlace, true);
  expect(bodies().find(({ event }) => event === "recommendation opened")?.properties.$pathname).toBe("/screens/pill-auth-screen");
  expect(bodies().map(({ event, properties: { from, item, place } }) => [event, from ?? item, place])).toEqual([
    ["prices pressed", "menu", undefined],
    ["prices pressed", "offer", undefined],
    ["prices pressed", "page", undefined],
    ["recommendation opened", "products/loft/b", 2],
    ["recommendation opened", "products/booking-app", 3],
    ["prices pressed", "item", undefined],
  ]);
  document.body.innerHTML = "";
});

it("names a saved item only by an address of ours, and the release with everything", async () => {
  const { send } = await open();
  send("item saved", { item: "screens/pill-auth-screen" });
  send("item saved", { item: "me@home.de" });
  expect(bodies().map(({ properties }) => properties.item)).toEqual(["screens/pill-auth-screen", "other"]);
  expect(bodies()[0].properties.release).toMatch(/^\d+\.\d+\.\d+$/);
});

it("counts an item after a second, and not one that someone only passed", async () => {
  await open();
  const { Opened } = await import("@/components/site/opened");
  const { measure } = await import("@/lib/note");
  await measure();
  vi.useFakeTimers();
  const { rerender, unmount } = render(<Opened kind="screen" item="screens/a" pro={false} />);
  vi.advanceTimersByTime(400);
  rerender(<Opened kind="screen" item="screens/b" pro />);
  vi.advanceTimersByTime(1000);
  unmount();
  vi.useRealTimers();
  await vi.waitFor(() => expect(fetched).toHaveBeenCalled());
  expect(bodies().map(({ event, properties: { kind, item, pro } }) => ({ event, kind, item, pro }))).toEqual([{ event: "item opened", kind: "screen", item: "screens/b", pro: true }]);
});

it("waits for a tab in the background", async () => {
  await open();
  const { Opened } = await import("@/components/site/opened");
  await (await import("@/lib/note")).measure();
  const seen = vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
  vi.useFakeTimers();
  const { unmount } = render(<Opened kind="icon" item="icons/check" pro={false} />);
  await vi.advanceTimersByTimeAsync(5000);
  expect(fetched).not.toHaveBeenCalled();
  seen.mockReturnValue("visible");
  document.dispatchEvent(new Event("visibilitychange"));
  await vi.advanceTimersByTimeAsync(1000);
  document.dispatchEvent(new Event("visibilitychange"));
  await vi.advanceTimersByTimeAsync(1000);
  expect(fetched).toHaveBeenCalledTimes(1);
  unmount();
  vi.useRealTimers();
});

it("keeps room for the checkout after a very long look around", async () => {
  const { send, sendPage } = await open();
  for (let i = 0; i < 300; i++) sendPage();
  send("checkout started", { plan: "once" });
  expect(fetched).toHaveBeenCalledTimes(151);
  expect(bodies().at(-1).event).toBe("checkout started");
});
