import { createRef } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { TagInput } from "@/components/ui/tag-input";

const input = () => screen.getByRole<HTMLInputElement>("textbox");
const tags = () => [...document.querySelectorAll('[data-slot="tag-input-tag"]')].map((tag) => tag.textContent);

describe("TagInput", () => {
  it("adds on Enter and does not submit, with the caller's own ref and handlers", async () => {
    const submit = vi.fn((event: React.FormEvent) => event.preventDefault());
    const onKeyDown = vi.fn();
    const onBlur = vi.fn();
    const ref = createRef<HTMLInputElement>();
    render(
      <form onSubmit={submit}>
        <TagInput aria-label="Labels" ref={ref} onKeyDown={onKeyDown} onBlur={onBlur} />
        <button>Save</button>
      </form>,
    );
    await userEvent.type(input(), "design{Enter}billing");
    expect(tags()).toEqual(["design"]);
    await userEvent.tab();
    expect(tags()).toEqual(["design", "billing"]);
    expect(submit).not.toHaveBeenCalled();
    expect(onKeyDown).toHaveBeenCalled();
    expect(onBlur).toHaveBeenCalledOnce();
    expect(ref.current).toBe(input());
  });

  it("leaves a prevented key alone", async () => {
    render(<TagInput aria-label="Labels" onKeyDown={(event) => event.preventDefault()} />);
    await userEvent.type(input(), "design");
    fireEvent.keyDown(input(), { key: "Enter" });
    expect(tags()).toEqual([]);
  });

  it("posts its tags, needs one when required, and resets with the form", async () => {
    render(
      <form>
        <TagInput aria-label="Labels" name="label" required />
      </form>,
    );
    const form = document.querySelector("form")!;
    expect(form.checkValidity()).toBe(false);
    await userEvent.type(input(), "design,billing,");
    expect(new FormData(form).getAll("label")).toEqual(["design", "billing"]);
    expect(form.checkValidity()).toBe(true);
    fireEvent.reset(form);
    await act(async () => {});
    expect(tags()).toEqual([]);
  });

  it("waits for a word that is still being composed", async () => {
    render(<TagInput aria-label="Labels" />);
    fireEvent.change(input(), { target: { value: "にほ" } });
    fireEvent.keyDown(input(), { key: "Enter", isComposing: true });
    fireEvent.keyDown(input(), { key: "Enter", keyCode: 229 });
    expect(tags()).toEqual([]);
    fireEvent.keyDown(input(), { key: "Enter" });
    expect(tags()).toEqual(["にほ"]);
  });

  it("moves focus to the next tag after a removal, then to the input", async () => {
    render(<TagInput aria-label="Labels" defaultValue={["a", "b"]} />);
    await userEvent.click(screen.getByRole("button", { name: "Remove a" }));
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Remove b" }));
    await userEvent.keyboard("{Enter}");
    expect(document.activeElement).toBe(input());
  });

  it("cannot be changed while read only or disabled", async () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<TagInput aria-label="Labels" readOnly value={["a"]} onValueChange={onValueChange} />);
    expect(screen.queryByRole("button")).toBeNull();
    fireEvent.keyDown(input(), { key: "Backspace" });
    rerender(<TagInput aria-label="Labels" disabled value={["a"]} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Remove a" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("keeps the tags while Backspace is held down", () => {
    render(<TagInput aria-label="Labels" defaultValue={["a", "b"]} />);
    fireEvent.keyDown(input(), { key: "Backspace", repeat: true });
    expect(tags()).toEqual(["a", "b"]);
    fireEvent.keyDown(input(), { key: "Backspace" });
    expect(tags()).toEqual(["a"]);
  });

  it("names the remove button in the words it is given", () => {
    render(<TagInput aria-label="Labels" defaultValue={["a"]} removeLabel={(tag) => `Quitar ${tag}`} />);
    expect(screen.getByRole("button", { name: "Quitar a" })).toBeTruthy();
  });
});
