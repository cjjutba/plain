import { createRef } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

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

/* A tree with more rows than it draws at once. The observer is ours, so a test says what is near the window. */
describe("a long TreeView", () => {
  const many = (count: number, tag = "file"): TreeNode[] =>
    Array.from({ length: count }, (_, at) => ({ id: `${tag}-${at}`, label: `${tag} ${at}` }));
  const long = many(1000);
  const drawn = () => screen.getAllByRole("treeitem");
  const gaps = () => [...document.querySelectorAll<HTMLElement>("[data-slot=tree-view-gap]")];
  const labels = () => drawn().map((element) => element.textContent);

  let watching: { tell: IntersectionObserverCallback; targets: Set<Element> }[] = [];
  /* What the browser reports when only these elements are near the window. */
  const look = (near: Element[]) =>
    act(() => {
      const last = watching.at(-1)!;
      last.tell(
        [...last.targets].map((target) => ({ target, isIntersecting: near.includes(target) }) as IntersectionObserverEntry),
        {} as IntersectionObserver,
      );
    });

  beforeEach(() => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        own;
        constructor(tell: IntersectionObserverCallback) {
          this.own = { tell, targets: new Set<Element>() };
          watching.push(this.own);
        }
        observe(element: Element) {
          this.own.targets.add(element);
        }
        disconnect() {
          watching = watching.filter((one) => one !== this.own);
        }
      },
    );
  });
  const stub = globalThis.IntersectionObserver;
  afterEach(() => {
    watching = [];
    vi.stubGlobal("IntersectionObserver", stub);
  });

  it("draws every row up to 200, with nothing else in the list", () => {
    render(<TreeView aria-label="Files" items={many(200)} />);
    expect(drawn()).toHaveLength(200);
    expect(screen.getByRole("tree").children).toHaveLength(200);
    expect(watching).toHaveLength(0);
  });

  it("draws the first rows of a longer one, and keeps the room and the count of the rest", () => {
    render(<TreeView aria-label="Files" items={long} />);
    expect(drawn()).toHaveLength(40);
    expect(gaps().reduce((sum, gap) => sum + Number(gap.dataset.rows), 40)).toBe(1000);
    expect(drawn()[39]!.getAttribute("aria-posinset")).toBe("40");
    expect(drawn()[39]!.getAttribute("aria-setsize")).toBe("1000");
  });

  it("draws what comes near the window and lets go of what left it", () => {
    render(<TreeView aria-label="Files" items={long} defaultSelected="file-999" />);
    look([gaps()[9]!]);
    /* Rows 400 to 439 came near. The last ones stay for the selected row. The first ones are gone. */
    expect(labels()).toEqual([...many(440).slice(400), ...long.slice(960)].map((node) => node.label));
    /* The chunk beside the one in view stays, so it can't come and go at the edge. */
    look([gaps()[10]!]);
    expect(labels().slice(0, 80)).toEqual(long.slice(400, 480).map((node) => node.label));
    /* Hidden, nothing is near. It keeps what it had. */
    look([]);
    expect(drawn()).toHaveLength(120);
  });

  it("goes to a row that is not drawn yet with End, Home, a letter and the arrows", async () => {
    render(<TreeView aria-label="Files" items={[...long, { id: "z", label: "zebra" }, ...many(300, "more")]} />);
    row("file 0").focus();
    await userEvent.keyboard("{End}");
    expect(document.activeElement).toBe(row("more 299"));
    await userEvent.keyboard("{Home}");
    expect(document.activeElement).toBe(row("file 0"));
    await userEvent.keyboard("z");
    expect(document.activeElement).toBe(row("zebra"));
    for (let at = 999; at > 955; at--) await userEvent.keyboard("{ArrowUp}");
    expect(document.activeElement).toBe(row("file 956"));
    expect(drawn().filter((element) => element.tabIndex === 0)).toEqual([row("file 956")]);
  });

  it("draws a row selected from outside, and keeps it when the focus goes on", async () => {
    const { rerender } = render(<TreeView aria-label="Files" items={long} selected="file-1" />);
    rerender(<TreeView aria-label="Files" items={long} selected="file-700" />);
    expect(row("file 700").tabIndex).toBe(0);
    row("file 700").focus();
    await userEvent.keyboard("{Home}");
    expect(row("file 700").getAttribute("aria-selected")).toBe("true");
  });

  it("keeps the focused element when a branch makes the tree long, and when rows load above it", async () => {
    const branch = [{ id: "all", label: "all", children: long }];
    const { rerender } = render(<TreeView aria-label="Files" items={branch} />);
    const element = row("all");
    element.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(gaps().length).toBeGreaterThan(0);
    expect(document.activeElement).toBe(element);
    rerender(<TreeView aria-label="Files" items={[...many(130, "new"), ...branch]} />);
    expect(document.activeElement).toBe(element);
    expect(element.isConnected).toBe(true);
  });

  it("does not drop rows in again when scrolling brings them back", () => {
    vi.useFakeTimers();
    render(<TreeView aria-label="Files" items={[{ id: "all", label: "all", children: long }]} />);
    fireEvent.click(row("all"));
    expect(row("file 3").className).toContain("animate-in");
    act(() => vi.advanceTimersByTime(1000));
    look([gaps()[3]!]);
    expect(document.querySelectorAll(".animate-in")).toHaveLength(0);
    vi.useRealTimers();
  });

  it("draws every row before the browser's own find opens, and lets go of them at the next key", () => {
    render(<TreeView aria-label="Files" items={long} />);
    fireEvent.keyDown(document.body, { key: "f", ctrlKey: true });
    expect(drawn()).toHaveLength(1000);
    /* What find scrolled to stays, so a press on it still lands. */
    const found = row("file 500");
    look([found]);
    fireEvent.keyDown(document.body, { key: "Control" });
    expect(drawn()).toHaveLength(1000);
    fireEvent.pointerDown(found);
    expect(drawn().length).toBeLessThan(200);
    expect(row("file 500")).toBe(found);
  });

  it("leaves room for rows that the app made higher", () => {
    render(<><style>{"[role=treeitem] { height: 48px } [data-rows] { height: 100px !important }"}</style><TreeView aria-label="Files" items={long} /></>);
    look([drawn()[0]!]);
    /* 40 rows of 48, with 1 between them. */
    expect(gaps()[0]!.style.height).toBe("calc(1959px)");
  });

  it("draws every row to print, and with no IntersectionObserver", () => {
    const { unmount } = render(<TreeView aria-label="Files" items={long} />);
    fireEvent(window, new Event("beforeprint"));
    expect(drawn()).toHaveLength(1000);
    fireEvent(window, new Event("afterprint"));
    expect(drawn()).toHaveLength(40);
    unmount();
    vi.stubGlobal("IntersectionObserver", undefined);
    render(<TreeView aria-label="Files" items={long} />);
    expect(drawn()).toHaveLength(1000);
  });
});
