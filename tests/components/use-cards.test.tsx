import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { useCards } from "@/lib/use-cards";

const card = (n: number) => ({ kind: "screen", title: `Screen ${n}`, href: `/screens/${n}`, pro: false });
const cards = (from: number, to: number) => Array.from({ length: to - from }, (_, n) => card(from + n));
const answer = (json: unknown, status = 200) => Promise.resolve(Response.json(json, { status }));

afterEach(() => vi.unstubAllGlobals());

/* What came is kept outside the page, so every test has a list of its own. */

test("asking twice brings a file once, and a card that comes again is left out", async () => {
  const get = vi.fn().mockReturnValueOnce(answer({ total: 5, cards: cards(0, 3) })).mockReturnValueOnce(answer({ total: 5, cards: cards(2, 5) }));
  vi.stubGlobal("fetch", get);
  const { result } = renderHook(() => useCards("twice"));
  act(() => {
    result.current.want();
    result.current.want();
  });
  await waitFor(() => expect(result.current.cards).toHaveLength(3));
  expect(get).toHaveBeenCalledTimes(1);
  act(() => result.current.want());
  await waitFor(() => expect(result.current.cards.map(({ href }) => href)).toEqual(cards(0, 5).map(({ href }) => href)));
  act(() => result.current.want());
  expect(get).toHaveBeenCalledTimes(2);
});

test("a list that got shorter ends where it is, also after a failure", async () => {
  vi.stubGlobal("fetch", vi.fn().mockReturnValueOnce(answer({ total: 9, cards: cards(0, 3) })).mockRejectedValueOnce(new TypeError("lost")).mockReturnValueOnce(answer({}, 404)));
  const { result } = renderHook(() => useCards("shorter"));
  act(() => result.current.want());
  await waitFor(() => expect(result.current.total).toBe(9));
  act(() => result.current.want());
  await waitFor(() => expect(result.current.failed).toBe(true));
  expect(result.current.cards).toHaveLength(3);
  /* The connection is back. */
  act(() => void window.dispatchEvent(new Event("online")));
  await waitFor(() => expect(result.current.total).toBe(3));
  expect(result.current.failed).toBe(false);
});

test("a late answer stays with its own list, and a list that failed is asked for again on the way back", async () => {
  let send = (_: Response) => {};
  const slow = new Promise<Response>((resolve) => (send = resolve));
  vi.stubGlobal("fetch", vi.fn((url: string) => (url.includes("slow") ? slow : Promise.reject(new TypeError("lost")))));
  const { result, rerender } = renderHook(({ list }) => useCards(list), { initialProps: { list: "slow" } });
  act(() => result.current.want());
  rerender({ list: "other" });
  act(() => result.current.want());
  await waitFor(() => expect(result.current.failed).toBe(true));
  await act(async () => send(Response.json({ total: 2, cards: cards(0, 2) })));
  expect(result.current.cards).toHaveLength(0);
  rerender({ list: "slow" });
  expect(result.current.cards).toHaveLength(2);
  vi.stubGlobal("fetch", vi.fn(() => answer({ total: 1, cards: cards(0, 1) })));
  rerender({ list: "other" });
  await waitFor(() => expect(result.current.cards).toHaveLength(1));
});
