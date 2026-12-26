import { act, cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { de, th } from "react-day-picker/locale";
import { expect, test, vi } from "vitest";

import { RequiredDate } from "@/components/docs/examples/date-picker";
import { DatePicker } from "@/components/ui/date-picker";
import { Label } from "@/components/ui/label";

const december = { defaultMonth: new Date(2026, 11, 1) };
const field = () => document.querySelector<HTMLButtonElement>("[data-slot=date-picker]")!;
const day = (iso: string) => document.querySelector<HTMLElement>(`[data-day="${iso}"] button`)!;

async function pick(user: ReturnType<typeof userEvent.setup>, iso: string) {
  await user.click(field());
  await screen.findByRole("dialog");
  await user.click(day(iso));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
}

function Held(props: Partial<React.ComponentProps<typeof DatePicker>>) {
  const [date, setDate] = React.useState<Date | undefined>();
  return (
    <>
      <DatePicker calendar={december} {...props} value={date} onValueChange={setDate} />
      <button onClick={() => setDate(undefined)}>Reset</button>
      <output>{date ? date.getDate() : "none"}</output>
    </>
  );
}

test("the field shows what the app holds: pick, clear, pick", async () => {
  const user = userEvent.setup();
  render(<Held />);
  await pick(user, "2026-12-10");
  expect(field().textContent).toBe("Dec 10, 2026");

  await user.click(screen.getByRole("button", { name: "Reset" }));
  expect(field().textContent).toBe("Pick a date");
  expect(field().hasAttribute("data-placeholder")).toBe(true);

  await pick(user, "2026-12-11");
  expect(field().textContent).toBe("Dec 11, 2026");
  expect(screen.getByRole("status").textContent).toBe("11");
});

test("an app that does not take the date keeps the field as it was", async () => {
  const user = userEvent.setup();
  render(<DatePicker value={undefined} calendar={december} />);
  await pick(user, "2026-12-10");
  expect(field().textContent).toBe("Pick a date");
});

test("picking the same day keeps it, and Clear takes it away", async () => {
  const user = userEvent.setup();
  render(<Held clearLabel="Remove date" />);
  await user.click(field());
  expect(screen.queryByRole("button", { name: "Remove date" })).toBeNull();
  await user.keyboard("{Escape}");
  await pick(user, "2026-12-10");
  await pick(user, "2026-12-10");
  expect(screen.getByRole("status").textContent).toBe("10");

  await user.click(field());
  await user.click(await screen.findByRole("button", { name: "Remove date" }));
  expect(screen.getByRole("status").textContent).toBe("none");
  expect(field().textContent).toBe("Pick a date");
});

test("works on its own from a default, and clears", async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  render(<DatePicker defaultValue={new Date(2026, 11, 4)} onValueChange={onValueChange} />);
  expect(field().textContent).toBe("Dec 4, 2026");
  await pick(user, "2026-12-09");
  expect(field().textContent).toBe("Dec 9, 2026");
  await user.click(field());
  await user.click(await screen.findByRole("button", { name: "Clear" }));
  expect(field().textContent).toBe("Pick a date");
  expect(onValueChange).toHaveBeenLastCalledWith(undefined);
});

test("a form gets the day as yyyy-mm-dd", async () => {
  const user = userEvent.setup();
  render(
    <form>
      <DatePicker name="due" calendar={december} />
    </form>,
  );
  const sent = () => new FormData(document.querySelector("form")!).get("due");
  expect(sent()).toBe("");
  await pick(user, "2026-12-01");
  expect(sent()).toBe("2026-12-01");
});

test("a required date stops the form and cannot be cleared", async () => {
  const user = userEvent.setup();
  render(
    <form>
      <DatePicker name="due" required calendar={december} />
    </form>,
  );
  const form = document.querySelector("form")!;
  expect(form.checkValidity()).toBe(false);
  await pick(user, "2026-12-01");
  expect(form.checkValidity()).toBe(true);
  await user.click(field());
  await screen.findByRole("dialog");
  expect(screen.queryByRole("button", { name: "Clear" })).toBeNull();
});

test("a date that is not a date reads as none", () => {
  const { rerender } = render(<DatePicker name="due" value={new Date("soon")} />);
  expect(field().textContent).toBe("Pick a date");
  expect(document.querySelector<HTMLInputElement>("input[name=due]")!.value).toBe("");
  rerender(<DatePicker name="due" value={null} />);
  expect(field().textContent).toBe("Pick a date");
});

test("the name says the label and the date", () => {
  const date = new Date(2026, 11, 24);
  const { rerender } = render(
    <>
      <Label htmlFor="due">Due date</Label>
      <DatePicker id="due" value={date} />
    </>,
  );
  expect(screen.getByRole("button", { name: "Due date Dec 24, 2026" })).toBe(field());
  rerender(<DatePicker aria-label="Due date" value={date} />);
  expect(screen.getByRole("button", { name: "Due date, Dec 24, 2026" })).toBe(field());
  rerender(<DatePicker value={date} />);
  expect(screen.getByRole("button", { name: "Dec 24, 2026" })).toBe(field());
});

test("opens on the picked day, in a calendar with a name", async () => {
  const user = userEvent.setup();
  render(<DatePicker defaultValue={new Date(2026, 11, 24)} calendarLabel="Due date" />);
  await user.click(field());
  await screen.findByRole("dialog", { name: "Due date" });
  await waitFor(() => expect(document.activeElement).toBe(day("2026-12-24")));
  await user.keyboard("{ArrowRight}{Enter}");
  expect(field().textContent).toBe("Dec 25, 2026");
});

test("one locale for the field and the calendar", async () => {
  const user = userEvent.setup();
  render(<DatePicker locale={de} defaultValue={new Date(2026, 11, 24)} />);
  expect(field().textContent).toBe(new Intl.DateTimeFormat("de", { dateStyle: "medium" }).format(new Date(2026, 11, 24)));
  await user.click(field());
  expect(within(await screen.findByRole("dialog")).getByText(/Dezember/)).toBeTruthy();
});

test("a form reset goes back to the default, and leaves a date the app holds alone", async () => {
  const user = userEvent.setup();
  render(
    <form id="plan">
      <DatePicker name="due" defaultValue={new Date(2026, 11, 4)} />
      <button type="reset">Undo</button>
    </form>,
  );
  await pick(user, "2026-12-09");
  await user.click(screen.getByRole("button", { name: "Undo" }));
  expect(field().textContent).toBe("Dec 4, 2026");
  expect(new FormData(document.querySelector("form")!).get("due")).toBe("2026-12-04");
  cleanup();

  const onValueChange = vi.fn();
  render(
    <form>
      <DatePicker name="due" value={new Date(2026, 11, 9)} onValueChange={onValueChange} />
      <button type="reset">Undo</button>
    </form>,
  );
  await user.click(screen.getByRole("button", { name: "Undo" }));
  expect(field().textContent).toBe("Dec 9, 2026");
  expect(onValueChange).not.toHaveBeenCalled();
});

test("the field counts the years as the calendar does, in Thai too", () => {
  render(<DatePicker locale={th} defaultValue={new Date(2026, 11, 10)} />);
  expect(field().textContent).toContain("2026");
});

test.each(["Pacific/Kiritimati", "Pacific/Pago_Pago"])("with the calendar in %s, the field and the form say the day that was picked", async (timeZone) => {
  const user = userEvent.setup();
  render(
    <form>
      <DatePicker name="due" calendar={{ defaultMonth: new Date(2026, 11, 5), timeZone }} />
    </form>,
  );
  await pick(user, "2026-12-10");
  expect(field().textContent).toBe("Dec 10, 2026");
  expect(new FormData(document.querySelector("form")!).get("due")).toBe("2026-12-10");
});

test("a form that saves itself keeps the new date, and sends it again", async () => {
  const user = userEvent.setup();
  const saves: unknown[] = [];
  function Task() {
    const [due, save] = React.useActionState(async (_: Date, data: FormData) => {
      saves.push(data.get("due"));
      return new Date(`${data.get("due")}T00:00`);
    }, new Date(2026, 11, 1));
    return (
      <form action={save}>
        <DatePicker name="due" defaultValue={due} calendar={december} />
        <button>Save</button>
      </form>
    );
  }
  render(<Task />);
  await pick(user, "2026-12-10");
  await user.click(screen.getByRole("button", { name: "Save" }));
  await waitFor(() => expect(saves).toHaveLength(1));
  await act(() => new Promise<void>((done) => setTimeout(done, 20)));
  expect(field().textContent).toBe("Dec 10, 2026");
  await user.click(screen.getByRole("button", { name: "Save" }));
  await waitFor(() => expect(saves).toEqual(["2026-12-10", "2026-12-10"]));
});

test("opens on the month of the date in it, also when the calendar has a month to start on", async () => {
  const user = userEvent.setup();
  render(<DatePicker defaultValue={new Date(2026, 5, 9)} calendar={december} />);
  await user.click(field());
  expect(await screen.findByRole("grid", { name: /June 2026/ })).toBeTruthy();
});

test("the required example says what is missing when you save with no date", async () => {
  const user = userEvent.setup();
  render(<RequiredDate />);
  await user.click(screen.getByRole("button", { name: "Save task" }));
  expect(screen.getByText("Pick a due date before you save.")).toBeTruthy();
  expect(field().getAttribute("aria-invalid")).toBe("true");
});

test("a page of fields makes one date format for each language", () => {
  const made = vi.spyOn(Intl, "DateTimeFormat");
  const day = new Date(2026, 6, 4);
  const page = (
    <>
      {[1, 2, 3].map((n) => (
        <DatePicker key={n} value={day} locale={de} calendar={{ timeZone: "Europe/Vienna" }} />
      ))}
      <DatePicker value={day} />
    </>
  );
  const { rerender } = render(page);
  rerender(page);
  expect(made.mock.calls.filter(([language]) => language === "de")).toHaveLength(1);
  expect([...document.querySelectorAll("[data-slot=date-picker]")].map((el) => el.textContent)).toEqual([...Array(3).fill("04.07.2026"), "Jul 4, 2026"]);
  made.mockRestore();
});
