import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToStaticMarkup } from "react-dom/server";
import * as React from "react";
import { expect, test, vi } from "vitest";

import { BellIcon } from "@/components/icons/bell";
import { CheckIcon } from "@/components/icons/check";
import type { IconHandle } from "@/components/icons/icon";
import { ThumbsUpIcon } from "@/components/icons/thumbs-up";
import { DRAWINGS } from "@/components/docs/icon-drawings";
import { ICON_STYLES } from "@/lib/icons";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

test("a ref on an icon is the svg, and plays it", () => {
  const animate = vi.spyOn(Element.prototype, "animate");
  const ref = React.createRef<IconHandle>();
  const { unmount } = render(<BellIcon ref={ref} play="none" />);
  expect(ref.current).toBe(document.querySelector("svg"));
  ref.current!.play();
  expect(animate).toHaveBeenCalled();
  unmount();
  expect(ref.current).toBeNull();
  animate.mockRestore();
});

test("an icon can be the trigger itself", async () => {
  const user = userEvent.setup();
  render(
    <Popover>
      <PopoverTrigger asChild>
        <BellIcon role="button" tabIndex={0} aria-label="Alerts" />
      </PopoverTrigger>
      <PopoverContent>Nothing new</PopoverContent>
    </Popover>,
  );
  await user.click(screen.getByRole("button", { name: "Alerts" }));
  expect(await screen.findByText("Nothing new")).toBeTruthy();
});

test("only an icon inside a control listens for the focus, because a browser makes an svg that does a Tab stop", () => {
  const listen = vi.spyOn(Element.prototype, "addEventListener");
  const heard = () => listen.mock.calls.flatMap(([type], at) => (type === "focus" ? [listen.mock.contexts[at]] : []));
  render(<BellIcon />);
  expect(heard()).toEqual([]);
  render(<button><BellIcon /></button>);
  expect(heard()).toContain(screen.getByRole("button"));
  expect(heard().some((node) => node instanceof SVGElement)).toBe(false);
  /* One that is a control itself is a Tab stop already. */
  render(<BellIcon role="img" tabIndex={0} aria-label="Alerts" />);
  expect(heard()).toContain(screen.getByRole("img", { name: "Alerts" }));
  listen.mockRestore();
});

test("a press that also turns an icon solid keeps moving, on the new drawing", async () => {
  const playing: { on: Element; cancelled: boolean; currentTime: number }[] = [];
  const animate = vi.spyOn(Element.prototype, "animate").mockImplementation(function (this: Element) {
    /* The old drawing is on its way, and the new one starts from the beginning unless it takes the time over. */
    const currentTime = playing.some((one) => one.cancelled) ? 0 : 120;
    const play = { on: this, cancelled: false, currentTime, playState: "running", cancel: () => (play.cancelled = true) };
    playing.push(play);
    return play as unknown as Animation;
  });
  function Like() {
    const [on, setOn] = React.useState(false);
    return (
      <button onClick={() => setOn(true)}>
        <ThumbsUpIcon variant={on ? "solid" : "outline"} play="click" />
      </button>
    );
  }
  render(<Like />);
  await userEvent.click(screen.getByRole("button"));
  const live = playing.filter((play) => !play.cancelled);
  expect(live.length).toBeGreaterThan(0);
  expect(live.every((play) => play.on.isConnected && play.currentTime === 120)).toBe(true);
  animate.mockRestore();
});

test("a line width with a unit or a variable still draws the lines", () => {
  for (const strokeWidth of ["2px", "var(--line)"]) {
    const { container, unmount } = render(<CheckIcon strokeWidth={strokeWidth} />);
    expect(container.querySelector("svg")!.getAttribute("stroke-width")).toBe(strokeWidth);
    expect(container.querySelector('path[stroke="none"]')).toBeNull();
    unmount();
  }
});

test("accent colours a part of an icon with a body, never all of it", () => {
  const painted = Object.entries(DRAWINGS).filter(([, Icon]) => {
    const { container, unmount } = render(<Icon variant="accent" play="none" />);
    const parts = [...container.querySelectorAll("[data-part]")];
    /* Where shapes overlap, the colour is on the sheet over a mask. */
    const sheets = [...container.querySelectorAll("path[mask]")];
    const coloured = (sheets.length ? sheets : parts).filter((part) => /--brand/.test(`${part.getAttribute("stroke")}${part.getAttribute("fill")}`));
    const all = parts.length > 1 && (coloured.length === 0 || coloured.length === (sheets.length || parts.length));
    unmount();
    return all;
  });
  expect(painted.map(([name]) => name)).toEqual([]);
});

test("every style draws an icon with the same line thickness", () => {
  /* As text, because putting thousands of icons on a page one by one takes longer than a test may. */
  const box = document.createElement("div");
  const thicker = Object.entries(DRAWINGS).flatMap(([name, Icon]) =>
    ICON_STYLES.filter(({ id }) => {
      box.innerHTML = renderToStaticMarkup(<Icon variant={id} play="none" />);
      /* Black in a mask only makes room, and a sheet of colour is one line over the whole icon. */
      const widths = [...box.querySelectorAll("[stroke-width]:not(svg):not([mask]):not([stroke=black])")].filter((path) => !path.closest("[mask]") || path.closest("mask"));
      return widths.some((path) => path.getAttribute("stroke-width") !== "1");
    }).map(({ id }) => `${name} ${id}`),
  );
  expect(thicker).toEqual([]);
});
