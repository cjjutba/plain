import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { toast, Toaster } from "@/components/ui/toast";

/* The clock runs by itself, and gone() moves it on without waiting. */
beforeEach(() => void vi.useFakeTimers({ shouldAdvanceTime: true }));
afterEach(() => {
  act(() => void toast.dismiss());
  act(() => void vi.runOnlyPendingTimers());
  vi.useRealTimers();
  document.documentElement.classList.remove("dark");
});

const theme = () => document.querySelector("[data-sonner-toaster]")?.getAttribute("data-sonner-theme");

it("follows the mode of the page, unless it is given one", async () => {
  const { rerender } = render(<Toaster />);
  act(() => void toast("Saved"));
  await screen.findByText("Saved");
  expect(theme()).toBe("light");
  await act(async () => document.documentElement.classList.add("dark"));
  expect(theme()).toBe("dark");
  rerender(<Toaster theme="light" />);
  expect(theme()).toBe("light");
});

it("adds a class name to a part and keeps its own", async () => {
  render(<Toaster toastOptions={{ classNames: { description: "mine" } }} />);
  act(() => void toast("Sent", { description: "To everyone" }));
  const line = (await screen.findByText("To everyone")).closest("[data-description]");
  expect(line?.classList.contains("mine")).toBe(true);
  expect(line?.classList.contains("text-ink-2!")).toBe(true);
});

it("marks the focus on the toast and each of its buttons", async () => {
  render(<Toaster closeButton />);
  act(() => void toast("Moved", { action: { label: "Undo", onClick: () => {} }, cancel: { label: "Not now", onClick: () => {} } }));
  const card = (await screen.findByText("Moved")).closest("[data-sonner-toast]")!;
  for (const part of [card, ...card.querySelectorAll("button")]) expect(part.classList.contains("focus-ring!")).toBe(true);
  expect(card.querySelectorAll("button")).toHaveLength(3);
});

/* Long enough for a toast that is closing to be off the page. In small steps, since nothing renders until an act ends. */
async function gone() {
  for (let step = 0; step < 25; step++) await act(() => vi.advanceTimersByTimeAsync(20));
}

it.each([
  ["Undo", { action: { label: "Undo", onClick: () => {} } }],
  ["Not now", { cancel: { label: "Not now", onClick: () => {} } }],
  ["Close toast", {}],
])("keeps a new toast that is sent right after %s closed the last one with its id", async (name, data) => {
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  render(<Toaster closeButton />);
  act(() => void toast("First", { id: `after-${name}`, ...data }));
  await user.click(await screen.findByRole("button", { name }));
  act(() => void toast.success("Second", { id: `after-${name}`, action: { label: "Again", onClick: () => {} } }));
  await gone();
  expect(screen.queryByText("First")).toBeNull();
  expect(screen.queryByText("Second")).not.toBeNull();
  expect(screen.queryByRole("button", { name: "Again" })).not.toBeNull();
});

it("keeps a toast that the button itself sends with the same id", async () => {
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  render(<Toaster />);
  act(() => void toast("Deleted", { id: "self", action: { label: "Undo", onClick: () => void toast("It is back", { id: "self" }) } }));
  await user.click(await screen.findByRole("button", { name: "Undo" }));
  await gone();
  expect(screen.queryByText("It is back")).not.toBeNull();
  expect(screen.queryByRole("button", { name: "Undo" })).toBeNull();
});

it("keeps a new toast on a screen that draws slowly", async () => {
  const frames = vi.spyOn(window, "requestAnimationFrame").mockImplementation((run) => Number(setTimeout(() => run(performance.now()), 35)));
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) => clearTimeout(id));
  try {
    render(<Toaster />);
    act(() => void toast("First", { id: "slow", action: { label: "Undo", onClick: () => {} } }));
    fireEvent.click(await screen.findByRole("button", { name: "Undo" }));
    act(() => void toast("Second", { id: "slow" }));
    await gone();
    await gone();
    expect(frames).toHaveBeenCalled();
    expect(screen.queryByText("First")).toBeNull();
    expect(screen.queryByText("Second")).not.toBeNull();
  } finally {
    vi.restoreAllMocks();
  }
});

it("keeps a new toast when the time of the last one ran out", async () => {
  render(<Toaster />);
  const closed = vi.fn(() => void toast("Second", { id: "time" }));
  act(() => void toast("First", { id: "time", duration: 50, onAutoClose: closed }));
  await vi.waitFor(() => expect(closed).toHaveBeenCalledOnce());
  await gone();
  expect(screen.queryByText("Second")).not.toBeNull();
});

it("updates a toast that stays, and keeps what the update does not name", async () => {
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  const dismissed = vi.fn();
  render(<Toaster closeButton />);
  act(() => void toast("Saving", { id: "stays", onDismiss: dismissed, action: { label: "Wait", onClick: (event) => event.preventDefault() } }));
  await user.click(await screen.findByRole("button", { name: "Wait" }));
  act(() => void toast("Saved", { id: "stays" }));
  await screen.findByText("Saved");
  expect(screen.queryByText("Saving")).toBeNull();
  await user.click(screen.getAllByRole("button", { name: "Close toast" }).at(-1)!);
  expect(dismissed).toHaveBeenCalledOnce();
});

it("does not show a toast that was dismissed while it waited", async () => {
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  render(<Toaster />);
  act(() => void toast("First", { id: "taken-back", action: { label: "Undo", onClick: () => {} } }));
  await user.click(await screen.findByRole("button", { name: "Undo" }));
  act(() => {
    toast("Second", { id: "taken-back" });
    toast.dismiss("taken-back");
  });
  await gone();
  expect(screen.queryByText("Second")).toBeNull();
});

/* What is on the page, the newest first. */
const shown = () => [...document.querySelectorAll("[data-sonner-toast]:not([data-removed=true]) [data-title]")].map((one) => one.textContent);
const many = (count: number, name = "Saved") => Array.from({ length: count }, (_, at) => `${name} ${at + 1}`);

it("draws only the newest of a hundred toasts that come at once, in order", async () => {
  render(<Toaster />);
  let most = 0;
  const watch = new MutationObserver(() => (most = Math.max(most, document.querySelectorAll("[data-sonner-toast]").length)));
  watch.observe(document.body, { childList: true, subtree: true });
  act(() => many(100).forEach((name) => toast(name)));
  await gone();
  watch.disconnect();
  expect(shown()).toEqual(many(100).slice(-12).reverse());
  expect(most).toBeLessThanOrEqual(15);
});

it("closes toasts far under the pile when more keep coming", async () => {
  render(<Toaster />);
  for (const name of many(30)) await act(async () => { toast(name); await new Promise((done) => setTimeout(done, 20)); });
  await gone();
  expect(shown()).toEqual(many(30).slice(-12).reverse());
});

it.each<[string, () => unknown]>([
  ["an id", () => toast("Kept", { id: "kept" })],
  ["an action", () => toast("Kept", { action: { label: "Undo", onClick: () => {} } })],
  ["a cancel button", () => toast("Kept", { cancel: { label: "No", onClick: () => {} } })],
  ["onDismiss", () => toast("Kept", { onDismiss: () => {} })],
  ["onAutoClose", () => toast("Kept", { onAutoClose: () => {} })],
  ["no end", () => toast("Kept", { duration: Infinity })],
  ["a longer time than the rest", () => toast("Kept", { duration: 60_000 })],
  ["an element in it", () => toast(<b>Kept</b>)],
  ["a loading state", () => toast.loading("Kept")],
  ["a promise", () => toast.promise(new Promise(() => {}), { loading: "Kept" })],
  ["its own drawing", () => toast.custom(() => <b>Kept</b>)],
])("never leaves out a toast with %s, and keeps its place", async (_, send) => {
  render(<Toaster />);
  act(() => {
    many(20, "Before").forEach((name) => toast(name));
    send();
    many(20, "After").forEach((name) => toast(name));
  });
  await gone();
  const names = shown();
  expect(names.filter((name) => name === "Kept")).toHaveLength(1);
  expect(names.slice(0, 12)).toEqual(many(20, "After").slice(-12).reverse());
  expect(names.slice(names.indexOf("Kept")).some((name) => name?.startsWith("After"))).toBe(false);
  expect(names.slice(0, names.indexOf("Kept")).some((name) => name?.startsWith("Before"))).toBe(false);
});

it("never loses an error under toasts that say it went well", async () => {
  render(<Toaster />);
  act(() => {
    many(5, "Before").forEach((name) => toast.success(name));
    toast.error("Not sent");
    many(40).forEach((name) => toast.success(name));
  });
  await gone();
  expect(shown()).toEqual([...many(40).slice(-12).reverse(), "Not sent"]);
});

it("leaves out nothing that the Toaster shows", async () => {
  const { unmount } = render(<Toaster visibleToasts={30} />);
  act(() => many(35).forEach((name) => toast(name)));
  await gone();
  expect(shown()).toHaveLength(35);
  act(() => void toast.dismiss());
  await gone();
  unmount();
  render(<Toaster duration={Infinity} />);
  act(() => many(20).forEach((name) => toast(name)));
  await gone();
  expect(shown()).toHaveLength(20);
});

it("counts the toasts of each corner on their own", async () => {
  render(<Toaster />);
  act(() => {
    toast("Alone", { position: "top-left" });
    many(20).forEach((name) => toast(name));
  });
  await gone();
  expect(shown()).toContain("Alone");
});

it("closes and updates a toast by its id before it is on the page", async () => {
  render(<Toaster />);
  act(() => {
    const ids = many(6).map((name) => toast(name));
    expect(new Set(ids).size).toBe(6);
    toast.dismiss(ids[4]);
    toast.success("Done", { id: ids[5] });
    expect(toast.getToasts()).toHaveLength(5);
  });
  await gone();
  expect(shown()).toEqual(["Done", "Saved 4", "Saved 3", "Saved 2", "Saved 1"]);
});

it("shows none of the toasts that wait after all are closed", async () => {
  render(<Toaster />);
  act(() => {
    many(20).forEach((name) => toast(name));
    toast.dismiss();
  });
  await gone();
  expect(shown()).toEqual([]);
});

/* A browser may draw a frame before the timer that Sonner draws a new toast from. */
it.each([
  ["by its id", (id: string | number) => toast.dismiss(id)],
  ["with all others", () => toast.dismiss()],
])("closes a toast %s in the same moment, also when the next frames come first", async (_, close) => {
  let soon = true;
  const frame = window.requestAnimationFrame;
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((run) => (soon ? (run(0), 0) : frame(run)));
  render(<Toaster />);
  act(() => {
    close(toast.loading("Saving"));
    soon = false;
  });
  await gone();
  expect(shown()).toEqual([]);
  vi.restoreAllMocks();
});

it("keeps a toast that is sent again right after it was closed", async () => {
  render(<Toaster />);
  act(() => {
    toast.loading("Saving", { id: "again" });
    toast.dismiss("again");
    toast.loading("Still saving", { id: "again" });
  });
  await gone();
  expect(shown()).toEqual(["Still saving"]);
});

it("gives every toast a number of its own, and remembers the ones it left out", async () => {
  render(<Toaster />);
  let ids: (string | number)[] = [];
  act(() => void (ids = many(40).map((name, at) => (at % 2 ? toast.error(name, { description: "Why" }) : toast(name)))));
  expect(ids.every((id) => Number.isSafeInteger(id))).toBe(true);
  expect(new Set(ids).size).toBe(40);
  await gone();
  expect(shown().length).toBeLessThan(40);
  const kept = toast.getHistory().filter((one) => ids.includes(one.id));
  expect(kept.map((one) => one.id)).toEqual(ids);
  expect(kept.map((one) => "title" in one && one.title)).toEqual(many(40));
  expect(kept[5]).toMatchObject({ type: "error", description: "Why" });
});

it("shows the newest of the toasts that came while the tab was hidden", async () => {
  /* A hidden tab draws no frames. */
  const waiting: FrameRequestCallback[] = [];
  const frames = vi.spyOn(window, "requestAnimationFrame").mockImplementation((run) => waiting.push(run));
  render(<Toaster />);
  act(() => many(50).forEach((name) => toast(name)));
  await gone();
  expect(shown()).toHaveLength(3);
  frames.mockRestore();
  act(() => waiting.splice(0).forEach((run) => run(0)));
  await gone();
  expect(shown()).toEqual(many(50).slice(-12).reverse());
});

it("keeps a plain toast that got an Undo later", async () => {
  render(<Toaster />);
  let id: string | number = "";
  act(() => void (id = toast("Moving")));
  await screen.findByText("Moving");
  act(() => void toast("Moved", { id, action: { label: "Undo", onClick: () => {} } }));
  act(() => many(30).forEach((name) => toast(name)));
  await gone();
  expect(screen.queryByRole("button", { name: "Undo" })).not.toBeNull();
});
