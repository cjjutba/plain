import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { CreateWorkspace } from "@/components/blocks/create-workspace";

test("a check that failed says so and can be tried again", async () => {
  const user = userEvent.setup();
  const onCheck = vi.fn().mockRejectedValueOnce(new Error("offline")).mockResolvedValue(true);
  render(<CreateWorkspace onCreate={() => {}} onCheck={onCheck} />);
  await user.type(screen.getByLabelText("Name"), "Initech");
  await screen.findByText("We could not check this address.");
  expect(screen.queryByRole("status", { name: "Checking" })).toBeNull();
  await user.click(screen.getByRole("button", { name: "Check again" }));
  await screen.findByText("It is free.");
});

test("it is made once, however often the button is pressed", async () => {
  const user = userEvent.setup();
  const onCreate = vi.fn().mockResolvedValue(undefined);
  render(<CreateWorkspace onCreate={onCreate} />);
  expect(document.body.textContent).not.toContain("acme.app");
  await user.type(screen.getByLabelText("Name"), "Initech");
  const button = screen.getByRole<HTMLButtonElement>("button", { name: "Create workspace" });
  await user.click(button);
  await waitFor(() => expect(onCreate).toHaveBeenCalledOnce());
  await user.click(button);
  expect(button.disabled).toBe(true);
  expect(onCreate).toHaveBeenCalledOnce();
});
