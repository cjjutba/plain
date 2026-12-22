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
