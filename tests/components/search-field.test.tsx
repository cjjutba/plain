import { createRef, useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { SearchField } from "@/components/ui/search-field";

const input = () => screen.getByRole<HTMLInputElement>("searchbox");

describe("SearchField", () => {
  it("clears and keeps focus when given a ref", async () => {
    const ref = createRef<HTMLInputElement>();
    render(<SearchField aria-label="Search" ref={ref} defaultValue="abc" />);
    await userEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(input().value).toBe("");
    expect(document.activeElement).toBe(input());
    expect(ref.current).toBe(input());
  });

  it("clears with value and onChange, by the button and by Escape", async () => {
    function Controlled() {
      const [query, setQuery] = useState("abc");
      return <SearchField aria-label="Search" value={query} onChange={(event) => setQuery(event.target.value)} />;
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole("button"));
    expect(input().value).toBe("");
    await userEvent.type(input(), "de{Escape}");
    expect(input().value).toBe("");
  });

  it("tells onValueChange once per change", async () => {
    const onValueChange = vi.fn();
    render(<SearchField aria-label="Search" defaultValue="a" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button"));
    expect(onValueChange.mock.calls).toEqual([[""]]);
  });

  it("runs the caller's onKeyDown first and honours a prevented key", async () => {
    render(<SearchField aria-label="Search" defaultValue="abc" onKeyDown={(event) => event.preventDefault()} />);
    fireEvent.keyDown(input(), { key: "Escape" });
    expect(input().value).toBe("abc");
  });

  it("does not clear on the Escape that cancels a composed word", () => {
    render(<SearchField aria-label="Search" defaultValue="abc" />);
    fireEvent.keyDown(input(), { key: "Escape", isComposing: true });
    expect(input().value).toBe("abc");
  });

  it("cannot be cleared while disabled or read only", () => {
    const { rerender } = render(<SearchField aria-label="Search" defaultValue="abc" readOnly />);
    expect(screen.queryByRole("button")).toBeNull();
    fireEvent.keyDown(input(), { key: "Escape" });
    expect(input().value).toBe("abc");
    rerender(<SearchField aria-label="Search" defaultValue="abc" disabled />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("names the clear button in the words it is given", () => {
    render(<SearchField aria-label="Search" defaultValue="abc" clearLabel="Borrar" />);
    expect(screen.getByRole("button", { name: "Borrar" })).toBeTruthy();
  });
});
