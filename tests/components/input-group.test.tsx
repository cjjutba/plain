import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

it("focuses the input when its prefix is pressed, and leaves a button in it alone", async () => {
  render(
    <InputGroup>
      <InputGroupAddon>https://</InputGroupAddon>
      <InputGroupInput aria-label="Address" />
      <InputGroupAddon align="inline-end">
        <button type="button">Copy</button>
      </InputGroupAddon>
    </InputGroup>,
  );
  await userEvent.click(screen.getByText("https://"));
  expect(document.activeElement).toBe(screen.getByRole("textbox"));
  await userEvent.click(screen.getByRole("button"));
  expect(document.activeElement).toBe(screen.getByRole("button"));
});

it("leaves the presses in a popover opened from an addon alone", async () => {
  const onPick = vi.fn();
  render(
    <InputGroup>
      <InputGroupInput aria-label="Amount" />
      <InputGroupAddon align="inline-end">
        <Popover>
          <PopoverTrigger>Currency</PopoverTrigger>
          <PopoverContent>
            <p>Pick one</p>
            <input aria-label="Find" />
            <button onClick={onPick}>Euro</button>
          </PopoverContent>
        </Popover>
      </InputGroupAddon>
    </InputGroup>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Currency" }));
  await userEvent.click(screen.getByText("Pick one"));
  await userEvent.click(screen.getByLabelText("Find"));
  expect(document.activeElement).toBe(screen.getByLabelText("Find"));
  await userEvent.click(screen.getByRole("button", { name: "Euro" }));
  expect(onPick).toHaveBeenCalledOnce();
});
