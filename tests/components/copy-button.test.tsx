import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { expect, test, vi } from "vitest";

import { CopyButton } from "@/components/ui/copy-button";

function setup(writeText = vi.fn(async () => {})) {
  const user = userEvent.setup();
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  return { user, writeText };
}
const button = () => screen.getByRole("button");

test("copies without submitting the form it is in", async () => {
  const { user, writeText } = setup();
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
  render(<form onSubmit={onSubmit}><CopyButton value="key" copiedLabel="Kopiert" /></form>);
  await user.click(button());
  expect(writeText).toHaveBeenCalledWith("key");
  expect(onSubmit).not.toHaveBeenCalled();
  await waitFor(() => expect(button().getAttribute("aria-label")).toBe("Kopiert"));
});

test("takes the size that fits what is in it", () => {
  const { rerender } = render(<CopyButton value="x" />);
  expect(button().dataset.size).toBe("icon-sm");
  rerender(<CopyButton value="x">Copy link</CopyButton>);
  expect(button().dataset.size).toBe("sm");
  expect(button().textContent).toContain("Copy link");
  rerender(<CopyButton value="x" size="lg">Copy link</CopyButton>);
  expect(button().dataset.size).toBe("lg");
});

test("says when it did not copy", async () => {
  const no = new Error("Not allowed");
  const { user } = setup(vi.fn(async () => { throw no; }));
  const onCopyError = vi.fn();
  const { rerender } = render(<CopyButton value="x" onCopyError={onCopyError} />);
  await user.click(button());
  await waitFor(() => expect(button().getAttribute("aria-label")).toBe("Not copied"));
  expect(onCopyError).toHaveBeenCalledWith(no);
  expect(button().hasAttribute("data-copied")).toBe(false);

  rerender(<CopyButton value="x" failedLabel="Could not copy">Copy</CopyButton>);
  await user.click(button());
  await waitFor(() => expect(button().querySelector(".sr-only")!.textContent).toBe("Could not copy"));
});

test("copies what a function gets, and says when it could not get it", async () => {
  const { user } = setup();
  const write = vi.fn(async (items: { text: Promise<Blob> }[]) => void (await items[0].text));
  Object.assign(navigator.clipboard, { write });
  vi.stubGlobal("ClipboardItem", class { text: Promise<Blob>; constructor(parts: Record<string, Promise<Blob>>) { this.text = parts["text/plain"]; } });
  let arrive: (text: string) => void;
  const value = vi.fn(() => new Promise<string>((done) => { arrive = done; }));
  const { rerender } = render(<CopyButton value={value} />);
  expect(value).not.toHaveBeenCalled();
  await user.click(button());
  /* Safari only allows a write in the click, so it starts before the text is here. */
  expect(write).toHaveBeenCalledTimes(1);
  expect(button().getAttribute("aria-label")).toBe("Copy");
  arrive!("the file");
  await waitFor(() => expect(button().getAttribute("aria-label")).toBe("Copied"));
  expect((await write.mock.calls[0][0][0].text).size).toBe("the file".length);

  rerender(<CopyButton value={async () => { throw new Error("Offline"); }} />);
  await user.click(button());
  await waitFor(() => expect(button().getAttribute("aria-label")).toBe("Not copied"));
});

test("does not copy when you prevent the click", async () => {
  const { user, writeText } = setup();
  render(<CopyButton value="x" onClick={(event) => event.preventDefault()} />);
  await user.click(button());
  expect(writeText).not.toHaveBeenCalled();
});

test("letters that join up stay in one piece", () => {
  const { rerender } = render(<CopyButton value="x" copiedLabel="Copied">Copy</CopyButton>);
  const boxes = () => document.querySelectorAll("[data-slot=copy-button] .inline-block").length;
  expect(boxes()).toBe("y".length + "ied".length);
  rerender(<CopyButton value="x" copiedLabel="تم النسخ">نسخ</CopyButton>);
  expect(boxes()).toBe(2);
});

test("says how it went when the label is made of elements", async () => {
  const { user, writeText } = setup();
  render(<CopyButton value="x"><b>Copy</b> all</CopyButton>);
  await user.click(button());
  await screen.findByRole("button", { name: /Copy all\s*Copied/ });
  writeText.mockRejectedValueOnce(new Error("Not allowed"));
  await user.click(button());
  await screen.findByRole("button", { name: /Copy all\s*Not copied/ });
});
