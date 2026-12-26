import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { useMenuButton, type LateMenuProps } from "@/components/site/menu-button";

function Menu({ open }: LateMenuProps) {
  return open && <div role="menu" />;
}
const load = async () => Menu;

function Button() {
  const { Menu: Late, button, props, menu } = useMenuButton(load);
  return (
    <>
      <button ref={button} type="button" {...props}>
        Filter
      </button>
      {Late && <Late {...menu} />}
    </>
  );
}

/* A screen reader sends a click with no press before it, and so does a press that comes before the menu listens. */
test("a click on the button of an open menu closes it, also without a press", async () => {
  render(<Button />);
  await act(async () => void fireEvent.click(screen.getByRole("button")));
  expect(await screen.findByRole("menu")).toBeDefined();
  fireEvent.click(screen.getByRole("button"));
  expect(screen.queryByRole("menu")).toBeNull();
  fireEvent.click(screen.getByRole("button"));
  expect(screen.getByRole("menu")).toBeDefined();
});
