import { act, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { toast, Toaster } from "@/components/ui/toast";

afterEach(() => document.documentElement.classList.remove("dark"));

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
