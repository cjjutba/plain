/* What a dialog must leave alone: Escape in a search field with text, and a press on a toast. */
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { afterEach, expect, test, vi } from "vitest";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SearchField } from "@/components/ui/search-field";
import { toast, Toaster } from "@/components/ui/toast";

function InDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogTitle>Add people</DialogTitle>
        <DialogDescription>Find them by name.</DialogDescription>
        {children}
      </DialogContent>
    </Dialog>
  );
}

function InPopover({ children }: { children: React.ReactNode }) {
  return (
    <Popover defaultOpen>
      <PopoverTrigger>Filter</PopoverTrigger>
      <PopoverContent>{children}</PopoverContent>
    </Popover>
  );
}

const input = () => screen.getByRole<HTMLInputElement>("searchbox");

afterEach(() => act(() => void toast.dismiss()));

test.each([
  ["Dialog", InDialog],
  ["Popover", InPopover],
])("Escape clears a search field in a %s first, then closes it", async (_, Shell) => {
  const user = userEvent.setup();
  render(<Shell><SearchField aria-label="Search" /></Shell>);
  await user.type(input(), "ada{Escape}");
  expect(screen.queryByRole("dialog")).not.toBeNull();
  expect(input().value).toBe("");
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();
});

test("a search field in a dialog still honours a prevented Escape", async () => {
  const user = userEvent.setup();
  render(<InDialog><SearchField aria-label="Search" onKeyDown={(event) => event.key === "Escape" && event.preventDefault()} /></InDialog>);
  await user.type(input(), "ada{Escape}");
  expect(input().value).toBe("ada");
});

test("a dialog that prevents Escape itself keeps the text of the search field too", async () => {
  const user = userEvent.setup();
  render(
    <Dialog defaultOpen>
      <DialogContent onEscapeKeyDown={(event) => event.preventDefault()}>
        <DialogTitle>Add people</DialogTitle>
        <DialogDescription>Find them by name.</DialogDescription>
        <SearchField aria-label="Search" />
      </DialogContent>
    </Dialog>,
  );
  await user.type(input(), "ada{Escape}");
  expect(screen.queryByRole("dialog")).not.toBeNull();
  expect(input().value).toBe("ada");
});

test("Escape closes a dialog when its search field cannot be cleared", async () => {
  const user = userEvent.setup();
  render(<InDialog><SearchField aria-label="Search" defaultValue="ada" readOnly /></InDialog>);
  await user.click(input());
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();
});

test("Escape closes a popover that hangs from a search field, and keeps the text", async () => {
  function Suggest() {
    const [open, setOpen] = React.useState(false);
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverAnchor asChild><div><SearchField aria-label="Search" onValueChange={() => setOpen(true)} /></div></PopoverAnchor>
        <PopoverContent onOpenAutoFocus={(event) => event.preventDefault()}>Suggestions</PopoverContent>
      </Popover>
    );
  }
  const user = userEvent.setup();
  render(<Suggest />);
  await user.type(input(), "ada");
  expect(screen.queryByText("Suggestions")).not.toBeNull();
  await user.keyboard("{Escape}");
  expect(screen.queryByText("Suggestions")).toBeNull();
  expect(input().value).toBe("ada");
});

test("the action of a toast can be pressed over an open dialog", async () => {
  /* userEvent refuses to press what has pointer-events: none, as a browser does. */
  const user = userEvent.setup();
  const undo = vi.fn();
  render(<><InDialog>Body</InDialog><Toaster /></>);
  act(() => void toast("Archived", { action: { label: "Undo", onClick: undo } }));
  await user.click(await screen.findByText("Undo"));
  expect(undo).toHaveBeenCalledOnce();
  expect(screen.queryByRole("dialog")).not.toBeNull();
});
