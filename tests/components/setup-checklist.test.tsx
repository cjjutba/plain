import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { SetupChecklist, type SetupStep } from "@/components/blocks/setup-checklist";

const STEPS: SetupStep[] = [
  { id: "invite", title: "Invite people", text: "They get an email.", action: "Invite" },
  { id: "import", title: "Bring in a file", text: "A CSV works.", action: "Import" },
];

test("with no steps there is no card", () => {
  const { container } = render(<SetupChecklist />);
  expect(container.innerHTML).toBe("");
});

test("a button that opens a page does not finish the step", async () => {
  const user = userEvent.setup();
  const onAction = vi.fn();
  const { rerender } = render(<SetupChecklist defaultSteps={STEPS} onAction={onAction} />);
  await user.click(screen.getByRole("button", { name: "Invite" }));
  expect(onAction).toHaveBeenCalledWith("invite");
  expect(screen.getByText("0 of 2 done")).toBeTruthy();
  /* It is done once the data says so. */
  rerender(<SetupChecklist defaultSteps={[{ ...STEPS[0], done: true }, STEPS[1]]} onAction={onAction} />);
  expect(screen.getByText("1 of 2 done")).toBeTruthy();
});

test("a finished step opens the next one and gives it the focus", async () => {
  const user = userEvent.setup();
  render(<SetupChecklist defaultSteps={STEPS} onAction={async () => true} />);
  await user.click(screen.getByRole("button", { name: "Invite" }));
  await screen.findByText("1 of 2 done");
  expect(document.activeElement?.textContent).toContain("Bring in a file");
  await user.click(screen.getByRole("button", { name: "Import" }));
  const title = await screen.findByRole("heading", { name: "You are all set" });
  expect(document.activeElement).toBe(title);
});

test("a step that failed says why and stays open", async () => {
  const user = userEvent.setup();
  const onSkip = vi.fn().mockRejectedValue(new Error("500"));
  render(<SetupChecklist defaultSteps={STEPS} onAction={async () => ({ error: "No seats left." })} onSkip={onSkip} />);
  await user.click(screen.getByRole("button", { name: "Invite" }));
  expect((await screen.findByRole("alert")).textContent).toBe("No seats left.");
  await user.click(screen.getByRole("button", { name: "Mark as done" }));
  await waitFor(() => expect(screen.getByRole("alert").textContent).toBe("That did not work. Try again."));
  expect(screen.getByText("0 of 2 done")).toBeTruthy();
});

test("it comes back when closing it was not saved", async () => {
  const user = userEvent.setup();
  render(<SetupChecklist defaultSteps={STEPS} onDismiss={async () => ({ error: "Not saved." })} />);
  expect(screen.queryByRole("button", { name: "Mark as done" })).toBeNull();
  await user.click(screen.getByRole("button", { name: "Close the checklist" }));
  expect((await screen.findByRole("alert")).textContent).toBe("Not saved.");
});

test("the next step opens when your data finishes the one that is open", async () => {
  const user = userEvent.setup();
  const steps = [...STEPS, { id: "pay", title: "Pick a plan", text: "Any plan.", action: "Pick" }];
  const { rerender } = render(<SetupChecklist defaultSteps={steps} onAction={(id) => id === "invite"} />);
  await user.click(screen.getByRole("button", { name: "Invite" }));
  await screen.findByRole("button", { name: "Import" });
  rerender(<SetupChecklist defaultSteps={steps.map((s) => ({ ...s, done: s.id !== "pay" }))} onAction={(id) => id === "invite"} />);
  expect(screen.getByRole("button", { name: "Pick" })).toBeTruthy();
  /* A finished step can still be opened to read it. */
  await user.click(screen.getByRole("button", { name: /Bring in a file/ }));
  expect(screen.getByText("A CSV works.")).toBeTruthy();
});

test("only true finishes a step, and only a throw or an error shows a message", async () => {
  const user = userEvent.setup();
  const onAction = vi.fn<(id: string) => unknown>().mockResolvedValueOnce("https://example.com").mockResolvedValueOnce({ error: { message: "row level security" } }).mockResolvedValue(true);
  render(<SetupChecklist defaultSteps={STEPS} onAction={onAction} />);
  const invite = () => user.click(screen.getByRole("button", { name: "Invite" }));
  await invite();
  expect(screen.getByText("0 of 2 done")).toBeTruthy();
  expect(screen.queryByRole("alert")).toBeNull();
  await invite();
  expect((await screen.findByRole("alert")).textContent).toContain("That did not work. Try again.");
  await invite();
  expect(await screen.findByText("1 of 2 done")).toBeTruthy();
});

test("Mark as done works whatever the save answers", async () => {
  const user = userEvent.setup();
  render(<SetupChecklist defaultSteps={STEPS} onSkip={async () => "saved"} />);
  await user.click(screen.getByRole("button", { name: "Mark as done" }));
  expect(await screen.findByText("1 of 2 done")).toBeTruthy();
  expect(screen.queryByRole("alert")).toBeNull();
});
