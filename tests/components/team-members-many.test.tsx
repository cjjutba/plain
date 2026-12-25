import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

/* Each row asks for the initials once each time it is drawn, so this counts the rows React draws. */
const drawn = vi.hoisted(() => ({ rows: 0 }));
vi.mock("@/lib/block-utils", async (original) => {
  const real = await original<typeof import("@/lib/block-utils")>();
  return { ...real, initials: (name: string) => ((drawn.rows += 1), real.initials(name)) };
});

import { type Member, TeamMembers } from "@/components/blocks/team-members";

const people = (count: number): Member[] =>
  Array.from({ length: count }, (_, n) => ({ id: `p${n + 1}`, name: `Person ${n + 1}`, email: `p${n + 1}@example.com`, role: n ? "member" : "owner" }));
const rows = () => screen.queryAllByRole("listitem").length;
const more = () => screen.queryByRole("button", { name: "Show more members" });

beforeEach(() => {
  drawn.rows = 0;
});
/* The one of the setup file is a stub too, so it is put back by hand. */
const Observer = globalThis.IntersectionObserver;
afterEach(() => {
  vi.stubGlobal("IntersectionObserver", Observer);
});

test("a long list draws 50 people, says how many there are, and has the rest behind a button", async () => {
  const user = userEvent.setup();
  render(<TeamMembers defaultMembers={people(120)} />);
  expect(rows()).toBe(50);
  expect(screen.getByText("120 in this workspace")).toBeTruthy();
  expect(screen.getAllByRole("listitem")[49].getAttribute("aria-posinset")).toBe("50");
  expect(screen.getAllByRole("listitem")[49].getAttribute("aria-setsize")).toBe("120");
  more()!.focus();
  await user.keyboard("{Enter}");
  expect(rows()).toBe(100);
  /* The new people came above the button, so the focus goes to the first of them. */
  expect(document.activeElement?.getAttribute("aria-posinset")).toBe("51");
  more()!.focus();
  await user.keyboard("{Enter}");
  expect(rows()).toBe(120);
  expect(document.activeElement?.getAttribute("aria-posinset")).toBe("101");
  expect(more()).toBeNull();
});

test("a list of 50 has no button", () => {
  render(<TeamMembers defaultMembers={people(50)} />);
  expect(rows()).toBe(50);
  expect(more()).toBeNull();
});

test("Tab goes from the last drawn person to the next one", async () => {
  const user = userEvent.setup();
  render(<TeamMembers defaultMembers={people(60)} onRemove={() => {}} />);
  act(() => screen.getByRole("button", { name: "Actions for Person 50" }).focus());
  await user.tab();
  expect(document.activeElement?.getAttribute("aria-label")).toBe("Actions for Person 51");
});

test("search looks through everyone and starts at the top again", () => {
  render(<TeamMembers defaultMembers={people(120)} />);
  fireEvent.click(more()!);
  expect(rows()).toBe(100);
  const search = screen.getByRole("searchbox", { name: "Search members" });
  fireEvent.change(search, { target: { value: "p120@" } });
  expect(screen.getByText("Person 120")).toBeTruthy();
  expect(rows()).toBe(1);
  fireEvent.change(search, { target: { value: "" } });
  expect(rows()).toBe(50);
});

test("a role that changes draws that row again and no other", async () => {
  const user = userEvent.setup();
  render(<TeamMembers defaultMembers={people(20)} onRoleChange={async () => ({ error: "Ask an owner." })} />);
  drawn.rows = 0;
  await user.click(screen.getByRole("combobox", { name: "Role of Person 7" }));
  await user.click(await screen.findByRole("option", { name: "Admin" }));
  await screen.findByText("Ask an owner.");
  expect(screen.getByRole("combobox", { name: "Role of Person 7" }).textContent).toBe("Member");
  expect(drawn.rows).toBeGreaterThan(0);
  expect(drawn.rows).toBeLessThan(10);
});

test("removing the last drawn person gives the focus to the one that takes their place", async () => {
  const user = userEvent.setup();
  render(<TeamMembers defaultMembers={people(51)} onRemove={async () => {}} />);
  screen.getByRole("button", { name: "Actions for Person 50" }).focus();
  await user.keyboard("{Enter}");
  await user.click(await screen.findByRole("menuitem", { name: "Remove member" }));
  await user.click(await screen.findByRole("button", { name: "Remove" }));
  await waitFor(() => expect(document.activeElement?.getAttribute("aria-label")).toBe("Actions for Person 51"));
  expect(screen.getByText("50 in this workspace")).toBeTruthy();
});

test("everyone is there on paper, and in a browser that can't tell what is near", async () => {
  const { unmount } = render(<TeamMembers defaultMembers={people(120)} />);
  fireEvent(window, new Event("beforeprint"));
  expect(rows()).toBe(120);
  unmount();
  vi.stubGlobal("IntersectionObserver", undefined);
  render(<TeamMembers defaultMembers={people(120)} />);
  await waitFor(() => expect(rows()).toBe(120));
});

test("coming near the end draws 50 more", () => {
  let near = () => {};
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(seen: (entries: { isIntersecting: boolean }[]) => void) {
        near = () => seen([{ isIntersecting: true }]);
      }
      observe() {}
      disconnect() {}
    }
  );
  render(<TeamMembers defaultMembers={people(120)} />);
  act(() => near());
  expect(rows()).toBe(100);
});
