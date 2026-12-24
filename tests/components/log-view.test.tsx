import { Activity, useState } from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { LogView, type LogGroup, type LogLine } from "@/components/ui/log-view";

const lines: LogLine[] = [
  { id: "a", text: "Install", time: 0, source: "build" },
  { id: "b", text: "warn old package", level: "warn", source: "build" },
  { id: "c", text: "Test one", source: "test" },
  { id: "d", text: "Test two failed", level: "error", source: "test" },
];
const many = (count: number): LogLine[] => Array.from({ length: count }, (_, i) => ({ id: `n${i}`, text: `line ${i}` }));

const log = () => screen.getByRole("grid");
const at = () => document.getElementById(log().getAttribute("aria-activedescendant") ?? "")?.dataset.row;
const picked = () => screen.queryAllByRole("row", { selected: true }).map((row) => row.dataset.row);

describe("LogView", () => {
  it("is one tab stop that the arrows move in", async () => {
    render(<LogView lines={lines} aria-label="Build log" />);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("grid", { name: "Build log" }));
    expect(at()).toBe("l:a");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(at()).toBe("l:c");
    await userEvent.keyboard("{End}{ArrowDown}");
    expect(at()).toBe("l:d");
    await userEvent.keyboard("{Home}");
    expect(at()).toBe("l:a");
  });

  it("picks one line, then a range, and drops the pick on Escape", async () => {
    const onSelectedChange = vi.fn();
    render(<LogView lines={lines} onSelectedChange={onSelectedChange} />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(picked()).toEqual(["l:b"]);
    await userEvent.keyboard("{Shift>}{ArrowDown}{ArrowDown}{/Shift}");
    expect(picked()).toEqual(["l:b", "l:c", "l:d"]);
    expect(onSelectedChange).toHaveBeenLastCalledWith({ from: "b", to: "d" }, lines.slice(1));
    await userEvent.keyboard("{Escape}");
    expect(picked()).toEqual([]);
  });

  it("picks with a click, and a range with Shift", () => {
    render(<LogView lines={lines} />);
    fireEvent.click(screen.getByText("Install"));
    fireEvent.click(screen.getByText("Test one"), { shiftKey: true });
    expect(picked()).toEqual(["l:a", "l:b", "l:c"]);
  });

  it("folds a group and says how many lines it holds", async () => {
    const groups: LogGroup[] = [{ id: "g", title: "Run tests", state: "error", duration: "4s" }];
    render(<LogView lines={lines.map((line) => ({ ...line, group: "g" }))} groups={groups} />);
    const title = screen.getByRole("row", { name: /Run tests/ });
    expect(title.textContent).toContain("Failed");
    expect(title.textContent).toContain("4 lines");
    expect(title.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(title);
    expect(title.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Install")).toBeNull();
    screen.getByRole("treegrid").focus();
    await userEvent.keyboard("{Home}{ArrowRight}");
    expect(screen.getByText("Install")).toBeTruthy();
  });

  it("marks what is searched for and steps through it", async () => {
    const onMatchesChange = vi.fn();
    render(<LogView lines={lines} searchable onMatchesChange={onMatchesChange} />);
    const field = screen.getByRole("searchbox", { name: "Find in log" });
    await userEvent.type(field, "test");
    expect(onMatchesChange).toHaveBeenLastCalledWith(2);
    expect(screen.getByText("1 of 2")).toBeTruthy();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByText("2 of 2")).toBeTruthy();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByText("1 of 2")).toBeTruthy();
    await userEvent.keyboard("{Escape}");
    expect((field as HTMLInputElement).value).toBe("");
  });

  it("opens the folded group a match is in", () => {
    render(<LogView lines={lines.map((line) => ({ ...line, group: "g" }))} groups={[{ id: "g", title: "Tests", defaultOpen: false }]} query="failed" />);
    expect(screen.getByRole("row", { name: /Tests/ }).getAttribute("aria-expanded")).toBe("true");
  });

  it("reads colour codes and drops every other escape", () => {
    render(<LogView lines={[{ id: "x", text: "\u001b[31mred\u001b[0m plain\u001b]8;;http://bad.example\u0007\u001b[2K <b>not bold</b>" }]} />);
    const text = within(screen.getByRole("row")).getByText(/plain/);
    expect(text.textContent).toBe("red plain <b>not bold</b>");
    expect(screen.getByText("red").style.color).toContain("--log-ansi-red");
    expect(document.querySelector("b")).toBeNull();
  });

  it("copies the picked lines", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<LogView lines={lines} />);
    await user.tab();
    await user.keyboard("{Enter}{Shift>}{ArrowDown}{/Shift}{Control>}c{/Control}");
    await waitFor(() => expect(writeText).toHaveBeenCalled());
    expect(writeText.mock.calls[0]![0]).toContain("Install");
    expect(writeText.mock.calls[0]![0]).toContain("warn old package");
    expect(await screen.findByText("Copied 2 lines")).toBeTruthy();
  });

  it("draws only the rows in view of a long log, and says how many there are", () => {
    render(<LogView lines={many(10_000)} />);
    expect(log().getAttribute("aria-rowcount")).toBe("10000");
    expect(screen.getAllByRole("row").length).toBeLessThan(80);
  });

  it("stops following when the reader moves up, and starts again at the end", async () => {
    const onFollowChange = vi.fn();
    render(<LogView lines={many(200)} defaultFollow onFollowChange={onFollowChange} />);
    expect(screen.getByText("line 199")).toBeTruthy();
    await userEvent.tab();
    await userEvent.keyboard("{ArrowUp}");
    expect(onFollowChange).toHaveBeenLastCalledWith(false);
    await userEvent.keyboard("{End}");
    expect(onFollowChange).toHaveBeenLastCalledWith(true);
  });

  it("runs the caller's handlers first and stops when they prevent the event", async () => {
    render(<LogView lines={lines} onKeyDown={(event) => event.key === "ArrowDown" && event.preventDefault()} onClick={(event) => event.preventDefault()} />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    expect(at()).toBe("l:a");
    fireEvent.click(screen.getByText("Test one"));
    expect(picked()).toEqual([]);
  });

  it("says so when it is empty or waiting", () => {
    const { rerender } = render(<LogView lines={[]} />);
    expect(screen.getByText("No lines yet.")).toBeTruthy();
    rerender(<LogView lines={[]} waiting />);
    expect(screen.getByText("Waiting for output")).toBeTruthy();
  });

  it("asks once to open the group of a line, and lets openGroups fold it again", async () => {
    const asked = vi.fn();
    const groups: LogGroup[] = [{ id: "g", title: "Tests" }];
    const grouped = lines.map((line) => ({ ...line, group: "g" }));
    function Page() {
      const [open, setOpen] = useState<string[]>([]);
      return (
        <>
          <button onClick={() => setOpen([])}>Fold all</button>
          <LogView lines={grouped} groups={groups} revealLine="c" openGroups={open} onOpenGroupsChange={(next) => (asked(next), setOpen(next))} />
        </>
      );
    }
    render(<Page />);
    expect(asked).toHaveBeenCalledTimes(1);
    expect(document.querySelector('[data-row="l:c"]')).toBeTruthy();
    await userEvent.click(screen.getByText("Fold all"));
    expect(asked).toHaveBeenCalledTimes(1);
    expect(document.querySelector('[data-row="l:c"]')).toBeNull();
  });

  it("can be controlled", async () => {
    function Page() {
      const [selected, setSelected] = useState<{ from: string; to: string } | null>({ from: "c", to: "c" });
      return (
        <>
          <button onClick={() => setSelected({ from: "a", to: "b" })}>Pick two</button>
          <LogView lines={lines} selected={selected} onSelectedChange={setSelected} />
        </>
      );
    }
    render(<Page />);
    expect(picked()).toEqual(["l:c"]);
    await userEvent.click(screen.getByText("Pick two"));
    expect(picked()).toEqual(["l:a", "l:b"]);
  });

  it("ignores a scroll that arrives after its page is put away", () => {
    const thrown = vi.fn((event: ErrorEvent) => event.preventDefault());
    window.addEventListener("error", thrown);
    const view = (mode: "visible" | "hidden") => (
      <Activity mode={mode}>
        <LogView lines={many(50)} aria-label="Build log" />
      </Activity>
    );
    const { rerender } = render(view("visible"));
    const box = log();
    rerender(view("hidden"));
    fireEvent.scroll(box);
    window.removeEventListener("error", thrown);
    expect(thrown).not.toHaveBeenCalled();
  });
});
