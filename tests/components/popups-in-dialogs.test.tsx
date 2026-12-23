/* A list opened from inside a dialog: clicks, wheel and Escape have to reach it. */
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { expect, test, vi } from "vitest";

import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Autocomplete, AutocompleteContent, AutocompleteEmpty, AutocompleteInput, AutocompleteItem, AutocompleteList } from "@/components/ui/autocomplete";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";

const PEOPLE = ["Ada", "Bo", "Cy"];

function People({ container }: { container?: HTMLElement }) {
  return (
    <Combobox items={PEOPLE}>
      <ComboboxInput aria-label="Who" />
      <ComboboxContent container={container}>
        <ComboboxEmpty>Nobody.</ComboboxEmpty>
        <ComboboxList>
          {(name: string) => (
            <ComboboxItem key={name} value={name}>
              {name}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

function Labels() {
  return (
    <Autocomplete items={PEOPLE}>
      <AutocompleteInput aria-label="Who" />
      <AutocompleteContent>
        <AutocompleteEmpty>Nobody.</AutocompleteEmpty>
        <AutocompleteList>
          {(name: string) => (
            <AutocompleteItem key={name} value={name}>
              {name}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  );
}

type Shell = (props: { onOpenChange: (open: boolean) => void; children: React.ReactNode }) => React.ReactNode;

const SHELLS: [string, Shell][] = [
  ["Dialog", ({ onOpenChange, children }) => (
    <Dialog defaultOpen onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>New issue</DialogTitle>
        <DialogDescription>Give it an owner.</DialogDescription>
        {children}
      </DialogContent>
    </Dialog>
  )],
  ["AlertDialog", ({ onOpenChange, children }) => (
    <AlertDialog defaultOpen onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogTitle>Hand it over?</AlertDialogTitle>
        <AlertDialogDescription>Pick who gets it.</AlertDialogDescription>
        {children}
      </AlertDialogContent>
    </AlertDialog>
  )],
  ["Sheet", ({ onOpenChange, children }) => (
    <Sheet defaultOpen onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetTitle>Filters</SheetTitle>
        <SheetDescription>Narrow the list.</SheetDescription>
        {children}
      </SheetContent>
    </Sheet>
  )],
  ["Drawer", ({ onOpenChange, children }) => (
    <Drawer defaultOpen onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerTitle>Filters</DrawerTitle>
        <DrawerDescription>Narrow the list.</DrawerDescription>
        {children}
      </DrawerContent>
    </Drawer>
  )],
];

const field = () => screen.getByRole<HTMLInputElement>("combobox", { name: "Who" });

test.each(SHELLS)("in a %s, an option can be clicked and Escape closes only the list", async (_, Shell) => {
  const user = userEvent.setup();
  const onOpenChange = vi.fn();
  render(<Shell onOpenChange={onOpenChange}><People /></Shell>);

  await user.click(screen.getByRole("button", { name: "Open list" }));
  const option = await screen.findByRole("option", { name: "Bo" });
  expect(option.closest("[role=dialog],[role=alertdialog]")).toBeTruthy();
  /* user-event refuses to click through pointer-events: none, as a mouse would. */
  await user.click(option);
  expect(field().value).toBe("Bo");
  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());

  await user.click(screen.getByRole("button", { name: "Open list" }));
  await screen.findByRole("option", { name: "Bo" });
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("option")).toBeNull());
  expect(onOpenChange).not.toHaveBeenCalled();

  await user.keyboard("{Escape}");
  expect(onOpenChange).toHaveBeenCalledWith(false);
});

test("an Autocomplete in a dialog does the same", async () => {
  const user = userEvent.setup();
  const onOpenChange = vi.fn();
  const [, Shell] = SHELLS[0];
  render(<Shell onOpenChange={onOpenChange}><Labels /></Shell>);
  await user.type(field(), "a");
  await user.click(await screen.findByRole("option", { name: "Ada" }));
  expect(field().value).toBe("Ada");
  await user.clear(field());
  await user.type(field(), "b");
  await screen.findByRole("option", { name: "Bo" });
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("option")).toBeNull());
  expect(onOpenChange).not.toHaveBeenCalled();
});

test("the list can be wheeled inside a dialog", async () => {
  const user = userEvent.setup();
  const [, Shell] = SHELLS[0];
  render(<Shell onOpenChange={() => {}}><People /></Shell>);
  await user.click(screen.getByRole("button", { name: "Open list" }));
  await screen.findByRole("option", { name: "Bo" });
  const popup = document.querySelector<HTMLElement>("[data-slot=combobox-content]")!;
  popup.style.overflowY = "auto";
  Object.defineProperties(popup, { scrollHeight: { value: 600 }, clientHeight: { value: 200 } });
  /* fireEvent answers false when something called preventDefault. */
  expect(fireEvent.wheel(popup, { deltaY: 40 })).toBe(true);
});

test("outside a dialog the list is drawn at the end of the page, or where container says", async () => {
  const user = userEvent.setup();
  const box = document.body.appendChild(document.createElement("div"));
  const { rerender } = render(<People />);
  await user.click(screen.getByRole("button", { name: "Open list" }));
  expect((await screen.findByRole("listbox")).closest("[data-base-ui-portal]")?.parentElement).toBe(document.body);
  rerender(<People container={box} />);
  await waitFor(() => expect(box.contains(screen.getByRole("listbox"))).toBe(true));
  box.remove();
});

test("the empty message has a box that is always there, so a screen reader hears it", async () => {
  const user = userEvent.setup();
  render(<People />);
  await user.click(screen.getByRole("button", { name: "Open list" }));
  await screen.findByRole("listbox");
  const status = document.querySelector("[data-slot=combobox-empty]")!;
  expect(status.getAttribute("role")).toBe("status");
  expect(status.textContent).toBe("");
  expect(status.className).not.toContain("hidden");
  await user.type(field(), "zz");
  await waitFor(() => expect(status.textContent).toContain("Nobody."));
});

test("a ref and an Escape handler of your own still work", async () => {
  const user = userEvent.setup();
  const ref = React.createRef<HTMLDivElement>();
  const [onOpenChange, onEscape] = [vi.fn(), vi.fn((event: KeyboardEvent) => event.preventDefault())];
  const { unmount } = render(
    <Dialog defaultOpen onOpenChange={onOpenChange}>
      <DialogContent ref={ref} onEscapeKeyDown={onEscape} closeLabel="Isara">
        <DialogTitle>Title</DialogTitle>
        <DialogDescription>Text</DialogDescription>
      </DialogContent>
    </Dialog>,
  );
  expect(ref.current).toBe(screen.getByRole("dialog"));
  expect(screen.getByRole("button", { name: "Isara" })).toBeTruthy();
  await user.keyboard("{Escape}");
  expect(onEscape).toHaveBeenCalledOnce();
  expect(onOpenChange).not.toHaveBeenCalled();
  unmount();
  expect(ref.current).toBeNull();
});

test.each([false, true])("a list in a Popover, modal %s, can be clicked, and Escape closes only the list", async (modal) => {
  const user = userEvent.setup();
  render(
    <Popover modal={modal}>
      <PopoverTrigger>Assign</PopoverTrigger>
      <PopoverContent aria-label="Owner">
        <People />
      </PopoverContent>
    </Popover>,
  );
  await user.click(screen.getByRole("button", { name: "Assign" }));
  await user.click(screen.getByRole("button", { name: "Open list" }));
  await user.click(await screen.findByRole("option", { name: "Bo" }));
  expect(field().value).toBe("Bo");
  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());

  await user.click(screen.getByRole("button", { name: "Open list" }));
  await screen.findByRole("option", { name: "Bo" });
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("option")).toBeNull());
  expect(screen.getByRole("dialog", { name: "Owner" })).toBeTruthy();
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "Assign" })));
});

test("a list in a Popover in a dialog is drawn in the popover, so over it", async () => {
  const user = userEvent.setup();
  const onOpenChange = vi.fn();
  const [, Shell] = SHELLS[0];
  render(
    <Shell onOpenChange={onOpenChange}>
      <Popover>
        <PopoverTrigger>Assign</PopoverTrigger>
        <PopoverContent aria-label="Owner">
          <People />
        </PopoverContent>
      </Popover>
    </Shell>,
  );
  await user.click(screen.getByRole("button", { name: "Assign" }));
  await user.click(screen.getByRole("button", { name: "Open list" }));
  const option = await screen.findByRole("option", { name: "Bo" });
  expect(screen.getByRole("dialog", { name: "Owner" }).contains(option)).toBe(true);
  await user.click(option);
  expect(field().value).toBe("Bo");
  expect(onOpenChange).not.toHaveBeenCalled();
});
