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
