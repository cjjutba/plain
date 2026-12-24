import { useEffect, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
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

test("restored items keep their own values and ids when they come back in another order", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  await act(async () => void (await result.current.change({ ids: ["a", "b", "c"], apply: dropItems<Item>(["a", "b", "c"]) })));
  const saved = [LIST[2], { id: "a2", name: "a" }, LIST[1]];
  await act(async () => void (await result.current.change({ ids: ["a", "b", "c"], creates: true, apply: restoreItems(["a", "b", "c"], LIST), save: async () => saved })));
  expect(result.current.items).toEqual([{ id: "a2", name: "a" }, LIST[1], LIST[2]]);
  expect(["a", "b", "c"].map(result.current.idNow)).toEqual(["a2", "b", "c"]);
});

test("an id is followed through every new one, and back to one it had before", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  const again = async (id: string, next: string) => {
    const before = result.current.items;
    await act(async () => void (await result.current.change({ ids: [id], apply: dropItems<Item>([id]) })));
    await act(async () => void (await result.current.change({ ids: [id], creates: true, apply: restoreItems([id], before), save: async () => [{ id: next }] })));
  };
  await again("a", "a2");
  await again("a2", "a3");
  expect(result.current.idNow("a")).toBe("a3");
  expect(result.current.currentId("a")).toBe("a3");
  expect(ids(result.current.items)).toBe("a3bc");
  await again("a3", "a");
  expect(ids(result.current.items)).toBe("abc");
  expect(["a", "a2", "a3"].map(result.current.idNow)).toEqual(["a", "a", "a"]);
});

test("an item that comes back with a new id shows once while an older save still waits", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  const slow = hand();
  await act(async () => void result.current.change({ ids: ["c"], apply: patchItems<Item>(["c"], { done: true }), save: () => slow.promise }));
  await act(async () => void (await result.current.change({ ids: ["a"], apply: dropItems<Item>(["a"]) })));
  await act(async () => void (await result.current.change({ ids: ["a"], creates: true, apply: restoreItems(["a"], LIST), save: async () => [{ id: "z" }] })));
  expect(ids(result.current.items)).toBe("zbc");
  await act(async () => slow.yes());
  expect(ids(result.current.items)).toBe("zbc");
});

test("an item that could not be brought back can change again once new data has it", async () => {
  const { result, rerender } = renderHook(({ items }) => useSavedList<Item>({ defaultItems: items }), { initialProps: { items: LIST } });
  await act(async () => void (await result.current.change({ ids: ["a"], apply: dropItems<Item>(["a"]) })));
  const fail = async () => {
    throw new Error("timeout");
  };
  await act(async () => void (await result.current.change({ ids: ["a"], creates: true, apply: restoreItems(["a"], LIST), save: fail })));
  expect(ids(result.current.items)).toBe("bc");
  rerender({ items: LIST.map((item) => ({ ...item, name: item.name + "!" })) });
  const save = vi.fn(async () => {});
  await act(async () => void (await result.current.change({ ids: ["a"], apply: patchItems<Item>(["a"], { done: true }), save })));
  expect(save).toHaveBeenCalledOnce();
  expect(result.current.items[0].done).toBe(true);
});

/*
 * React runs a passive effect some time after it has drawn. An answer that
 * comes in between is newer than what that effect knows. This runs without
 * act, because act leaves no time in between.
 */
test("answers that come in while React is still drawing an older one are all kept", async () => {
  const flags = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
  const before = flags.IS_REACT_ACT_ENVIRONMENT;
  flags.IS_REACT_ACT_ENVIRONMENT = false;
  const saves = LIST.map(() => hand());
  const onChange = vi.fn();
  let list!: ReturnType<typeof useSavedList<Item>>;
  let armed = false;
  function App() {
    list = useSavedList<Item>({ defaultItems: LIST, onChange });
    /* The second answer comes before the effects of this drawing, the third with them. */
    useLayoutEffect(() => {
      if (armed) saves[1].yes();
    });
    useEffect(() => {
      if (armed) saves[2].yes();
    });
    return null;
  }
  const root = createRoot(document.createElement("div"));
  try {
    root.render(<App />);
    await vi.waitFor(() => expect(list).toBeTruthy());
    const all = LIST.map((item, n) => list.change({ ids: [item.id], apply: patchItems<Item>([item.id], { done: true }), save: () => saves[n].promise }));
    await new Promise((done) => setTimeout(done, 20));
    armed = true;
    saves[0].yes();
    await Promise.all(all);
    expect(onChange.mock.lastCall![0].map((item: Item) => !!item.done)).toEqual([true, true, true]);
  } finally {
    root.unmount();
    flags.IS_REACT_ACT_ENVIRONMENT = before;
  }
});

test("a delete is sent for an item that new data brought back after a failed undo", async () => {
  const { result, rerender } = renderHook(({ items }) => useSavedList<Item>({ defaultItems: items }), { initialProps: { items: LIST } });
  await act(async () => void (await result.current.change({ ids: ["a"], apply: dropItems<Item>(["a"]) })));
  const fail = async () => {
    throw new Error("timeout");
  };
  await act(async () => void (await result.current.change({ ids: ["a"], creates: true, apply: restoreItems(["a"], LIST), save: fail })));
  rerender({ items: LIST.map((item) => ({ ...item, name: item.name + "!" })) });
  expect(ids(result.current.items)).toBe("abc");
  const save = vi.fn(async () => {});
  await act(async () => void (await result.current.change({ ids: ["a"], apply: dropItems<Item>(["a"]), save })));
  expect(save).toHaveBeenCalledOnce();
  expect(ids(result.current.items)).toBe("bc");
});

test("an undo that failed can be tried again", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  await act(async () => void (await result.current.change({ ids: ["a"], apply: dropItems<Item>(["a"]), save: async () => {} })));
  const save = vi.fn<() => Promise<Item[]>>().mockRejectedValueOnce(new Error("timeout")).mockResolvedValue([LIST[0]]);
  const undo = () => act(async () => void (await result.current.change({ ids: ["a"], creates: true, apply: restoreItems(["a"], LIST), save })));
  await undo();
  expect(ids(result.current.items)).toBe("bc");
  await undo();
  expect(save).toHaveBeenCalledTimes(2);
  expect(ids(result.current.items)).toBe("abc");
});

test("an item that comes back twice, with a new id each time, shows once while an older save waits", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  const [first, second, slow] = [hand<Item[]>(), hand<Item[]>(), hand()];
  const drop = () => result.current.change({ ids: ["a"], apply: dropItems<Item>(["a"]), save: async () => {} });
  const undo = (save: Promise<Item[]>) => result.current.change({ ids: ["a"], creates: true, apply: restoreItems(["a"], LIST), save: () => save });
  await act(async () => {
    drop();
    undo(first.promise);
    result.current.change({ ids: ["c"], apply: patchItems<Item>(["c"], { done: true }), save: () => slow.promise });
    drop();
    undo(second.promise);
  });
  await act(async () => first.yes([{ id: "x", name: "a" }]));
  await act(async () => second.yes([{ id: "y", name: "a" }]));
  expect(ids(result.current.items)).toBe("ybc");
  await act(async () => slow.yes());
  expect(ids(result.current.items)).toBe("ybc");
});

test("a list written inline next to the hook shows, and keeps a saved change", async () => {
  const { result, rerender } = renderHook(({ last }) => useSavedList<Item>({ defaultItems: [{ id: "a", name: "a" }, { id: "b", name: last }] }), { initialProps: { last: "b" } });
  expect(ids(result.current.items)).toBe("ab");
  await act(async () => void (await result.current.change({ ids: ["a"], apply: patchItems<Item>(["a"], { done: true }), save: async () => {} })));
  rerender({ last: "b" });
  expect(result.current.items[0].done).toBe(true);
  rerender({ last: "new" });
  expect(result.current.items).toEqual([{ id: "a", name: "a" }, { id: "b", name: "new" }]);
  /* The first content again is new data too, so the change that was dropped stays dropped. */
  rerender({ last: "b" });
  expect(result.current.items).toEqual([{ id: "a", name: "a" }, { id: "b", name: "b" }]);
});

test("a list the app keeps can be written inline, and always wins", async () => {
  const { result, rerender } = renderHook(({ list }) => useSavedList<Item>({ items: list.map((item) => ({ ...item })) }), { initialProps: { list: LIST } });
  const slow = hand();
  await act(async () => void result.current.change({ ids: ["a"], apply: patchItems<Item>(["a"], { done: true }), save: () => slow.promise }));
  rerender({ list: LIST });
  expect(result.current.items[0].done).toBe(true);
  await act(async () => slow.yes());
  rerender({ list: LIST });
  expect(result.current.items).toEqual(LIST);
});

test("an app that goes back to an older list gets that list, without the change saved on it", async () => {
  const { result, rerender } = renderHook(({ list }) => useSavedList<Item>({ items: list }), { initialProps: { list: LIST } });
  await act(async () => void (await result.current.change({ ids: ["a"], apply: patchItems<Item>(["a"], { done: true }), save: async () => {} })));
  expect(result.current.items[0].done).toBe(true);
  rerender({ list: [{ ...LIST[0], done: true }, LIST[1], LIST[2]] });
  rerender({ list: LIST });
  expect(result.current.items).toEqual(LIST);
});

test.each(["items", "defaultItems"])("the list the hook gave back can be passed in as %s, and an older one still replaces it", async (prop) => {
  const { result, rerender } = renderHook(({ list }) => useSavedList<Item>({ [prop]: list }), { initialProps: { list: LIST } });
  await act(async () => void (await result.current.change({ ids: ["a"], apply: patchItems<Item>(["a"], { done: true }), save: async () => {} })));
  rerender({ list: result.current.items });
  expect(result.current.items[0].done).toBe(true);
  rerender({ list: LIST });
  expect(result.current.items).toEqual(LIST);
  expect(result.current.current()).toEqual(LIST);
});

test("items stay in the order they were added when the later one is saved first", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  const [x, y] = [hand(), hand()];
  const add = (id: string, save: Promise<void>) => result.current.change({ ids: [id], creates: true, apply: addItem<Item>({ id, name: id }), save: () => save });
  await act(async () => {
    add("x", x.promise);
    add("y", y.promise);
  });
  expect(ids(result.current.items)).toBe("yxabc");
  await act(async () => y.yes());
  expect(ids(result.current.items)).toBe("yxabc");
  await act(async () => x.yes());
  expect(ids(result.current.items)).toBe("yxabc");
});

test("a change to an item that could not be made is not sent, and says nothing", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  const made = hand();
  const save = vi.fn();
  let answer: unknown = "waiting";
  await act(async () => {
    result.current.change({ ids: ["tmp"], creates: true, apply: addItem<Item>({ id: "tmp", name: "new" }), save: () => made.promise });
    result.current.change({ ids: ["tmp"], apply: patchItems<Item>(["tmp"], { name: "newer" }), save }).then((f) => (answer = f));
  });
  await act(async () => made.no(new Error("500")));
  expect(save).not.toHaveBeenCalled();
  expect(answer).toBeUndefined();
  expect(result.current.items).toEqual(LIST);
});

test("an item brought back on the second try saves its changes, also when new data does not have it yet", async () => {
  const { result, rerender } = renderHook(({ items }) => useSavedList<Item>({ defaultItems: items }), { initialProps: { items: LIST } });
  await act(async () => void (await result.current.change({ ids: ["a"], apply: dropItems<Item>(["a"]), save: async () => {} })));
  const restore = vi.fn<() => Promise<void>>().mockRejectedValueOnce(new Error("timeout")).mockResolvedValue();
  const undo = () => act(async () => void (await result.current.change({ ids: ["a"], creates: true, apply: restoreItems(["a"], LIST), save: restore })));
  await undo();
  await undo();
  expect(ids(result.current.items)).toBe("abc");
  rerender({ items: LIST.slice(1) });
  const save = vi.fn(async () => {});
  await act(async () => void (await result.current.change({ ids: ["a"], apply: patchItems<Item>(["a"], { done: true }), save })));
  expect(save).toHaveBeenCalledOnce();
});

test("what the server adds to a new item shows", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  await act(async () => void (await result.current.change({ ids: ["tmp"], creates: true, apply: addItem<Item>({ id: "tmp", name: "new " }), save: async () => ({ id: "d", name: "new", done: false }) })));
  expect(result.current.items).toEqual([{ id: "d", name: "new", done: false }, ...LIST]);
});

test("an answer with too few new ids is not guessed onto the wrong item", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  await act(async () => void (await result.current.change({ ids: ["a", "b"], apply: dropItems<Item>(["a", "b"]) })));
  await act(async () => void (await result.current.change({ ids: ["a", "b"], creates: true, apply: restoreItems(["a", "b"], LIST), save: async () => [{ id: "b2", name: "b" }] })));
  expect(result.current.items).toEqual(LIST);
});

test("an old id that the server gives to a new item means the new one", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  await act(async () => void (await result.current.change({ ids: ["a"], apply: dropItems<Item>(["a"]) })));
  await act(async () => void (await result.current.change({ ids: ["a"], creates: true, apply: restoreItems(["a"], LIST), save: async () => [{ id: "a2" } as Item] })));
  await act(async () => void (await result.current.change({ ids: ["tmp"], creates: true, apply: addItem<Item>({ id: "tmp", name: "new" }), save: async () => ({ id: "a" }) })));
  const sent = vi.fn();
  await act(async () => void (await result.current.change({ ids: ["a"], apply: patchItems<Item>(["a"], { done: true }), save: (now) => sent(now("a")) })));
  expect(sent).toHaveBeenCalledWith("a");
  expect(result.current.items).toEqual([{ id: "a", name: "new", done: true }, { id: "a2", name: "a" }, LIST[1], LIST[2]]);
});

test("the key of an item stays the same through every id it gets", async () => {
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST }));
  const again = async (id: string, next: string) => {
    const before = result.current.items;
    const key = result.current.keyOf(id);
    await act(async () => void (await result.current.change({ ids: [id], apply: dropItems<Item>([id]) })));
    await act(async () => void (await result.current.change({ ids: [id], creates: true, apply: restoreItems([id], before), save: async () => [{ id: next }] })));
    expect(result.current.keyOf(next)).toBe(key);
  };
  await again("a", "a2");
  await again("a2", "a");
  /* Ids that look like numbers too: an object lists those first, whatever came first. */
  await again("b", "12");
  await again("12", "5");
});

test("changes in one queue are saved in order, also after an onChange that throws", async () => {
  const onChange = vi.fn().mockImplementationOnce(() => {
    throw new Error("no room");
  });
  const { result } = renderHook(() => useSavedList<Item>({ defaultItems: LIST, onChange }));
  const first = hand();
  const sent: string[] = [];
  const put = (id: string, save: Promise<void>) =>
    result.current.change({ ids: [id], queues: ["q"], apply: patchItems<Item>([id], { done: true }), save: () => (sent.push(id), save) }).catch((why: Error) => why.message);
  let answer: unknown;
  await act(async () => {
    put("a", first.promise).then((said) => (answer = said));
    put("b", Promise.resolve());
  });
  expect(sent).toEqual(["a"]);
  await act(async () => first.yes());
  expect(answer).toBe("no room");
  expect(sent).toEqual(["a", "b"]);
  await act(async () => void (await put("c", Promise.resolve())));
  expect(sent).toEqual(["a", "b", "c"]);
  expect(result.current.items.every((item) => item.done)).toBe(true);
});
