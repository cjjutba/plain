import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { OnboardingScreen } from "@/components/screens/onboarding-screen";

vi.stubGlobal("scrollTo", () => {});
/* The code boxes look for a password manager, with something the test browser does not have. */
document.elementFromPoint ??= () => null;

const ok = async () => {};
const USES = [{ id: "one", title: "One thing", text: "And its text.", icon: null }];

test("with nothing more to ask it is one step", async () => {
  const user = userEvent.setup();
  const onDone = vi.fn();
  const { container } = render(<OnboardingScreen onCreate={ok} onDone={onDone} />);
  expect(container.textContent).not.toMatch(/Acme|acme\.app|jo@/);
  expect(screen.queryByRole("list", { name: "Steps" })).toBeNull();
  await user.type(screen.getByLabelText("Name"), "Initech{Enter}");
  await waitFor(() => expect(onDone).toHaveBeenCalledOnce());
});

test("the file someone chose is still in sight after going back", async () => {
  const user = userEvent.setup();
  const onImport = vi.fn().mockResolvedValueOnce({ error: "That is not a CSV." }).mockResolvedValue(undefined);
  const onDone = vi.fn();
  render(<OnboardingScreen onCreate={ok} uses={USES} onUse={ok} onImport={onImport} onDone={onDone} defaultStep={2} />);
  expect(screen.getAllByRole("heading").map((h) => h.tagName)).toEqual(["H1", "H2"]);
  await user.upload(document.querySelector<HTMLInputElement>("input[type=file]")!, new File(["a"], "issues.csv", { type: "text/csv" }));
  await user.click(screen.getByRole("button", { name: "Back" }));
  await screen.findByRole("heading", { name: "What will you use it for?" });
  await waitFor(() => expect(document.activeElement?.getAttribute("aria-label")).toBe("Step 2 of 3, Your work"));
  await user.click(screen.getByRole("button", { name: "Skip" }));
  expect(await screen.findByText("issues.csv")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Import" }));
  await screen.findByText("That is not a CSV.");
  await user.click(screen.getByRole("button", { name: "Import" }));
  await waitFor(() => expect(onDone).toHaveBeenCalledOnce());
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Import" }).disabled).toBe(true);
});

test("someone who comes back with no step left is done, and is not asked for a second workspace", () => {
  const onDone = vi.fn();
  const { container } = render(<OnboardingScreen onCreate={ok} defaultStep={1} onDone={onDone} />);
  expect(container.innerHTML).toBe("");
  expect(onDone).toHaveBeenCalledOnce();
});

test("an answer with an empty error counts as saved", async () => {
  const user = userEvent.setup();
  render(<OnboardingScreen onCreate={async () => ({ error: "" })} uses={USES} onUse={ok} />);
  await user.type(screen.getByLabelText("Name"), "Initech{Enter}");
  expect(await screen.findByRole("heading", { name: "What will you use it for?" })).toBeTruthy();
});

test("the code from the email comes first, and the step after it is the workspace", async () => {
  const user = userEvent.setup();
  const onVerify = vi.fn().mockResolvedValueOnce({ error: "That code is wrong." }).mockResolvedValue(undefined);
  const onDone = vi.fn();
  render(<OnboardingScreen email="jo@plain.dev" onVerify={onVerify} onCreate={ok} onImport={ok} onDone={onDone} />);
  expect(screen.getAllByRole("heading").map((h) => h.tagName)).toEqual(["H1"]);
  expect(screen.queryByRole("button", { name: /Send/ })).toBeNull();
  const code = screen.getByRole("textbox", { name: "6 digit code" });
  await user.type(code, "111111");
  await screen.findByText("That code is wrong.");
  await user.type(code, "123456");
  expect(await screen.findByRole("heading", { name: "Create a workspace" })).toBeTruthy();
  await waitFor(() => expect(document.activeElement?.getAttribute("aria-label")).toBe("Step 2 of 3, Workspace"));
  await user.type(screen.getByLabelText("Name"), "Initech{Enter}");
  expect(await screen.findByRole("heading", { name: "Bring in your issues" })).toBeTruthy();
  /* The step before it made the workspace, so there is no way back. */
  expect(screen.queryByRole("button", { name: "Back" })).toBeNull();
  expect(onVerify).toHaveBeenCalledTimes(2);
});
