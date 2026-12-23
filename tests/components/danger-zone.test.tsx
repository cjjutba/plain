import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { DangerZone } from "@/components/blocks/danger-zone";

test("with no actions there is no card", () => {
  const { container } = render(<DangerZone onConfirm={() => {}} />);
  expect(container.innerHTML).toBe("");
});

test("it needs the word, and stays open when it failed", async () => {
  const user = userEvent.setup();
  const onConfirm = vi.fn().mockResolvedValueOnce({ error: "Cancel your plan first." }).mockResolvedValue(undefined);
  render(<DangerZone onConfirm={onConfirm} actions={[{ id: "delete", title: "Delete it", text: "For good.", button: "Delete", question: "Delete Initech?", confirm: "initech" }]} />);
  await user.click(screen.getByRole("button", { name: "Delete" }));
  const dialog = await screen.findByRole("alertdialog");
  const go = within(dialog).getByRole<HTMLButtonElement>("button", { name: "Delete" });
  expect(go.disabled).toBe(true);
  await user.type(within(dialog).getByRole("textbox"), "initech{Enter}");
  await within(dialog).findByText("Cancel your plan first.");
  await user.click(go);
  await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  expect(onConfirm).toHaveBeenCalledTimes(2);
  expect(document.activeElement?.textContent).toBe("Delete");
});
