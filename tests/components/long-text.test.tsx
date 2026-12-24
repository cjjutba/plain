/* A long name or address wraps instead of running out of its box. jsdom has no layout, so this checks the classes that do it. */
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Command, CommandItem, CommandList } from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Field, FieldDescription, FieldError } from "@/components/ui/field";
import { Pagination, PaginationContent } from "@/components/ui/pagination";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";

const LONG = "a.very.long.address.that.has.no.spaces.in.it@example.com";
/* The text itself or something around it wraps, because the property is inherited. */
const wraps = (el: Element) => el.closest(".wrap-break-word, .wrap-anywhere") !== null;

test("a menu grows with a long row and stays on the screen", () => {
  render(
    <DropdownMenu defaultOpen>
      <DropdownMenuTrigger>Open</DropdownMenuTrigger>
      <DropdownMenuContent><DropdownMenuLabel>label {LONG}</DropdownMenuLabel><DropdownMenuItem>{LONG}</DropdownMenuItem></DropdownMenuContent>
    </DropdownMenu>,
  );
  const item = screen.getByRole("menuitem");
  expect(wraps(item)).toBe(true);
  expect(wraps(screen.getByText(`label ${LONG}`))).toBe(true);
  expect(item.className).toContain("min-h-8");
  expect(item.className).not.toMatch(/(^| )h-8/);
  expect(screen.getByRole("menu").className).toContain("max-w-(--radix-dropdown-menu-content-available-width)");
});

test("an option of a select and a command wraps", () => {
  render(
    <>
      <Command><CommandList><CommandItem>{LONG}</CommandItem></CommandList></Command>
      <Select defaultOpen>
        <SelectTrigger aria-label="Who" />
        <SelectContent><SelectItem value="a">{LONG}</SelectItem></SelectContent>
      </Select>
    </>,
  );
  const options = screen.getAllByRole("option", { hidden: true }).filter((el) => el.tagName !== "OPTION");
  expect(options).toHaveLength(2);
  for (const option of options) expect(wraps(option)).toBe(true);
});

test("cards, alerts, fields and dialogs wrap a long word", () => {
  render(
    <>
      <Card><CardHeader><CardTitle>card {LONG}</CardTitle></CardHeader></Card>
      <Alert><AlertTitle>alert {LONG}</AlertTitle><AlertDescription>detail {LONG}</AlertDescription></Alert>
      <Field><FieldDescription>hint {LONG}</FieldDescription><FieldError>error {LONG}</FieldError></Field>
      <Dialog defaultOpen>
        <DialogContent><DialogTitle>dialog {LONG}</DialogTitle><DialogDescription>Text</DialogDescription></DialogContent>
      </Dialog>
    </>,
  );
  for (const word of ["card", "alert", "detail", "hint", "error", "dialog"]) expect(wraps(screen.getByText(`${word} ${LONG}`)), word).toBe(true);
});

test("what stands beside a long name in a row keeps its words whole", () => {
  render(
    <DropdownMenu defaultOpen>
      <DropdownMenuTrigger>Open</DropdownMenuTrigger>
      <DropdownMenuContent><DropdownMenuItem>{LONG}<span>Marketing</span></DropdownMenuItem></DropdownMenuContent>
    </DropdownMenu>,
  );
  expect(screen.getByRole("menuitem").className).toContain("*:wrap-break-word");
});

test("the links of a pagination go to a second line", () => {
  const { container } = render(<Pagination><PaginationContent /></Pagination>);
  expect(container.querySelector("[data-slot=pagination-content]")?.className).toContain("flex-wrap");
});
