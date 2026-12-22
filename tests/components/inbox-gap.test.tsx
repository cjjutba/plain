import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { InboxScreen, type InboxItem } from "@/components/screens/inbox-screen";
import { TooltipProvider } from "@/components/ui/tooltip";
const item = (id: string): InboxItem => ({ id, who: "A", did: "x", what: `Item ${id}`, href: "/", time: "2h", read: true });
test("gap", async () => {
  const user = userEvent.setup();
  render(<InboxScreen items={[item("1"), item("2"), item("3")]} onArchive={async () => {}} />, { wrapper: TooltipProvider });
  const row = (id: string) => within(screen.getByRole("region", { name: "Inbox" })).queryByRole("button", { name: new RegExp(`Item ${id}`) });
  for (const id of ["1", "2"]) { await user.click(row(id)!); await user.click(screen.getByRole("button", { name: "Archive" })); await act(async () => {}); }
  expect([!!row("1"), !!row("2")]).toEqual([false, false]);
});
