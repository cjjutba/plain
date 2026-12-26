import { createRef, memo, StrictMode, useEffect, useState } from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select as SelectPrimitive } from "radix-ui";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* The words of an option count themselves, so a test sees which options are mounted out of sight. */
const mounted = new Set<string>();
function Words({ children }: { children: string }) {
  useEffect(() => {
    mounted.add(children);
    return () => void mounted.delete(children);
  }, [children]);
  return children;
}
const FRUIT = ["Apple", "Banana", "Cherry", "Damson", "Elder"];
const option = (name: string) => (
  <SelectItem key={name} value={name.toLowerCase()}>
    <Words>{name}</Words>
  </SelectItem>
);
const trigger = () => document.querySelector<HTMLElement>('[data-slot="select-trigger"]')!;
type Props = React.ComponentProps<typeof Select> & { options?: React.ReactNode };
function Fruit({ options = FRUIT.map(option), ...props }: Props) {
  return (
    <Select {...props}>
      <SelectTrigger aria-label="Fruit">
        <SelectValue placeholder="Choose" />
      </SelectTrigger>
      <SelectContent>{options}</SelectContent>
    </Select>
  );
}
const press = (node: Element) => fireEvent.pointerDown(node, { button: 0, ctrlKey: false, pointerType: "mouse" });

beforeEach(() => mounted.clear());

describe("a closed Select", () => {
  it("mounts only the picked option, also in groups, and none behind a placeholder", () => {
    const { unmount } = render(
      <StrictMode>
        <Fruit defaultValue="cherry" />
      </StrictMode>,
    );
    expect(trigger().textContent).toBe("Cherry");
    expect([...mounted]).toEqual(["Cherry"]);
    unmount();

    const groups = (
      <>
        <SelectGroup>
          <SelectLabel>First</SelectLabel>
          {FRUIT.slice(0, 2).map(option)}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>{FRUIT.slice(2).map(option)}</SelectGroup>
      </>
    );
    const second = render(<Fruit value="damson" options={groups} />);
    expect(trigger().textContent).toBe("Damson");
    expect([...mounted]).toEqual(["Damson"]);
    second.unmount();

    render(<Fruit options={groups} />);
    expect(trigger().textContent).toBe("Choose");
    expect(mounted.size).toBe(0);
  });

  it("has no list, only the words, so React listens to nothing extra for it", () => {
    const listen = vi.spyOn(EventTarget.prototype, "addEventListener");
    render(<div />);
    const without = listen.mock.calls.length;
    listen.mockClear();
    const shown = vi.fn();
    const Counted = () => {
      useEffect(() => void shown(), []);
      return "Fig";
    };
    render(
      <Fruit
        defaultValue="fig"
        options={
          <SelectItem value="fig">
            <Counted />
          </SelectItem>
        }
      />,
    );
    /* The listeners of one portal are over a hundred. */
    expect(listen.mock.calls.length - without).toBeLessThan(20);
    listen.mockRestore();
    expect(trigger().textContent).toBe("Fig");
    expect(shown).toHaveBeenCalledOnce();
  });

  it("follows words that change while the value stays, and starts them afresh for another option", () => {
    const Remembers = ({ name }: { name: string }) => useState(name)[0];
    const options = (note: string) =>
      ["a", "b"].map((name) => (
        <SelectItem key={name} value={name}>
          <Remembers name={name} /> {note}
        </SelectItem>
      ));
    const { rerender } = render(<Fruit value="a" options={options("one")} />);
    expect(trigger().textContent).toBe("a one");
    rerender(<Fruit value="a" options={options("two")} />);
    expect(trigger().textContent).toBe("a two");
    rerender(<Fruit value="b" options={options("two")} />);
    expect(trigger().textContent).toBe("b two");
    /* The same place, once the whole list is there. */
    act(() => trigger().focus());
    rerender(<Fruit value="b" options={options("three")} />);
    expect(trigger().textContent).toBe("b three");
  });

  it("keeps the words of its own value part, and shows the picked ones in one that comes back or is not ours", () => {
    const parts = (value: React.ReactNode, content = true) => (
      <Select value="banana">
        <SelectTrigger>{value}</SelectTrigger>
        {content && <SelectContent>{FRUIT.map(option)}</SelectContent>}
      </Select>
    );
    const first = render(parts(<SelectValue>Mine</SelectValue>));
    expect(trigger().textContent).toBe("Mine");
    first.unmount();

    const second = render(parts(<SelectValue />));
    second.rerender(parts("Off"));
    expect(trigger().textContent).toBe("Off");
    second.rerender(parts(<SelectValue />));
    expect(trigger().textContent).toBe("Banana");
    second.rerender(parts(<SelectValue />, false));
    expect(trigger().textContent).toBe("");
    second.unmount();

    render(parts(<SelectPrimitive.Value />));
    expect(trigger().textContent).toBe("Banana");
    expect([...mounted]).toEqual(["Banana"]);
  });

  it("follows a value set from outside, one with no option, and options that come later", () => {
    const { rerender } = render(<Fruit value="apple" />);
    rerender(<Fruit value="elder" />);
    expect(trigger().textContent).toBe("Elder");
    expect([...mounted]).toEqual(["Elder"]);
    rerender(<Fruit value="nothing" />);
    expect(trigger().textContent).toBe("");
    rerender(<Fruit value="" />);
    expect(trigger().textContent).toBe("Choose");
    rerender(<Fruit value="banana" options={[]} />);
    expect(trigger().textContent).toBe("");
    rerender(<Fruit value="banana" />);
    expect(trigger().textContent).toBe("Banana");
  });

  it("mounts everything when a part it can't see into is there", () => {
    const Mine = memo(function Mine({ name }: { name: string }) {
      return option(name);
    });
    const { unmount } = render(<Fruit defaultValue="banana" options={FRUIT.map((name) => <Mine key={name} name={name} />)} />);
    expect(trigger().textContent).toBe("Banana");
    expect(mounted.size).toBe(5);
    unmount();
    render(<Fruit defaultValue="banana" options={<div>{FRUIT.map(option)}</div>} />);
    expect(trigger().textContent).toBe("Banana");
    expect(mounted.size).toBe(5);
  });

  it("mounts everything for a trigger or a root that is not ours", async () => {
    const { unmount } = render(
      <Select defaultValue="banana">
        <SelectPrimitive.Trigger>
          <SelectValue />
        </SelectPrimitive.Trigger>
        <SelectContent>{FRUIT.map(option)}</SelectContent>
      </Select>,
    );
    expect(mounted.size).toBe(5);
    unmount();
    render(
      <SelectPrimitive.Root defaultValue="banana">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>{FRUIT.map(option)}</SelectContent>
      </SelectPrimitive.Root>,
    );
    expect(mounted.size).toBe(5);
    expect(trigger().textContent).toBe("Banana");
  });

  it("picks by typing after Tab, by the words of each option or its textValue", async () => {
    const onValueChange = vi.fn();
    /* Without keys, so an option could be mistaken for the one that was there before. */
    const options = (
      <>
        <SelectItem value="a">Apple</SelectItem>
        <SelectItem value="b">Banana</SelectItem>
        <SelectItem value="c" textValue="Zebra">
          Cherry
        </SelectItem>
      </>
    );
    render(<Fruit defaultValue="b" options={options} onValueChange={onValueChange} />);
    await userEvent.tab();
    expect(document.activeElement).toBe(trigger());
    await userEvent.keyboard("a");
    expect(trigger().textContent).toBe("Apple");
    act(() => trigger().blur());
    await new Promise((done) => setTimeout(done, 1100));
    act(() => trigger().focus());
    await userEvent.keyboard("z");
    expect(trigger().textContent).toBe("Cherry");
    expect(onValueChange.mock.calls).toEqual([["a"], ["c"]]);
  });

  it("knows every option when a key comes in the same moment as the focus", () => {
    render(<Fruit defaultValue="banana" />);
    act(() => {
      trigger().focus();
      expect(mounted.size).toBe(1);
      fireEvent.keyDown(trigger(), { key: "d" });
    });
    expect(trigger().textContent).toBe("Damson");
  });

  it("does not wait for its options when Tab passes by", () => {
    render(<Fruit defaultValue="banana" />);
    act(() => {
      trigger().focus();
      fireEvent.keyDown(trigger(), { key: "Tab" });
      expect(mounted.size).toBe(1);
    });
    expect(mounted.size).toBe(FRUIT.length);
  });

  it.each([
    ["the mouse", () => press(trigger())],
    ["a click", () => fireEvent.click(trigger())],
    ["a key", () => fireEvent.keyDown(trigger(), { key: "ArrowDown" })],
  ])("has every option when %s opens it, and keeps what was picked", async (_, open) => {
    render(<Fruit defaultValue="banana" />);
    open();
    expect(screen.getAllByRole("option").map((item) => item.textContent)).toEqual(FRUIT);
    await waitFor(() => expect(document.activeElement?.textContent).toBe("Banana"));
    fireEvent.keyDown(screen.getByRole("option", { name: "Damson" }), { key: "Enter" });
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(trigger().textContent).toBe("Damson");
  });

  it("has every option when it is opened from outside or starts open", () => {
    function Outside() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button onClick={() => setOpen(true)}>Show</button>
          <Fruit defaultValue="banana" open={open} onOpenChange={setOpen} />
        </>
      );
    }
    const { unmount } = render(<Outside />);
    expect([...mounted]).toEqual(["Banana"]);
    fireEvent.click(screen.getByText("Show"));
    expect(screen.getAllByRole("option")).toHaveLength(5);
    fireEvent.keyDown(screen.getByRole("option", { name: "Elder" }), { key: "Enter" });
    expect(trigger().textContent).toBe("Elder");
    unmount();
    render(<Fruit defaultOpen />);
    expect(screen.getAllByRole("option")).toHaveLength(5);
  });

  it("has every option in the hidden select of a form, for autofill, sending, checking and reset", () => {
    render(
      <form>
        <Fruit name="fruit" defaultValue="banana" required />
      </form>,
    );
    const form = document.querySelector("form")!;
    const native = form.querySelector("select")!;
    expect([...native.options].map((item) => item.value)).toEqual(FRUIT.map((name) => name.toLowerCase()));
    expect(new FormData(form).get("fruit")).toBe("banana");
    /* What autofill does. */
    fireEvent.change(native, { target: { value: "elder" } });
    expect(trigger().textContent).toBe("Elder");
    expect(new FormData(form).get("fruit")).toBe("elder");
    act(() => form.reset());
    expect(trigger().textContent).toBe("Banana");
  });

  it("has every option when it belongs to a form elsewhere on the page, and a required one stops it", () => {
    render(
      <>
        <form id="far" />
        <Fruit name="fruit" form="far" required />
      </>,
    );
    expect(document.querySelectorAll("select option[value]:not([value=''])")).toHaveLength(5);
    expect(document.querySelector("form")!.checkValidity()).toBe(false);
  });

  it("has every option when the trigger has focus from the start", () => {
    render(
      <Select>
        <SelectTrigger autoFocus>
          <SelectValue placeholder="Choose" />
        </SelectTrigger>
        <SelectContent>{FRUIT.map(option)}</SelectContent>
      </Select>,
    );
    expect(document.activeElement).toBe(trigger());
    expect(mounted.size).toBe(5);
  });

  it("calls the trigger's own ref and handlers", () => {
    const calls = { onFocus: vi.fn(), onClick: vi.fn(), onKeyDown: vi.fn(), onPointerDown: vi.fn((event: React.PointerEvent) => event.preventDefault()) };
    const ref = createRef<HTMLButtonElement>();
    render(
      <Select>
        <SelectTrigger ref={ref} {...calls}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>{FRUIT.map(option)}</SelectContent>
      </Select>,
    );
    expect(ref.current).toBe(trigger());
    press(trigger());
    expect(screen.queryByRole("listbox")).toBeNull();
    act(() => trigger().focus());
    fireEvent.keyDown(trigger(), { key: "Shift" });
    fireEvent.click(trigger());
    for (const call of Object.values(calls)) expect(call).toHaveBeenCalledOnce();
  });

  it("renders on the server without its options, as before", () => {
    expect(renderToString(<Fruit />)).toContain("Choose");
    expect(renderToString(<Fruit defaultValue="banana" />)).not.toContain("Banana");
  });

  it("takes over what the server sent without a warning", async () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const page = (
      <StrictMode>
        <Fruit defaultValue="banana" />
      </StrictMode>
    );
    const host = document.body.appendChild(document.createElement("div"));
    host.innerHTML = renderToString(page);
    const root = await act(async () => hydrateRoot(host, page));
    expect(trigger().textContent).toBe("Banana");
    expect(errors).not.toHaveBeenCalled();
    act(() => root.unmount());
    host.remove();
    errors.mockRestore();
  });
});
