/* Button, Badge, Alert, Card, Accordion, the menus and the command menu: the small promises each one makes. */
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { expect, test, vi } from "vitest";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { CardTitle } from "@/components/ui/card";
import { CommandDialog, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";

test("a disabled button drawn as a link does nothing", async () => {
  const user = userEvent.setup({ pointerEventsCheck: 0 });
  const [onClick, onFollow] = [vi.fn(), vi.fn((event: React.MouseEvent) => event.preventDefault())];
  const link = (disabled: boolean) => (
    <Button asChild disabled={disabled} onClick={onClick}>
      <a href="/next" onClick={onFollow}>Next</a>
    </Button>
  );
  const { rerender } = render(link(true));
  const next = screen.getByRole("link", { name: "Next" });
  expect(next.getAttribute("aria-disabled")).toBe("true");
  expect(next.tabIndex).toBe(-1);
  /* No hover, and no new tab with a middle click. */
  expect(next.className.split(" ")).toContain("pointer-events-none");
  await user.click(next);
  expect(onClick).not.toHaveBeenCalled();
  expect(onFollow).not.toHaveBeenCalled();
  rerender(link(false));
  await user.click(next);
  expect(onFollow).toHaveBeenCalledOnce();
});

test("danger and destructive are the same red", () => {
  expect(buttonVariants({ variant: "danger" })).toBe(buttonVariants({ variant: "destructive" }));
  render(
    <>
      <Badge variant="danger">a</Badge>
      <Badge variant="destructive">b</Badge>
    </>,
  );
  expect(screen.getByText("a").className).toBe(screen.getByText("b").className);
});

test("only a warning or an error interrupts a screen reader", () => {
  const { rerender } = render(<Alert variant="ok"><AlertTitle>Saved</AlertTitle></Alert>);
  expect(screen.getByRole("status")).toBeTruthy();
  rerender(<Alert variant="danger"><AlertTitle>Not saved</AlertTitle></Alert>);
  expect(screen.getByRole("alert")).toBeTruthy();
  rerender(<Alert variant="danger" role="note"><AlertTitle>Careful</AlertTitle></Alert>);
  expect(screen.getByRole("note")).toBeTruthy();
});

test("headings take the level the page needs", () => {
  render(
    <>
      <CardTitle>Members</CardTitle>
      <CardTitle level={2}>Billing</CardTitle>
      <Accordion type="single">
        <AccordionItem value="a">
          <AccordionTrigger level={4}>Question</AccordionTrigger>
          <AccordionContent>Answer</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Another</AccordionTrigger>
          <AccordionContent>Answer</AccordionContent>
        </AccordionItem>
      </Accordion>
    </>,
  );
  expect(screen.getByRole("heading", { level: 3, name: "Members" })).toBeTruthy();
  expect(screen.getByRole("heading", { level: 2, name: "Billing" })).toBeTruthy();
  expect(screen.getByRole("heading", { level: 4, name: "Question" })).toBeTruthy();
  expect(screen.getByRole("heading", { level: 3, name: "Another" })).toBeTruthy();
});

test("the command dialog shows what a server found without filtering it again", async () => {
  const user = userEvent.setup();
  render(
    <CommandDialog open shouldFilter={false} label="Search">
      <CommandInput placeholder="Search" />
      <CommandList>
        <CommandEmpty>Nothing.</CommandEmpty>
        <CommandItem>Lisbon</CommandItem>
      </CommandList>
    </CommandDialog>,
  );
  await user.type(screen.getByPlaceholderText("Search"), "capital of portugal");
  expect(screen.getByRole("option", { name: "Lisbon" })).toBeTruthy();
});

test("the search field of a CommandDialog is named by its title", () => {
  render(
    <CommandDialog open title="Go to">
      <CommandInput placeholder="A page" />
    </CommandDialog>,
  );
  expect(screen.getByRole("combobox", { name: "Go to" })).toBeTruthy();
});

test("a menu item takes danger as well as destructive", async () => {
  const user = userEvent.setup();
  render(
    <DropdownMenu>
      <DropdownMenuTrigger>Open</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem variant="danger">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  );
  await user.click(screen.getByRole("button", { name: "Open" }));
  expect((await screen.findByRole("menuitem", { name: "Delete" })).dataset.variant).toBe("destructive");
});

test("a plain width on a sheet replaces its own", async () => {
  render(
    <Sheet open>
      <SheetContent className="w-[600px]">
        <SheetTitle>Details</SheetTitle>
        <SheetDescription>All of them.</SheetDescription>
        <SheetBody>Text</SheetBody>
      </SheetContent>
    </Sheet>,
  );
  const sheet = await waitFor(() => screen.getByRole("dialog"));
  expect(sheet.className.match(/(?:^|\s)\S*w-\[[^\s]*/g)!.map((c) => c.trim())).toEqual(["w-[600px]"]);
});
