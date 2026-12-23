/* What the fields with parts of their own owe a form around them: refs, a reset, and a disabled fieldset. */
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { compile } from "tailwindcss";
import { describe, expect, it, vi } from "vitest";

import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { FieldSet } from "@/components/ui/field";
import { FileUpload } from "@/components/ui/file-upload";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { SearchField } from "@/components/ui/search-field";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TagInput } from "@/components/ui/tag-input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { TreeView } from "@/components/ui/tree-view";

const pdf = new File(["x"], "cv.pdf", { type: "application/pdf" });
const png = new File(["x"], "face.png", { type: "image/png" });
const search = () => screen.getByRole<HTMLInputElement>("searchbox");
const tags = () => [...document.querySelectorAll('[data-slot="tag-input-tag"]')].map((tag) => tag.textContent);
const files = () => [...document.querySelectorAll('[data-slot="file-upload-list"] li .truncate')].map((name) => name.textContent);
/* A form action resets the form a moment after it is done. */
const settle = () => act(() => new Promise<void>((done) => setTimeout(done, 20)));

describe("your ref", () => {
  type Draw = (ref: React.Ref<never>) => React.ReactNode;
  const parts: [string, Draw][] = [
    ["SearchField", (ref) => <SearchField ref={ref} />],
    ["TagInput", (ref) => <TagInput ref={ref} />],
    ["FileUpload", (ref) => <FileUpload ref={ref} />],
    ["TreeView", (ref) => <TreeView ref={ref} items={[{ id: "a", label: "a" }]} />],
    ["TabsList", (ref) => <Tabs><TabsList ref={ref}><TabsTrigger value="a">A</TabsTrigger></TabsList></Tabs>],
    ["ToggleGroup", (ref) => <ToggleGroup ref={ref} type="single"><ToggleGroupItem value="a">A</ToggleGroupItem></ToggleGroup>],
  ];

  it.each(parts)("%s calls it once, and runs its cleanup when it goes", (_, draw) => {
    const cleanup = vi.fn();
    const ref = vi.fn<(node: HTMLElement | null) => () => void>(() => cleanup);
    const view = render(draw(ref));
    view.rerender(draw(ref));
    view.rerender(draw(ref));
    expect(ref).toHaveBeenCalledOnce();
    expect(ref.mock.calls[0][0]).toBeInstanceOf(HTMLElement);
    expect(cleanup).not.toHaveBeenCalled();
    view.unmount();
    expect(cleanup).toHaveBeenCalledOnce();
    expect(ref).toHaveBeenCalledOnce();
  });

  it("on a ToggleGroup is the element on screen after its type changes", () => {
    const ref = React.createRef<HTMLDivElement>();
    const items = <ToggleGroupItem value="a">A</ToggleGroupItem>;
    const view = render(<ToggleGroup ref={ref} type="single">{items}</ToggleGroup>);
    view.rerender(<ToggleGroup ref={ref} type="multiple">{items}</ToggleGroup>);
    expect(ref.current).toBe(document.querySelector('[data-slot="toggle-group"]'));
  });

  it("that selects the text does so once, not on every letter", async () => {
    const selectAll = (node: HTMLInputElement | null) => node?.select();
    render(<SearchField aria-label="Search" ref={selectAll} />);
    await userEvent.type(search(), "abc");
    expect(search().value).toBe("abc");
  });
});

describe("a form that resets", () => {
  it("leaves the values you control alone, as an input you control does", async () => {
    const changed = vi.fn();
    function Profile() {
      const [query, setQuery] = React.useState("old");
      const [labels, setLabels] = React.useState(["design"]);
      const [papers, setPapers] = React.useState([pdf]);
      const heard = <T,>(set: (value: T) => void) => (value: T) => (changed(value), set(value));
      return (
        <form action={async () => {}}>
          <SearchField value={query} onValueChange={heard(setQuery)} />
          <TagInput aria-label="Labels" value={labels} onValueChange={heard(setLabels)} />
          <FileUpload multiple value={papers} onValueChange={heard(setPapers)} />
          <button>Save</button>
        </form>
      );
    }
    render(<Profile />);
    await userEvent.type(search(), "er");
    await userEvent.type(screen.getByLabelText("Labels"), "billing{Enter}");
    fireEvent.drop(document.querySelector('[data-slot="file-upload-drop"]')!, { dataTransfer: { files: [png] } });
    changed.mockClear();
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await settle();
    expect(changed).not.toHaveBeenCalled();
    expect(search().value).toBe("older");
    expect(tags()).toEqual(["design", "billing"]);
    expect(files()).toEqual(["cv.pdf", "face.png"]);
  });

  it("goes back to the defaultValue of now, which a save can have changed", async () => {
    function Profile() {
      const [saved, setSaved] = React.useState({ name: "Ada", query: "old", labels: ["design"], papers: [pdf] });
      return (
        <form action={async (data) => setSaved({ name: String(data.get("name")), query: String(data.get("query")), labels: ["design", "billing"], papers: [pdf, png] })}>
          <input aria-label="Name" name="name" defaultValue={saved.name} />
          <SearchField name="query" defaultValue={saved.query} />
          <TagInput aria-label="Labels" defaultValue={saved.labels} />
          <FileUpload multiple defaultValue={saved.papers} />
          <button>Save</button>
        </form>
      );
    }
    render(<Profile />);
    await userEvent.type(screen.getByLabelText("Name"), "x");
    await userEvent.type(search(), "er");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await settle();
    expect(screen.getByLabelText<HTMLInputElement>("Name").value).toBe("Adax");
    expect(search().value).toBe("older");
    expect(tags()).toEqual(["design", "billing"]);
    expect(files()).toEqual(["cv.pdf", "face.png"]);
  });
});

describe("a reset the app calls off", () => {
  /* What a browser does after a real click, and a script can't: microtasks run between two listeners. */
  async function press(form: HTMLFormElement, heard: Map<EventTarget, EventListener[]>) {
    const event = new Event("reset", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "target", { value: form });
    for (let node: Node | null = form; node; node = node.parentNode)
      for (const listener of heard.get(node) ?? []) {
        listener.call(node, event);
        await Promise.resolve();
      }
  }

  it("leaves what is in them after a real click too", async () => {
    const heard = new Map<EventTarget, EventListener[]>();
    const add = EventTarget.prototype.addEventListener;
    const spy = vi.spyOn(EventTarget.prototype, "addEventListener").mockImplementation(function (this: EventTarget, type, listener, options) {
      if (type === "reset" && options !== true) heard.set(this, [...(heard.get(this) ?? []), listener as EventListener]);
      return add.call(this, type, listener, options);
    });
    render(
      <form onReset={(event) => event.preventDefault()}>
        <SearchField name="query" />
        <TagInput aria-label="Labels" />
        <FileUpload multiple />
        <DatePicker name="due" calendar={{ defaultMonth: new Date(2026, 11, 1) }} />
      </form>,
    );
    await userEvent.click(document.querySelector('[data-slot="date-picker"]')!);
    await userEvent.click(document.querySelector('[data-day="2026-12-10"] button')!);
    await userEvent.type(search(), "old");
    await userEvent.type(screen.getByLabelText("Labels"), "design{Enter}");
    fireEvent.drop(document.querySelector('[data-slot="file-upload-drop"]')!, { dataTransfer: { files: [pdf] } });
    await act(() => press(document.querySelector("form")!, heard));
    await settle();
    spy.mockRestore();
    expect([search().value, tags(), files()]).toEqual(["old", ["design"], ["cv.pdf"]]);
    expect(document.querySelector('[data-slot="date-picker"]')!.textContent).toBe("Dec 10, 2026");
  });

  it("leaves what is in the fields", async () => {
    render(
      <form onReset={(event) => event.preventDefault()}>
        <SearchField name="query" />
        <TagInput aria-label="Labels" />
        <FileUpload multiple />
        <DatePicker name="due" calendar={{ defaultMonth: new Date(2026, 11, 1) }} />
        <button type="reset">Undo</button>
      </form>,
    );
    await userEvent.click(document.querySelector('[data-slot="date-picker"]')!);
    await userEvent.click(document.querySelector('[data-day="2026-12-10"] button')!);
    await userEvent.type(search(), "old");
    await userEvent.type(screen.getByLabelText("Labels"), "design{Enter}");
    fireEvent.drop(document.querySelector('[data-slot="file-upload-drop"]')!, { dataTransfer: { files: [pdf] } });
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));
    await settle();
    expect(search().value).toBe("old");
    expect(tags()).toEqual(["design"]);
    expect(files()).toEqual(["cv.pdf"]);
    expect(document.querySelector('[data-slot="date-picker"]')!.textContent).toBe("Dec 10, 2026");
  });
});

describe("a disabled fieldset", () => {
  /* The classes on screen, compiled for real, so what counts is how it comes out. */
  async function style() {
    const classes = [...document.querySelectorAll("[class]")].flatMap((node) => [...node.classList]);
    const sheet = document.createElement("style");
    sheet.textContent = (await compile("@tailwind utilities;")).build(classes);
    document.head.append(sheet);
  }
  /** How strong it shows, counting everything around it. */
  function strength(node: Element | null) {
    let total = 1;
    for (let el = node; el; el = el.parentElement) {
      const { opacity } = getComputedStyle(el);
      total *= opacity.endsWith("%") ? parseFloat(opacity) / 100 : Number(opacity || 1);
    }
    return total;
  }

  it("dims every field in it once", async () => {
    render(
      <FieldSet disabled>
        <FileUpload />
        <Slider aria-label="Volume" />
        <InputGroup>
          <InputGroupInput aria-label="Address" />
          <InputGroupAddon align="inline-end"><Button>Check</Button></InputGroupAddon>
        </InputGroup>
      </FieldSet>,
    );
    await style();
    expect(strength(document.querySelector('[data-slot="file-upload-drop"]'))).toBeCloseTo(0.6);
    expect(getComputedStyle(document.querySelector('[data-slot="file-upload-drop"]')!).cursor).toBe("not-allowed");
    expect(strength(screen.getByRole("slider"))).toBeCloseTo(0.5);
    expect(getComputedStyle(document.querySelector('[data-slot="slider"]')!).pointerEvents).toBe("none");
    expect(strength(screen.getByRole("button", { name: "Check" }))).toBeCloseTo(0.6);
  });

  it("stops the keys of a Slider, but not Tab", () => {
    const onValueChange = vi.fn();
    const view = render(<FieldSet disabled><Slider aria-label="Volume" defaultValue={[50]} onValueChange={onValueChange} /></FieldSet>);
    const press = (key: string) => fireEvent.keyDown(screen.getByRole("slider"), { key });
    press("ArrowRight");
    expect(onValueChange).not.toHaveBeenCalled();
    expect(press("Tab")).toBe(true);
    /* What belongs to the browser goes on, like a reload or a find. */
    for (const key of ["F5", "Escape"]) expect(press(key), key).toBe(true);
    expect(fireEvent.keyDown(screen.getByRole("slider"), { key: "r", ctrlKey: true })).toBe(true);
    for (const key of ["Home", "End", "PageUp", "PageDown", "ArrowUp"]) expect(press(key), key).toBe(false);
    view.rerender(<FieldSet><Slider aria-label="Volume" defaultValue={[50]} onValueChange={onValueChange} /></FieldSet>);
    press("ArrowRight");
    expect(onValueChange).toHaveBeenCalledWith([51]);
  });
});
