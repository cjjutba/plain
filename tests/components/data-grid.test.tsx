import { useState } from "react";
import { act, createEvent, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { DataGrid, countChanges, findInGrid, type GridChanges, type GridColumn } from "@/components/ui/data-grid";

type Person = { id: string; name: string | null; age: number | null; admin: boolean };

const people: Person[] = [
  { id: "1", name: "Ada", age: 36, admin: true },
  { id: "2", name: "", age: null, admin: false },
  { id: "3", name: null, age: 41, admin: false },
];
const columns: GridColumn<Person>[] = [
  { id: "name", type: "text", nullable: true },
  { id: "age", type: "number", nullable: true },
  { id: "admin", type: "boolean" },
];
const rowId = (person: Person) => person.id;

type Props = Partial<React.ComponentProps<typeof DataGrid<Person>>>;
const show = (props: Props = {}) => render(<DataGrid aria-label="People" columns={columns} rows={people} rowId={rowId} {...props} />);
const cell = (row: number, column: number) => within(screen.getAllByRole("row")[row]!).getAllByRole("gridcell")[column]!;
const go = (row: number, column: number) => fireEvent.pointerDown(cell(row, column), { button: 0, pointerType: "mouse" });

function clipboard(kind: "copy" | "paste" | "cut", text = "", type = "text/plain") {
  const data = new Map([[type, text]]);
  const clipboardData = { getData: (type: string) => data.get(type) ?? "", setData: (type: string, value: string) => void data.set(type, value), types: [type] };
  const event = createEvent[kind](document.activeElement!, { clipboardData });
  Object.defineProperty(event, "clipboardData", { value: clipboardData });
  fireEvent(document.activeElement!, event);
  return data.get("text/plain");
}

describe("DataGrid", () => {
  /* Safari's engine gives the click of a tap the pointer type of a mouse. */
  it("opens a cell on the second tap, whatever the click says it was made by", () => {
    show();
    const tap = () => {
      fireEvent.pointerDown(cell(1, 0), { button: 0, pointerType: "touch" });
      fireEvent(cell(1, 0), new PointerEvent("click", { bubbles: true, pointerType: "mouse" }));
    };
    tap();
    expect(screen.queryByRole("textbox")).toBeNull();
    tap();
    expect(screen.getByRole("textbox")).toBeTruthy();
  });

  it("says its size and tells empty text from no value", () => {
    show();
    const grid = screen.getByRole("grid", { name: "People" });
    expect(grid.getAttribute("aria-rowcount")).toBe("4");
    expect(cell(3, 0).textContent).toMatch(/null/i);
    expect(cell(2, 0).textContent).not.toMatch(/null/i);
  });

  it("types over a cell, saves on Enter and moves down", async () => {
    const onChangesChange = vi.fn();
    const onActiveCellChange = vi.fn();
    show({ onChangesChange, onActiveCellChange, defaultActiveCell: { rowId: "1", columnId: "name" } });
    await userEvent.tab();
    await userEvent.keyboard("Grace{Enter}");
    expect(onChangesChange).toHaveBeenLastCalledWith({ 1: { name: "Grace" } });
    expect(cell(1, 0).textContent).toContain("Grace");
    expect(onActiveCellChange).toHaveBeenLastCalledWith({ rowId: "2", columnId: "name" });
  });

  it("keeps the old value on Escape, and refuses a number that is not one", async () => {
    const onChangesChange = vi.fn();
    show({ onChangesChange, defaultActiveCell: { rowId: "1", columnId: "age" } });
    await userEvent.tab();
    await userEvent.keyboard("12{Escape}");
    expect(onChangesChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    const field = screen.getByRole("textbox");
    await userEvent.clear(field);
    await userEvent.type(field, "abc{Enter}");
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(onChangesChange).not.toHaveBeenCalled();
  });

  it("copies a range and pastes a block", async () => {
    const onChangesChange = vi.fn();
    show({ onChangesChange, defaultActiveCell: { rowId: "1", columnId: "name" } });
    await userEvent.tab();
    await userEvent.keyboard("{Shift>}{ArrowRight}{/Shift}");
    expect(clipboard("copy")).toBe("Ada\t36");
    await userEvent.keyboard("{ArrowLeft}");
    clipboard("paste", "Lin\t20\nMei\t30");
    await waitFor(() => expect(onChangesChange).toHaveBeenLastCalledWith({ 1: { name: "Lin", age: 20 }, 2: { name: "Mei", age: 30 } }));
  });

  it("puts a cell back when saving it fails, and says why", async () => {
    show({ onSave: async () => ({ error: "That name is taken." }), defaultActiveCell: { rowId: "1", columnId: "name" } });
    await userEvent.tab();
    await userEvent.keyboard("Grace{Enter}");
    await waitFor(() => expect(cell(1, 0).textContent).toContain("Ada"));
    expect(await screen.findAllByText(/That name is taken/)).toBeTruthy();
  });

  it("does not change when it is read only or the row is to be deleted", async () => {
    const onChangesChange = vi.fn();
    const { unmount } = show({ readOnly: true, onChangesChange, defaultActiveCell: { rowId: "1", columnId: "name" } });
    await userEvent.tab();
    await userEvent.keyboard("x{Enter}{Delete}");
    expect(onChangesChange).not.toHaveBeenCalled();
    unmount();
    show({ deleted: ["1"], onChangesChange, defaultActiveCell: { rowId: "1", columnId: "name" } });
    await userEvent.tab();
    await userEvent.keyboard("x{Enter}{Delete}");
    expect(onChangesChange).not.toHaveBeenCalled();
  });

  it("ticks rows, and the ones in between with Shift", async () => {
    const onSelectedChange = vi.fn();
    show({ selectable: true, onSelectedChange });
    const ticks = screen.getAllByRole("checkbox");
    fireEvent.click(ticks[1]!);
    expect(onSelectedChange).toHaveBeenLastCalledWith(["1"]);
    fireEvent.click(ticks[3]!, { shiftKey: true });
    expect(onSelectedChange.mock.lastCall![0]).toEqual(["1", "2", "3"]);
  });

  it("goes through ascending, descending and off on a header", () => {
    const onSortChange = vi.fn();
    show({ onSortChange });
    const header = () => screen.getByRole("columnheader", { name: /name/ });
    for (const direction of ["asc", "desc"]) {
      fireEvent.click(within(header()).queryByRole("button", { name: /name/ }) ?? header());
      expect(onSortChange.mock.lastCall![0]).toMatchObject({ columnId: "name", direction });
    }
    fireEvent.click(within(header()).queryByRole("button", { name: /name/ }) ?? header());
    expect(onSortChange.mock.lastCall![0]).toBeNull();
  });

  it("draws only the rows in view of a long table", () => {
    show({ rows: Array.from({ length: 10_000 }, (_, i) => ({ id: String(i), name: `Person ${i}`, age: i, admin: false })) });
    expect(screen.getByRole("grid").getAttribute("aria-rowcount")).toBe("10001");
    expect(screen.getAllByRole("row").length).toBeLessThan(80);
  });

  it("can be controlled, and an undo clears a pending cell", async () => {
    function Page() {
      const [changes, setChanges] = useState<GridChanges>({ 1: { name: "Grace" } });
      return (
        <>
          <p>{countChanges(changes)} waiting</p>
          <DataGrid aria-label="People" columns={columns} rows={people} rowId={rowId} changes={changes} onChangesChange={setChanges} defaultActiveCell={{ rowId: "1", columnId: "name" }} />
        </>
      );
    }
    render(<Page />);
    expect(cell(1, 0).textContent).toContain("Grace");
    await userEvent.tab();
    await userEvent.keyboard("{Alt>}{Backspace}{/Alt}");
    expect(screen.getByText("0 waiting")).toBeTruthy();
    expect(cell(1, 0).textContent).toContain("Ada");
  });

  it("leaves the cells alone when a picture is pasted, and keeps an empty last cell of a copy", async () => {
    const onChangesChange = vi.fn();
    show({ onChangesChange, defaultActiveCell: { rowId: "1", columnId: "name" } });
    await userEvent.tab();
    clipboard("paste", "", "image/png");
    expect(onChangesChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Shift>}{ArrowDown}{/Shift}");
    const text = clipboard("copy")!;
    await userEvent.keyboard("{ArrowDown}{ArrowUp}");
    clipboard("paste", text);
    expect(onChangesChange).toHaveBeenLastCalledWith({ 2: { name: "Ada" }, 3: { name: "" } });
  });

  it("forgets what it could undo when the changes are saved from outside", async () => {
    const seen = vi.fn();
    function Page() {
      const [changes, setChanges] = useState<GridChanges>({});
      return (
        <>
          <button onClick={() => setChanges({})}>Save</button>
          <DataGrid aria-label="People" columns={columns} rows={people} rowId={rowId} changes={changes} onChangesChange={(next) => (seen(next), setChanges({ ...next }))} defaultActiveCell={{ rowId: "1", columnId: "name" }} />
        </>
      );
    }
    render(<Page />);
    act(() => cell(1, 0).focus());
    await userEvent.keyboard("Grace{Enter}{Control>}z{/Control}");
    expect(seen).toHaveBeenLastCalledWith({});
    await userEvent.keyboard("Joan{Enter}");
    await userEvent.click(screen.getByText("Save"));
    seen.mockClear();
    act(() => cell(1, 0).focus());
    await userEvent.keyboard("{Control>}z{/Control}");
    expect(seen).not.toHaveBeenCalled();
  });

  it("offers no undo while a cell is on its way to be saved", async () => {
    show({ onSave: () => new Promise(() => {}), defaultActiveCell: { rowId: "1", columnId: "name" } });
    await userEvent.tab();
    await userEvent.keyboard("Grace{Enter}");
    expect(cell(1, 0).textContent).toContain("Grace");
    expect(screen.queryByRole("button", { name: /undo/i })).toBeNull();
  });

  it("works on the first cell that Tab reaches, with no active cell given", async () => {
    const onChangesChange = vi.fn();
    const onSelectionChange = vi.fn();
    show({ onChangesChange, onSelectionChange });
    await userEvent.tab();
    expect(clipboard("copy")).toBe("Ada");
    await userEvent.keyboard("{Shift>}{ArrowRight}{/Shift}");
    expect(onSelectionChange).toHaveBeenLastCalledWith({ rowIds: ["1"], columnIds: ["name", "age"] });
    await userEvent.keyboard("{Delete}");
    expect(onChangesChange).toHaveBeenLastCalledWith({ 1: { name: null, age: null } });
  });

  it("keeps the newest edit when an earlier save lands first", async () => {
    const land: (() => void)[] = [];
    function Saved() {
      const [rows, setRows] = useState(people);
      return (
        <DataGrid
          aria-label="People"
          columns={columns}
          rows={rows}
          rowId={rowId}
          defaultActiveCell={{ rowId: "1", columnId: "name" }}
          onSave={(edits) =>
            new Promise<void>((done) => {
              land.push(() => {
                /* The server writes names in capitals. */
                setRows((now) => now.map((row) => (row.id === "1" ? { ...row, name: String(edits[0]!.value).toUpperCase() } : row)));
                done();
              });
            })
          }
        />
      );
    }
    render(<Saved />);
    await userEvent.tab();
    await userEvent.keyboard("Grace{Enter}{ArrowUp}Joan{Enter}");
    expect(land).toHaveLength(2);
    await act(async () => land[0]!());
    expect(cell(1, 0).textContent).toContain("Joan");
    await act(async () => land[1]!());
    expect(cell(1, 0).textContent).toContain("JOAN");
  });

  it("shows what the row holds once every save has an answer", async () => {
    const answer: (() => void)[] = [];
    const props: Props = { onSave: () => new Promise<void>((done) => void answer.push(done)), defaultActiveCell: { rowId: "1", columnId: "name" } };
    const { rerender } = show(props);
    await userEvent.tab();
    await userEvent.keyboard("Grace{Enter}{ArrowUp}Joan{Enter}");
    /* The rows get the last value, written another way, before either save answers. */
    const rows = people.map((row) => (row.id === "1" ? { ...row, name: "JOAN" } : row));
    rerender(<DataGrid aria-label="People" columns={columns} rows={rows} rowId={rowId} {...props} />);
    await act(async () => answer[0]!());
    await act(async () => answer[1]!());
    expect(cell(1, 0).textContent).toContain("JOAN");
  });

  it("keeps an edit made after the row moved, until the rows show it", async () => {
    const answer: (() => void)[] = [];
    const props: Props = { onSave: () => new Promise<void>((done) => void answer.push(done)), defaultActiveCell: { rowId: "1", columnId: "name" } };
    const named = (name: string) => people.map((row) => (row.id === "1" ? { ...row, name } : row));
    const { rerender } = show(props);
    await userEvent.tab();
    await userEvent.keyboard("Grace{Enter}{ArrowUp}Joan{Enter}{ArrowUp}");
    rerender(<DataGrid aria-label="People" columns={columns} rows={named("GRACE")} rowId={rowId} {...props} />);
    await userEvent.keyboard("King{Enter}");
    for (const each of answer) await act(async () => each());
    expect(answer).toHaveLength(3);
    expect(cell(1, 0).textContent).toContain("King");
    rerender(<DataGrid aria-label="People" columns={columns} rows={named("KING")} rowId={rowId} {...props} />);
    expect(cell(1, 0).textContent).toContain("KING");
  });

  it("shows the saved value when the server cleans up what was typed", async () => {
    let answer = () => {};
    const props: Props = { onSave: () => new Promise<void>((done) => void (answer = done)), defaultActiveCell: { rowId: "1", columnId: "name" } };
    const { rerender } = show(props);
    await userEvent.tab();
    const again = () => rerender(<DataGrid aria-label="People" columns={columns} rows={people.map((row) => ({ ...row }))} rowId={rowId} {...props} />);
    /* The rows can come before the answer, or after it. */
    await userEvent.keyboard("ada{Enter}{ArrowUp}");
    again();
    expect(cell(1, 0).textContent).toContain("ada");
    await act(async () => answer());
    expect(cell(1, 0).textContent).toContain("Ada");
    await userEvent.keyboard("ada{Enter}{ArrowUp}");
    await act(async () => answer());
    expect(cell(1, 0).textContent).toContain("ada");
    again();
    expect(cell(1, 0).textContent).toContain("Ada");
  });

  it("does not take pending changes back when it is read only", async () => {
    const onChangesChange = vi.fn();
    const props = { onChangesChange, defaultActiveCell: { rowId: "1", columnId: "name" } };
    const { rerender } = show(props);
    await userEvent.tab();
    await userEvent.keyboard("Grace{Enter}{ArrowUp}");
    onChangesChange.mockClear();
    rerender(<DataGrid aria-label="People" columns={columns} rows={people} rowId={rowId} {...props} readOnly />);
    expect(screen.queryByRole("button", { name: /undo/i })).toBeNull();
    await userEvent.keyboard("{Control>}z{/Control}{Alt>}{Backspace}{/Alt}");
    expect(onChangesChange).not.toHaveBeenCalled();
    expect(cell(1, 0).textContent).toContain("Grace");
  });

  it("opens the menu of the cell under a long press", () => {
    vi.useFakeTimers();
    try {
      show();
      const pressed = cell(3, 1);
      fireEvent.pointerDown(pressed, { button: 0, pointerType: "touch" });
      act(() => vi.advanceTimersByTime(800));
      expect(screen.getByRole("menu")).toBeTruthy();
      expect(pressed.tabIndex).toBe(0);
    } finally {
      vi.useRealTimers();
    }
  });

  it("finds a text in the rows and in what is pending", () => {
    expect(findInGrid(people, columns, rowId, "ada", {})).toEqual([{ rowId: "1", columnId: "name" }]);
    expect(findInGrid(people, columns, rowId, "zed", { 2: { name: "Zed" } })).toEqual([{ rowId: "2", columnId: "name" }]);
  });

  it("moves with a press", () => {
    const onActiveCellChange = vi.fn();
    show({ onActiveCellChange });
    go(2, 1);
    expect(onActiveCellChange).toHaveBeenLastCalledWith({ rowId: "2", columnId: "age" });
  });

  describe("a list of choices", () => {
    type Plan = { id: string; plan: string };
    const plans: GridColumn<Plan>[] = [{ id: "plan", type: "enum", options: ["Free", "Team", "Scale"] }];
    const open = async (plan: string, keys = "{Enter}") => {
      const onChangesChange = vi.fn();
      render(<DataGrid<Plan> aria-label="Plans" columns={plans} rows={[{ id: "1", plan }]} rowId={(row) => row.id} onChangesChange={onChangesChange} defaultActiveCell={{ rowId: "1", columnId: "plan" }} />);
      await userEvent.tab();
      await userEvent.keyboard(keys);
      return onChangesChange;
    };

    it("does not save a choice that was only pointed at", async () => {
      const onChangesChange = await open("Free");
      fireEvent.pointerEnter(screen.getByRole("option", { name: "Scale" }));
      fireEvent.blur(screen.getByRole("listbox"));
      expect(screen.queryByRole("listbox")).toBeNull();
      expect(onChangesChange).not.toHaveBeenCalled();
    });

    it("saves the choice that the keys picked when it is left", async () => {
      const onChangesChange = await open("Free", "{Enter}{ArrowDown}");
      fireEvent.blur(screen.getByRole("listbox"));
      expect(onChangesChange).toHaveBeenLastCalledWith({ 1: { plan: "Team" } });
    });

    it("keeps a value that is not one of the choices", async () => {
      const onChangesChange = await open("Legacy");
      expect(screen.getAllByRole("option").some((option) => option.getAttribute("aria-selected") === "true")).toBe(false);
      await userEvent.keyboard("{Enter}");
      expect(onChangesChange).not.toHaveBeenCalled();
    });
  });

  it("counts, clears and deletes only the picked rows that are on show", async () => {
    const onSelectedChange = vi.fn();
    const onDeleteRows = vi.fn();
    show({ selectable: true, selected: ["7", "8", "9"], onSelectedChange, onDeleteRows, defaultActiveCell: { rowId: "2", columnId: "name" } });
    const all = screen.getByRole("checkbox", { name: /all/i });
    expect(all.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(all);
    expect(onSelectedChange).toHaveBeenLastCalledWith(["7", "8", "9", "1", "2", "3"]);
    screen.getAllByRole("row")[0]!.querySelector<HTMLElement>("[tabindex='0']")!.focus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Delete}");
    expect(onDeleteRows).toHaveBeenLastCalledWith(["2"]);
  });
});
