import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { type Setting, SettingsGroup } from "@/components/blocks/settings-group";

const digest = (value: boolean): Setting[] => [{ id: "digest", type: "switch", label: "Digest", value }];
const NAME: Setting[] = [{ id: "name", type: "text", label: "Name", value: "Initech", required: true }];
const on = () => screen.getByRole("switch").getAttribute("aria-checked") === "true";

/* A save that ends when the test says so. */
function slow() {
  const ends: { ok: () => void; fail: () => void }[] = [];
  const save = vi.fn(() => new Promise<void>((ok, no) => ends.push({ ok, fail: () => no(new Error("500")) })));
  return { ends, save };
}

test("with no settings there is no card", () => {
  const { container } = render(<SettingsGroup />);
  expect(container.innerHTML).toBe("");
});

test("a row follows a new value from the app", () => {
  const { rerender } = render(<SettingsGroup defaultSettings={digest(false)} onSave={() => {}} />);
  rerender(<SettingsGroup defaultSettings={digest(true)} onSave={() => {}} />);
  expect(on()).toBe(true);
});

test("a change made while another one saves is saved after it", async () => {
  const user = userEvent.setup();
  const { ends, save } = slow();
  render(<SettingsGroup defaultSettings={digest(false)} onSave={save} />);
  await user.click(screen.getByRole("switch"));
  await user.click(screen.getByRole("switch"));
  expect(on()).toBe(false);
  expect(save).toHaveBeenCalledTimes(1);
  await act(async () => ends[0].ok());
  expect(save.mock.calls).toEqual([
    ["digest", true],
    ["digest", false],
  ]);
  await act(async () => ends[1].fail());
  /* The last one that was saved is on. */
  expect(on()).toBe(true);
  expect(screen.getByRole("alert")).toBeTruthy();
});

test("a save that failed goes back and says so in the row", async () => {
  const user = userEvent.setup();
  render(<SettingsGroup defaultSettings={NAME} onSave={async () => ({ error: "That name is taken." })} />);
  const name = screen.getByLabelText<HTMLInputElement>("Name");
  await user.clear(name);
  await user.type(name, "Globex{Enter}");
  await waitFor(() => expect(name.value).toBe("Initech"));
  expect(screen.getByRole("alert").textContent).toBe("That name is taken.");
  expect(document.activeElement).toBe(name);
});

test("Escape and an empty required field keep the old text", async () => {
  const user = userEvent.setup();
  const onSave = vi.fn();
  render(<SettingsGroup defaultSettings={NAME} onSave={onSave} />);
  const name = screen.getByLabelText<HTMLInputElement>("Name");
  await user.type(name, " Two{Escape}");
  expect(name.value).toBe("Initech");
  await user.clear(name);
  await user.tab();
  expect(name.value).toBe("Initech");
  expect(onSave).not.toHaveBeenCalled();
});
