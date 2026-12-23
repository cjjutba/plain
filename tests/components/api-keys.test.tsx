import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { type ApiKey, ApiKeys } from "@/components/blocks/api-keys";

const KEYS: ApiKey[] = [
  { id: "1", name: "Live", last4: "aaaa", lastUsed: "not a date" },
  { id: "2", name: "Test", last4: "bbbb" },
];

test("with no data there are no keys, and nobody can make one", () => {
  render(<ApiKeys />);
  expect(screen.getByText("No keys yet")).toBeTruthy();
  expect(screen.queryByRole("button")).toBeNull();
});

test("keys that come in late show, and a bad date does not crash", () => {
  const { rerender } = render(<ApiKeys />);
  rerender(<ApiKeys defaultKeys={KEYS} />);
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});

test("a key that was not revoked stays, and the next one gets the focus after it is gone", async () => {
  const user = userEvent.setup();
  const onRevoke = vi.fn().mockRejectedValueOnce(new Error("500")).mockResolvedValue(undefined);
  render(<ApiKeys defaultKeys={KEYS} onRevoke={onRevoke} />);
  await user.click(screen.getByRole("button", { name: "Revoke Live" }));
  await user.click(await screen.findByRole("button", { name: "Revoke" }));
  expect((await screen.findByRole("alert")).textContent).toContain("still works");
  await user.click(screen.getByRole("button", { name: "Revoke" }));
  await waitFor(() => expect(screen.queryByText("Live")).toBeNull());
  await waitFor(() => expect(document.activeElement?.getAttribute("aria-label")).toBe("Revoke Test"));
});

test("the secret shows once and the focus goes back", async () => {
  const user = userEvent.setup();
  const onCreate = vi.fn().mockResolvedValueOnce({ error: "Too many keys." }).mockResolvedValue({ key: { id: "9", name: "New", last4: "zzzz" }, secret: "whole-secret-zzzz" });
  render(<ApiKeys defaultKeys={KEYS} onCreate={onCreate} />);
  await user.click(screen.getByRole("button", { name: "New key" }));
  await user.type(screen.getByLabelText("Name"), "New{Enter}");
  await screen.findByText("Too many keys.");
  await user.click(screen.getByRole("button", { name: "Create key" }));
  await screen.findByText("whole-secret-zzzz");
  await user.click(screen.getByRole("button", { name: "I saved it" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(document.activeElement?.textContent).toBe("New key");
  expect(screen.getByText("New")).toBeTruthy();
});

test("a new key stays when other keys come in while it is made", async () => {
  const user = userEvent.setup();
  let made!: (answer: { key: ApiKey; secret: string }) => void;
  const onCreate = () => new Promise<{ key: ApiKey; secret: string }>((done) => (made = done));
  const { rerender } = render(<ApiKeys onCreate={onCreate} />);
  await user.click(screen.getByRole("button", { name: "New key" }));
  await user.type(screen.getByRole("textbox", { name: "Name" }), "Mine");
  await user.click(screen.getByRole("button", { name: "Create key" }));
  rerender(<ApiKeys defaultKeys={KEYS} onCreate={onCreate} />);
  await act(async () => made({ key: { id: "9", name: "Mine", last4: "zzzz" }, secret: "whole-secret-zzzz" }));
  expect(screen.getByText("Mine")).toBeTruthy();
  expect(screen.getByText("Test")).toBeTruthy();
});
