import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, test, vi } from "vitest";

import { ProviderButtons } from "@/components/blocks/provider-buttons";

/* jsdom leaves the focus on a button that gets disabled and a browser does not, so these look at `disabled` too. */
const button = (name: string) => screen.getByRole<HTMLButtonElement>("button", { name });
const keepsFocus = (name: string) => {
  expect(document.activeElement).toBe(button(name));
  expect(button(name).disabled).toBe(false);
};

test("the pressed button keeps the focus while it waits, and can't be pressed again", async () => {
  const user = userEvent.setup();
  let answer: (message?: string) => void = () => {};
  const onProvider = vi.fn(() => new Promise<string | void>((resolve) => (answer = resolve)));
  /* The form around them hands the wait back as disabled, as the auth screens do. */
  function Around() {
    const [away, setAway] = useState(false);
    return <ProviderButtons providers={["google", "github"]} onProvider={onProvider} onPendingChange={setAway} disabled={away} />;
  }
  render(<Around />);
  await user.tab();
  await user.keyboard("{Enter}");
  keepsFocus("Continue with Google");
  expect(button("Continue with Google").getAttribute("aria-disabled")).toBe("true");
  expect(button("Continue with GitHub").disabled).toBe(true);
  await user.keyboard("{Enter} ");
  await user.click(button("Continue with Google"));
  expect(onProvider).toHaveBeenCalledOnce();

  await act(async () => answer("That did not work."));
  expect(screen.getByRole("alert").textContent).toBe("That did not work.");
  keepsFocus("Continue with Google");
  expect(button("Continue with Google").getAttribute("aria-disabled")).toBeNull();
  expect(button("Continue with GitHub").disabled).toBe(false);

  /* After it worked they stay locked, and the focus stays too. */
  await user.keyboard("{Enter}");
  await act(async () => answer());
  await user.keyboard("{Enter}");
  expect(onProvider).toHaveBeenCalledTimes(2);
  keepsFocus("Continue with Google");
});

test("disabled from outside, no button can be pressed", async () => {
  const user = userEvent.setup();
  const onProvider = vi.fn(() => "No.");
  const { rerender } = render(<ProviderButtons onProvider={onProvider} />);
  await user.click(button("Continue with Google"));
  await screen.findByRole("alert");
  rerender(<ProviderButtons onProvider={onProvider} disabled />);
  await user.click(button("Continue with Google"));
  await user.click(button("Continue with GitHub"));
  expect(onProvider).toHaveBeenCalledOnce();
});
