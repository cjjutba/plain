import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

it("focuses the input when its prefix is pressed, and leaves a button in it alone", async () => {
  render(
    <InputGroup>
      <InputGroupAddon>https://</InputGroupAddon>
      <InputGroupInput aria-label="Address" />
      <InputGroupAddon align="end">
        <button type="button">Copy</button>
      </InputGroupAddon>
    </InputGroup>,
  );
  await userEvent.click(screen.getByText("https://"));
  expect(document.activeElement).toBe(screen.getByRole("textbox"));
  await userEvent.click(screen.getByRole("button"));
  expect(document.activeElement).toBe(screen.getByRole("button"));
});
