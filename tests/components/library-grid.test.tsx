import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { LibraryGrid } from "@/components/site/library-grid";
import type { LibraryCard } from "@/lib/latest";

const cards = (from: number, to: number): LibraryCard[] => Array.from({ length: to - from }, (_, n) => ({ kind: "screen", title: `Screen ${from + n}`, href: `/screens/${from + n}`, pro: false }));
const shown = () => screen.getAllByRole("link").length;

/* The end of the list is always near. A link has an observer of its own, which sees nothing. */
beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      over = false;
      constructor(private tell: (entries: { isIntersecting: boolean }[]) => void) {}
      observe(target: Element) {
        if (!target.matches("a")) queueMicrotask(() => act(() => void (!this.over && this.tell([{ isIntersecting: true }]))));
      }
      unobserve() {}
      disconnect() {
        this.over = true;
      }
    },
  );
});
afterEach(() => vi.unstubAllGlobals());

test("the next file is asked for before the cards run out, and one that is lost only matters at the end", async () => {
  let down = true;
  const get = vi.fn(async (address: string) => {
    const file = Number(address.split("-").at(-1));
    if (file > 0 && down) return new Response(null, { status: 503 });
    return Response.json({ total: 96, cards: cards(file * 48, (file + 1) * 48) });
  });
  vi.stubGlobal("fetch", get);
  render(<LibraryGrid first={cards(0, 12)} total={96} />);
  await waitFor(() => expect(get).toHaveBeenCalledTimes(1));
  expect(shown()).toBe(12);

  fireEvent.scroll(window);
  /* All that came is shown, though the next file is lost. */
  await waitFor(() => expect(shown()).toBe(48));
  expect(get.mock.calls.map(([address]) => address)).toContain("/api/cards/latest-all-1");
  expect(await screen.findByText("The next ones did not load.")).toBeTruthy();

  down = false;
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));
  await waitFor(() => expect(shown()).toBe(96));
  expect(screen.getByText("That is all 96.")).toBeTruthy();
});
