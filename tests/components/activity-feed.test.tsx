import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { ActivityFeed, type Activity } from "@/components/blocks/activity-feed";

const item = (values: Partial<Activity>): Activity => ({ id: "1", kind: "comment", who: "Ana Cruz", did: "commented on", what: "Launch", at: "2026-12-21T15:42:00Z", ...values });

test("with no items it says nothing has happened", () => {
  render(<ActivityFeed />);
  expect(screen.getByText("Nothing has happened yet.")).toBeTruthy();
  expect(screen.queryByRole("listitem")).toBeNull();
});

test("a kind it does not know and a date it cannot read still show", () => {
  render(<ActivityFeed items={[item({ kind: "deploy", did: "deployed" }), item({ id: "2", kind: "toString", at: "soon" })]} />);
  expect(screen.getByText(/deployed/)).toBeTruthy();
  expect(screen.getByRole("heading", { name: "No date" })).toBeTruthy();
});

test("a failed load says so, and trying again clears it", async () => {
  const user = userEvent.setup();
  const onLoadMore = vi.fn().mockRejectedValueOnce(new Error("ECONNRESET")).mockResolvedValueOnce({ error: "You are offline." }).mockResolvedValueOnce(undefined);
  render(<ActivityFeed items={[item({})]} onLoadMore={onLoadMore} />);
  const button = screen.getByRole("button", { name: "Show older" });
  await user.click(button);
  expect((await screen.findByRole("alert")).textContent).toBe("The older activity did not load. Try again.");
  expect(document.activeElement).toBe(button);
  await user.click(button);
  expect(screen.getByRole("alert").textContent).toBe("You are offline.");
  await user.click(button);
  expect(screen.queryByText("You are offline.")).toBeNull();
});

test("an empty kind does not claim there is nothing further back", async () => {
  const user = userEvent.setup();
  render(<ActivityFeed items={[item({})]} onLoadMore={async () => {}} />);
  await user.click(screen.getByRole("radio", { name: "Files" }));
  expect(screen.getByText(/may be some further back/)).toBeTruthy();
});

test("the time reads the way it does in the calendar", () => {
  render(<ActivityFeed items={[item({})]} />);
  expect(screen.getByText(/^3:42\sPM$/)).toBeTruthy();
});
