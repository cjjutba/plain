import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { TreeView, type TreeNode } from "@/components/ui/tree-view";

const items: TreeNode[] = [
  { id: "app", label: "app", children: [{ id: "ui", label: "ui", children: [{ id: "button", label: "button.tsx" }] }] },
  { id: "readme", label: "readme.md" },
  { id: "licence", label: "licence" },
];
const twins: TreeNode[] = [{ id: "src", label: "src", children: [{ id: "a", label: "a.ts" }, { id: "b", label: "b.ts" }] }];

const row = (name: string) => screen.getByRole("treeitem", { name });

describe("TreeView", () => {
  it("keeps the arrow keys when given a ref", async () => {
    const ref = createRef<HTMLUListElement>();
    render(<TreeView aria-label="Files" items={items} ref={ref} />);
    row("app").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(row("readme.md"));
    expect(ref.current).toBe(screen.getByRole("tree"));
  });

  it("runs the caller's handlers first and stops when they prevent the event", async () => {
    const onKeyDown = vi.fn((event: React.KeyboardEvent) => event.key === "ArrowDown" && event.preventDefault());
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    render(<TreeView aria-label="Files" items={items} onKeyDown={onKeyDown} onClick={onClick} />);
    await userEvent.click(row("app"));
    expect(row("app").getAttribute("aria-expanded")).toBe("false");
    await userEvent.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(row("app"));
    await userEvent.keyboard("{ArrowRight}");
    expect(row("app").getAttribute("aria-expanded")).toBe("true");
  });

  it("opens the branches around the selected item, at first and when it changes", async () => {
    const { rerender } = render(<TreeView aria-label="Files" items={items} selected="button" />);
    expect(row("button.tsx").getAttribute("aria-selected")).toBe("true");
    expect(row("button.tsx").tabIndex).toBe(0);
    await userEvent.click(row("app"));
    expect(screen.queryByRole("treeitem", { name: "button.tsx" })).toBeNull();
    rerender(<TreeView aria-label="Files" items={items} selected="readme" />);
    expect(row("readme.md").tabIndex).toBe(0);
    rerender(<TreeView aria-label="Files" items={items} selected="button" />);
    expect(row("button.tsx").tabIndex).toBe(0);
  });

  it("opens them for items that load later", () => {
    const { rerender } = render(<TreeView aria-label="Files" items={[]} defaultSelected="button" />);
    rerender(<TreeView aria-label="Files" items={items} defaultSelected="button" />);
    expect(row("button.tsx").tabIndex).toBe(0);
  });

  it("can be controlled", async () => {
    const onExpandedChange = vi.fn();
    const { rerender } = render(
      <TreeView aria-label="Files" items={items} expanded={[]} onExpandedChange={onExpandedChange} />,
    );
    await userEvent.click(row("app"));
    expect(onExpandedChange).toHaveBeenLastCalledWith(["app"]);
    expect(row("app").getAttribute("aria-expanded")).toBe("false");
    rerender(<TreeView aria-label="Files" items={items} expanded={["app"]} onExpandedChange={onExpandedChange} />);
    expect(row("ui")).toBeTruthy();
    await userEvent.click(row("app"));
    expect(onExpandedChange).toHaveBeenLastCalledWith([]);
  });

  it("leaves browser shortcuts alone", () => {
    render(<TreeView aria-label="Files" items={items} defaultExpanded={["app"]} />);
    /* fireEvent answers false when the event was prevented. */
    expect(fireEvent.keyDown(row("app"), { key: "ArrowLeft", altKey: true })).toBe(true);
    expect(row("app").getAttribute("aria-expanded")).toBe("true");
    expect(fireEvent.keyDown(row("app"), { key: "ArrowLeft" })).toBe(false);
    expect(row("app").getAttribute("aria-expanded")).toBe("false");
  });

  it("goes to the next row that starts with a letter", async () => {
    render(<TreeView aria-label="Files" items={items} />);
    row("app").focus();
    await userEvent.keyboard("l");
    expect(document.activeElement).toBe(row("licence"));
    await userEvent.keyboard("a");
    expect(document.activeElement).toBe(row("app"));
  });

  it("opens a branch you closed when another item in it is selected", async () => {
    const { rerender } = render(<TreeView aria-label="Files" items={twins} selected="a" />);
    await userEvent.click(row("src"));
    expect(screen.queryByRole("treeitem", { name: "a.ts" })).toBeNull();
    rerender(<TreeView aria-label="Files" items={[...twins]} selected="a" />);
    expect(screen.queryByRole("treeitem", { name: "a.ts" })).toBeNull();
    rerender(<TreeView aria-label="Files" items={twins} selected="b" />);
    expect(row("b.ts").getAttribute("aria-selected")).toBe("true");
  });
});
