import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { NotificationPanel, type Notice } from "@/components/blocks/notification-panel";

const items: Notice[] = [
  { id: "1", who: "Ana Cruz", did: "mentioned you in", what: "Launch", time: "2h", href: "/issues/1" },
  { id: "2", who: "Ben Ito", did: "assigned you", what: "Export", time: "3h", href: "/issues/2" },
];

test("with no items the bell has no dot and the list says so", () => {
  const { unmount } = render(<NotificationPanel items={items} />);
  expect(screen.getByRole("button").getAttribute("aria-label")).toBe("Notifications, 2 unread");
  expect(screen.getByRole("button").querySelector("span")).toBeTruthy();
  unmount();
  render(<NotificationPanel defaultOpen onRead={() => {}} />);
  const bell = screen.getByRole("button", { name: "Notifications", hidden: true });
  expect(bell.querySelector("span")).toBeNull();
  expect(screen.getByText(/^Nothing yet/)).toBeTruthy();
  expect(screen.queryByRole("link")).toBeNull();
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Mark all read" }).disabled).toBe(true);
});

test("a failed save turns them unread again", async () => {
  const user = userEvent.setup();
  let fail: (error: Error) => void = () => {};
  render(<NotificationPanel defaultOpen items={items} onRead={() => new Promise<void>((_, reject) => (fail = reject))} />);
  await user.click(screen.getByRole("button", { name: "Mark all read" }));
  expect(screen.queryByText("Unread", { selector: ".sr-only" })).toBeNull();
  await act(async () => fail(new Error("500")));
  expect(screen.getAllByText("Unread", { selector: ".sr-only" })).toHaveLength(2);
  expect(screen.getByRole("alert").textContent).toBe("It was not saved. Try again.");
});

test("the settings button closes the list", async () => {
  const user = userEvent.setup();
  const onSettings = vi.fn();
  render(<NotificationPanel defaultOpen items={items} onSettings={onSettings} />);
  await user.click(screen.getByRole("button", { name: "Notification settings" }));
  expect(onSettings).toHaveBeenCalledOnce();
  expect(screen.queryByRole("heading", { name: "Notifications" })).toBeNull();
});
