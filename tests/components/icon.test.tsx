import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { expect, test, vi } from "vitest";

import { BellIcon } from "@/components/icons/bell";
import type { IconHandle } from "@/components/icons/icon";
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
