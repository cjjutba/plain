import * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

const KINDS = {
  dialog: (open: boolean, set: (open: boolean) => void) => (
    <Dialog open={open} onOpenChange={set}>
      <DialogContent aria-describedby={undefined}>
        <DialogTitle>Edit</DialogTitle>
      </DialogContent>
    </Dialog>
  ),
  "alert dialog": (open: boolean, set: (open: boolean) => void) => (
    <AlertDialog open={open} onOpenChange={set}>
      <AlertDialogContent aria-describedby={undefined}>
        <AlertDialogTitle>Edit</AlertDialogTitle>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>
  ),
  sheet: (open: boolean, set: (open: boolean) => void) => (
    <Sheet open={open} onOpenChange={set}>
      <SheetContent aria-describedby={undefined}>
        <SheetTitle>Edit</SheetTitle>
      </SheetContent>
    </Sheet>
  ),
};

test.each(Object.entries(KINDS))("a %s with no trigger gives the focus back when it closes", async (_, draw) => {
  const user = userEvent.setup();
  function App() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)}>Open</button>
        {draw(open, setOpen)}
      </>
    );
  }
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Open" }));
  await user.keyboard("{Escape}");
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Open" }));
});

test("a press on the prefix of a field inside a dialog focuses the field", async () => {
  const user = userEvent.setup();
  render(
    <Dialog open>
      <DialogContent aria-describedby={undefined}>
        <DialogTitle>Edit</DialogTitle>
        <button>First</button>
        <InputGroup>
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput aria-label="Site" />
        </InputGroup>
      </DialogContent>
    </Dialog>,
  );
  await user.click(screen.getByText("https://"));
  expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Site" }));
});
