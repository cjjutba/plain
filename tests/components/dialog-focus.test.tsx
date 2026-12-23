import * as React from "react";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { AlertDialog, AlertDialogBody, AlertDialogCancel, AlertDialogContent, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Dialog, DialogBody, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Drawer, DrawerBody, DrawerContent, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetBody, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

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

/* Radix hands the focus back a moment after the element is gone. */
const settle = () => act(() => new Promise<void>((done) => setTimeout(done, 30)));
const button = (name: string) => screen.getByRole("button", { name });

const LOOSE = {
  dialog: (
    <Dialog modal={false}>
      <DialogTrigger>Open</DialogTrigger>
      <DialogContent aria-describedby={undefined}>
        <DialogTitle>Help</DialogTitle>
      </DialogContent>
    </Dialog>
  ),
  sheet: (
    <Sheet modal={false}>
      <SheetTrigger>Open</SheetTrigger>
      <SheetContent aria-describedby={undefined}>
        <SheetTitle>Help</SheetTitle>
      </SheetContent>
    </Sheet>
  ),
  popover: (
    <Popover>
      <PopoverTrigger>Open</PopoverTrigger>
      <PopoverContent>Help</PopoverContent>
    </Popover>
  ),
};

test.each(Object.entries(LOOSE))("a %s that is not modal leaves the focus on the field that was pressed", async (_, open) => {
  const user = userEvent.setup();
  render(
    <>
      {open}
      <input aria-label="Search" />
    </>,
  );
  await user.click(button("Open"));
  await settle();
  await user.click(screen.getByRole("textbox", { name: "Search" }));
  await settle();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Search" }));
});

test("a field with autoFocus does not lose the way back", async () => {
  const user = userEvent.setup();
  function App() {
    const [open, setOpen] = React.useState(false);
    return (
      <React.StrictMode>
        <button onClick={() => setOpen(true)}>Rename</button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle>Rename</DialogTitle>
            <input autoFocus aria-label="Name" />
          </DialogContent>
        </Dialog>
      </React.StrictMode>
    );
  }
  render(<App />);
  for (let round = 0; round < 2; round += 1) {
    await user.click(button("Rename"));
    await settle();
    expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Name" }));
    await user.keyboard("{Escape}");
    await settle();
    expect(document.activeElement).toBe(button("Rename"));
  }
});

test.each(["Delete", "Archive"])("a dialog opened from a menu row, %s, goes back to the button of the menu", async (row) => {
  const user = userEvent.setup();
  function App() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <DropdownMenu>
          <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onSelect={() => setOpen(true)}>Delete</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem onSelect={() => setOpen(true)}>Archive</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuContent>
        </DropdownMenu>
        <AlertDialog open={open} onOpenChange={setOpen}>
          <AlertDialogContent aria-describedby={undefined}>
            <AlertDialogTitle>Sure?</AlertDialogTitle>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
          </AlertDialogContent>
        </AlertDialog>
      </>
    );
  }
  render(<App />);
  await user.click(button("Actions"));
  if (row === "Archive") {
    screen.getByRole("menuitem", { name: "More" }).focus();
    await user.keyboard("{ArrowRight}");
  }
  await user.click(await screen.findByRole("menuitem", { name: row }));
  await settle();
  await user.click(button("Cancel"));
  await settle();
  expect(document.activeElement).toBe(button("Actions"));
});

test("a dialog that another one opened goes back to where the first came from", async () => {
  const user = userEvent.setup();
  function App() {
    const [step, setStep] = React.useState(0);
    const change = (open: boolean) => !open && setStep(0);
    return (
      <>
        <button onClick={() => setStep(1)}>Start</button>
        <Dialog open={step === 1} onOpenChange={change}>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle>One</DialogTitle>
            <button onClick={() => setStep(2)}>Next</button>
          </DialogContent>
        </Dialog>
        <Dialog open={step === 2} onOpenChange={change}>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle>Two</DialogTitle>
          </DialogContent>
        </Dialog>
      </>
    );
  }
  render(<App />);
  await user.click(button("Start"));
  await settle();
  await user.click(button("Next"));
  await settle();
  expect(screen.getByRole("dialog", { name: "Two" }).contains(document.activeElement)).toBe(true);
  await user.keyboard("{Escape}");
  await settle();
  expect(document.activeElement).toBe(button("Start"));
});

test("a Drawer takes the focus when it opens", async () => {
  const user = userEvent.setup();
  render(
    <Drawer>
      <DrawerTrigger>Filters</DrawerTrigger>
      <DrawerContent aria-describedby={undefined}>
        <DrawerTitle>Filters</DrawerTitle>
        <button>Apply</button>
      </DrawerContent>
    </Drawer>,
  );
  button("Filters").focus();
  await user.keyboard("{Enter}");
  await settle();
  expect(screen.getByRole("dialog").contains(document.activeElement)).toBe(true);
});

test("a press on an empty part of the page closes a popover and leaves the focus there", async () => {
  const user = userEvent.setup();
  render(
    <>
      <Popover>
        <PopoverTrigger>Filters</PopoverTrigger>
        <PopoverContent aria-label="Filters"><button>Apply</button></PopoverContent>
      </Popover>
      <p>Empty</p>
    </>,
  );
  await user.click(button("Filters"));
  await settle();
  await user.click(screen.getByText("Empty"));
  await settle();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(document.body);
  /* And the next time, Escape goes back as before. */
  await user.click(button("Filters"));
  await user.keyboard("{Escape}");
  await settle();
  expect(document.activeElement).toBe(button("Filters"));
});

test.each([
  ["a heading in it", <DropdownMenuItem key="row" id="own-heading">Archive</DropdownMenuItem>, {}],
  ["its button, which has an id of its own", <DropdownMenuItem key="row">Archive</DropdownMenuItem>, { id: "own-heading" }],
])("a dialog opened from a menu named by %s", async (_, row, trigger) => {
  const user = userEvent.setup();
  function App() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <DropdownMenu>
          <DropdownMenuTrigger {...trigger}>Actions</DropdownMenuTrigger>
          <DropdownMenuContent aria-labelledby="own-heading">{React.cloneElement(row, { onSelect: () => setOpen(true) })}</DropdownMenuContent>
        </DropdownMenu>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent aria-describedby={undefined}><DialogTitle>Sure?</DialogTitle></DialogContent>
        </Dialog>
      </>
    );
  }
  render(<App />);
  await user.click(button("Actions"));
  await user.click(await screen.findByRole("menuitem", { name: "Archive" }));
  await settle();
  await user.keyboard("{Escape}");
  await settle();
  expect(document.activeElement).toBe(button("Actions"));
});

const BODIES: [string, (body: { ref: React.Ref<HTMLDivElement>; children: React.ReactNode }) => React.ReactNode][] = [
  ["dialog", (body) => <Dialog open><DialogContent aria-describedby={undefined}><DialogTitle>Terms</DialogTitle><DialogBody {...body} /></DialogContent></Dialog>],
  ["alert dialog", (body) => <AlertDialog open><AlertDialogContent aria-describedby={undefined}><AlertDialogTitle>Terms</AlertDialogTitle><AlertDialogBody {...body} /></AlertDialogContent></AlertDialog>],
  ["sheet", (body) => <Sheet open><SheetContent aria-describedby={undefined}><SheetTitle>Terms</SheetTitle><SheetBody {...body} /></SheetContent></Sheet>],
  ["drawer", (body) => <Drawer open><DrawerContent aria-describedby={undefined}><DrawerTitle>Terms</DrawerTitle><DrawerBody {...body} /></DrawerContent></Drawer>],
];

test.each(BODIES)("the body of a %s is a Tab stop while it scrolls and holds nothing to focus", async (_, draw) => {
  let height = 900;
  const tall = vi.spyOn(Element.prototype, "scrollHeight", "get").mockImplementation(() => height);
  const seen = vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(300);
  const ref = React.createRef<HTMLDivElement>();
  const view = render(draw({ ref, children: "A long text" }));
  await settle();
  expect(ref.current!.tabIndex).toBe(0);
  /* Never while you are on it, or the focus would drop to the page. */
  act(() => ref.current!.focus());
  view.rerender(draw({ ref, children: <button>Accept</button> }));
  await act(async () => {});
  expect(document.activeElement).toBe(ref.current);
  expect(ref.current!.tabIndex).toBe(0);
  act(() => ref.current!.blur());
  expect(ref.current!.hasAttribute("tabindex")).toBe(false);
  height = 300;
  view.rerender(draw({ ref, children: "Short" }));
  await act(async () => {});
  expect(ref.current!.hasAttribute("tabindex")).toBe(false);
  tall.mockRestore();
  seen.mockRestore();
});

test("a popover that stays open to ask first still gives the focus back", async () => {
  const user = userEvent.setup();
  function App() {
    const [open, setOpen] = React.useState(false);
    const [ask, setAsk] = React.useState(false);
    return (
      <>
        <Popover open={open} onOpenChange={(next) => (next ? setOpen(true) : setAsk(true))}>
          <PopoverTrigger>Edit</PopoverTrigger>
          <PopoverContent aria-label="Edit">{ask ? <button onClick={() => setOpen(false)}>Discard</button> : <input aria-label="Name" />}</PopoverContent>
        </Popover>
        <p>Empty</p>
      </>
    );
  }
  render(<App />);
  await user.click(button("Edit"));
  await settle();
  await user.click(screen.getByText("Empty"));
  await settle();
  await user.click(button("Discard"));
  await settle();
  expect(document.activeElement).toBe(button("Edit"));
});

test("a popover that saves before it closes leaves the focus where you pressed", async () => {
  const user = userEvent.setup();
  let saved!: () => void;
  function App() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <Popover
          open={open}
          onOpenChange={async (next) => {
            if (!next) await new Promise<void>((yes) => (saved = yes));
            setOpen(next);
          }}
        >
          <PopoverTrigger>Edit</PopoverTrigger>
          <PopoverContent aria-label="Edit"><input aria-label="Name" /></PopoverContent>
        </Popover>
        <p>Empty</p>
      </>
    );
  }
  render(<App />);
  await user.click(button("Edit"));
  await settle();
  await user.click(screen.getByText("Empty"));
  await settle();
  expect(screen.getByRole("dialog")).toBeTruthy();
  await act(async () => saved());
  await settle();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(document.body);
});

test("a popover that asks in a dialog of its own still gives the focus back", async () => {
  const user = userEvent.setup();
  function App() {
    const [open, setOpen] = React.useState(false);
    const [ask, setAsk] = React.useState(false);
    return (
      <>
        <Popover open={open} onOpenChange={(next) => (next ? setOpen(true) : setAsk(true))}>
          <PopoverTrigger>Edit</PopoverTrigger>
          <PopoverContent aria-label="Edit"><input aria-label="Name" /></PopoverContent>
        </Popover>
        <AlertDialog open={ask} onOpenChange={setAsk}>
          <AlertDialogContent aria-describedby={undefined}>
            <AlertDialogTitle>Discard?</AlertDialogTitle>
            <button onClick={() => (setAsk(false), setOpen(false))}>Discard</button>
          </AlertDialogContent>
        </AlertDialog>
        <p>Empty</p>
      </>
    );
  }
  render(<App />);
  await user.click(button("Edit"));
  await settle();
  await user.click(screen.getByText("Empty"));
  await settle();
  await user.click(button("Discard"));
  await settle();
  expect(document.activeElement).toBe(button("Edit"));
});
