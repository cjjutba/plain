import { act, renderHook } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { addItem, dropItems, patchItems, restoreItems, useSavedList } from "@/lib/use-saved-list";

type Item = { id: string; name: string; done?: boolean };
const LIST: Item[] = ["a", "b", "c"].map((id) => ({ id, name: id }));
const ids = (list: Item[]) => list.map((i) => i.id).join("");

/** A save you finish by hand. */
function hand<T = void>() {
  let yes!: (value: T) => void;
  let no!: (why: Error) => void;
  const promise = new Promise<T>((resolve, reject) => {
    yes = resolve;
    no = reject;
  });
  return { promise, yes, no };
}

test("a save that fails takes back that change and no other", async () => {
  const onChange = vi.fn();
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST, onChange }));
  const slow = hand();
  let failed: unknown;
  await act(async () => {
    result.current.change({ ids: ["a"], apply: patchItems<Item>(["a"], { done: true }), save: () => slow.promise }).then((f) => (failed = f));
    await result.current.change({ ids: ["b"], apply: patchItems<Item>(["b"], { name: "B" }), save: async () => {} });
  });
  expect(result.current.items).toMatchObject([{ done: true }, { name: "B" }, {}]);
  await act(async () => slow.no(new Error("500")));
  expect(failed).toEqual({ error: "Try again." });
  expect(result.current.items).toEqual([LIST[0], { id: "b", name: "B" }, LIST[2]]);
  expect(onChange).toHaveBeenCalledTimes(1);
});

test("saves of one item go out in order, and an older failure says it was replaced", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  const [first, second] = [hand(), hand()];
  const sent: string[] = [];
  const put = (name: string, save: Promise<void>) => result.current.change({ ids: ["a"], apply: patchItems<Item>(["a"], { name }), save: () => (sent.push(name), save) });
  let answer: unknown;
  await act(async () => {
    put("one", first.promise).then((f) => (answer = f));
    put("two", second.promise);
  });
  expect(sent).toEqual(["one"]);
  await act(async () => first.no(new Error("500")));
  expect(answer).toMatchObject({ replaced: true });
  expect(sent).toEqual(["one", "two"]);
  expect(result.current.items[0].name).toBe("two");
  await act(async () => second.yes());
  expect(result.current.items[0].name).toBe("two");
});

test("the server's id takes the place of the first one, also for a change made in between", async () => {
  const onChange = vi.fn();
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST, onChange }));
  const made = hand<{ id: string }>();
  const renamed = vi.fn();
  await act(async () => {
    result.current.change({ ids: ["tmp"], creates: true, apply: addItem<Item>({ id: "tmp", name: "new" }), save: () => made.promise });
    result.current.change({ ids: ["tmp"], apply: patchItems<Item>(["tmp"], { name: "newer" }), save: (now) => renamed(now("tmp")) });
  });
  expect(renamed).not.toHaveBeenCalled();
  await act(async () => made.yes({ id: "PLN-9" }));
  expect(renamed).toHaveBeenCalledWith("PLN-9");
  expect(result.current.items[0]).toEqual({ id: "PLN-9", name: "newer" });
  expect(result.current.idNow("tmp")).toBe("PLN-9");
  expect(result.current.keyOf("PLN-9")).toBe("tmp");
  expect(onChange).toHaveBeenLastCalledWith([{ id: "PLN-9", name: "newer" }, ...LIST]);
});

test("what was deleted comes back where it was", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  await act(async () => void (await result.current.change({ ids: ["b"], apply: dropItems<Item>(["b"]) })));
  expect(ids(result.current.items)).toBe("ac");
  await act(async () => void (await result.current.change({ ids: ["d"], apply: addItem<Item>({ id: "d", name: "d" }) })));
  await act(async () => void (await result.current.change({ ids: ["b"], apply: restoreItems(["b"], LIST) })));
  expect(ids(result.current.items)).toBe("dabc");
});

test("new data shows, with what is still being saved on top", async () => {
  const { result, rerender } = renderHook(({ items }) => useSavedList<Item>({ defaultItems: items }), { initialProps: { items: LIST } });
  const slow = hand();
  await act(async () => void result.current.change({ ids: ["a"], apply: patchItems<Item>(["a"], { done: true }), save: () => slow.promise }));
  rerender({ items: [...LIST, { id: "z", name: "z" }] });
  expect(ids(result.current.items)).toBe("abcz");
  expect(result.current.items[0].done).toBe(true);
  await act(async () => slow.yes());
  /* The same data again, made inline, does not wipe the change. */
  rerender({ items: [...LIST, { id: "z", name: "z" }] });
  expect(result.current.items[0].done).toBe(true);
});

test("a change made under the server's id waits for one made under the first id", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  const [made, first] = [hand<{ id: string }>(), hand()];
  const sent: string[] = [];
  const put = (id: string, name: string, save?: Promise<void>) =>
    result.current.change({ ids: [id], apply: patchItems<Item>([id], { name }), save: () => (sent.push(name), save) });
  await act(async () => {
    result.current.change({ ids: ["tmp"], apply: addItem<Item>({ id: "tmp", name: "new" }), save: () => made.promise, creates: true });
    put("tmp", "older", first.promise);
  });
  await act(async () => made.yes({ id: "PLN-9" }));
  await act(async () => void put("PLN-9", "newer"));
  expect(sent).toEqual(["older"]);
  await act(async () => first.yes());
  expect(sent).toEqual(["older", "newer"]);
  expect(result.current.items[0]).toEqual({ id: "PLN-9", name: "newer" });
});
