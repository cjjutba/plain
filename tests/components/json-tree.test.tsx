import { useState } from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { JsonTree, jsonPaths, jsonText } from "@/components/ui/json-tree";

const order = { id: "ord_1", paid: true, items: [{ name: "Mug", count: 2 }, { name: "Bowl", count: 1 }], note: null };

const row = (name: RegExp) => screen.getByRole("treeitem", { name });
const focused = () => document.activeElement?.textContent;

describe("JsonTree", () => {
  it("shows the first level and folds the rest with a count", () => {
    render(<JsonTree value={order} />);
    expect(row(/^paid/).textContent).toContain("true");
    expect(row(/^items/).getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("treeitem", { name: /Mug/ })).toBeNull();
    fireEvent.click(row(/^items/));
    expect(row(/^items/).getAttribute("aria-expanded")).toBe("true");
  });

  it("is one tab stop that the arrows move in, open and close", async () => {
    render(<JsonTree value={order} copy={false} />);
    await userEvent.tab();
    expect(document.activeElement?.getAttribute("role")).toBe("treeitem");
    await userEvent.keyboard("{Home}{ArrowDown}{ArrowDown}{ArrowDown}");
    expect(focused()).toMatch(/items/);
    await userEvent.keyboard("{ArrowRight}");
    expect(row(/^items/).getAttribute("aria-expanded")).toBe("true");
    await userEvent.keyboard("{ArrowDown}{ArrowLeft}");
    expect(document.activeElement).toBe(row(/^items/));
    await userEvent.keyboard("{ArrowLeft}");
    expect(row(/^items/).getAttribute("aria-expanded")).toBe("false");
    expect(screen.getAllByRole("treeitem").filter((item) => item.tabIndex === 0)).toHaveLength(1);
  });

  it("says which value was picked, by its path", async () => {
    const onSelectedChange = vi.fn();
    render(<JsonTree value={{ "content-type": "text/html", list: [{ a: 1 }] }} defaultOpen onSelectedChange={onSelectedChange} />);
    fireEvent.click(row(/^content-type/));
    expect(onSelectedChange.mock.calls[0]![0]).toBe('$["content-type"]');
    fireEvent.click(row(/^a/));
    expect(onSelectedChange.mock.calls[1]![0]).toBe("$.list[0].a");
  });

  it("opens what matches a search and steps through it", async () => {
    render(<JsonTree value={order} search />);
    const search = screen.getByRole("search");
    await userEvent.type(within(search).getByRole("textbox"), "count");
    expect(row(/Bowl/)).toBeTruthy();
    expect(document.querySelector("mark")?.textContent).toBe("count");
    expect(search.textContent).toContain("1 of 2");
    await userEvent.click(within(search).getByRole("button", { name: "Next match" }));
    expect(search.textContent).toContain("2 of 2");
    await userEvent.click(within(search).getByRole("button", { name: "Next match" }));
    expect(search.textContent).toContain("1 of 2");
  });

  it("marks what differs from the older value", () => {
    render(<JsonTree value={{ a: 1, b: 2, c: 3 }} compare={{ a: 1, b: 5, d: 4 }} />);
    const changes = Array.from(document.querySelectorAll("[data-change]"), (item) => [item.getAttribute("data-change"), item.textContent]);
    expect(changes.map(([kind]) => kind).sort()).toEqual(["added", "changed", "inside", "removed"]);
    expect(row(/^Changed/).textContent).toContain("5");
  });

  it("leaves out what is the same, and says when nothing differs", () => {
    const { rerender } = render(<JsonTree value={{ a: 1, b: 2 }} compare={{ a: 1, b: 5 }} changesOnly />);
    expect(screen.queryByRole("treeitem", { name: /^a/ })).toBeNull();
    rerender(<JsonTree value={{ a: 1 }} compare={{ a: 1 }} changesOnly />);
    expect(screen.getByText("No differences.")).toBeTruthy();
  });

  it("links only http addresses", () => {
    render(<JsonTree value={{ good: "https://example.com/a", bad: "javascript:alert(1)" }} />);
    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(["https://example.com/a"]);
  });

  it("holds a value that holds itself, and odd kinds of value", () => {
    const loop: Record<string, unknown> = { big: BigInt(12), when: new Date("2026-12-24T00:00:00Z"), none: undefined, map: new Map([["k", 1]]) };
    loop.self = loop;
    render(<JsonTree value={loop} defaultOpen />);
    expect(row(/^self/)).toBeTruthy();
    expect(row(/^big/).textContent).toContain("12");
    expect(() => jsonText(loop)).not.toThrow();
  });

  it("copies a value and its path", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<JsonTree value={order} selected="$.items" />);
    const at = row(/^items/);
    await user.click(at.querySelector<HTMLElement>("[data-act=copy-path]")!);
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("$.items"));
    await user.click(at.querySelector<HTMLElement>("[data-act=copy-value]")!);
    await waitFor(() => expect(JSON.parse(writeText.mock.calls[1]![0])).toEqual(order.items));
  });

  it("draws only the rows in view of a long list", () => {
    render(<JsonTree value={Array.from({ length: 10_000 }, (_, id) => ({ id }))} />);
    expect(screen.getAllByRole("treeitem").length).toBeLessThan(120);
  });

  it("can be controlled", () => {
    function Page() {
      const [open, setOpen] = useState<string[]>(["$"]);
      return (
        <>
          <button onClick={() => setOpen(jsonPaths(order))}>Open all of it</button>
          <JsonTree value={order} expanded={open} onExpandedChange={setOpen} />
        </>
      );
    }
    render(<Page />);
    fireEvent.click(row(/^items/));
    expect(row(/^items/).getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(screen.getByText("Open all of it"));
    expect(row(/Bowl/)).toBeTruthy();
  });

  it("does not count a match that the list of changes leaves out", async () => {
    render(<JsonTree value={{ name: "same", other: { name: "old" } }} compare={{ name: "same", other: { name: "new" } }} changesOnly search defaultQuery="name" />);
    expect(await screen.findByText(/1 of 1/)).toBeTruthy();
  });
});
