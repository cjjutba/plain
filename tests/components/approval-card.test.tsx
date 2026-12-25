import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { ApprovalCard } from "@/components/blocks/approval-card";

test("with a title alone nothing is made up, and there is nothing to press", () => {
  render(<ApprovalCard title="Run this?" />);
  expect(screen.getByRole("group", { name: "Run this?" }).textContent).toBe("Run this?");
  expect(screen.queryByRole("button")).toBeNull();
});

test("an answer that was not saved leaves the card open", async () => {
  const user = userEvent.setup();
  const onDecide = vi.fn().mockRejectedValueOnce(new Error("500")).mockResolvedValueOnce({ error: "The run has ended." }).mockResolvedValueOnce(undefined);
  render(<ApprovalCard title="Run this?" onDecide={onDecide} />);
  const allow = screen.getByRole("button", { name: "Allow" });
  await user.click(allow);
  expect((await screen.findByRole("alert")).textContent).toBe("Your answer was not saved. Try again.");
  await user.click(allow);
  expect(screen.getByRole("alert").textContent).toBe("The run has ended.");
  await user.click(allow);
  const line = await screen.findByRole("status");
  expect(line.textContent).toBe("Allowed: Run this");
  /* The button is gone, so its focus is on the answer. */
  expect(document.activeElement).toBe(line);
});

test("a long command has to be opened before it can be allowed", async () => {
  const user = userEvent.setup();
  const onDecide = vi.fn();
  render(<ApprovalCard title="Run this?" command={`echo hi${"\n".repeat(30)}rm -rf /`} onDecide={onDecide} />);
  expect(document.body.textContent).not.toContain("rm -rf");
  await user.click(screen.getByRole("button", { name: "Allow" }));
  expect(onDecide).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "Show the rest, 19 lines more" }));
  expect(document.body.textContent).toContain("rm -rf /");
  await user.click(screen.getByRole("button", { name: "Allow" }));
  expect(onDecide).toHaveBeenCalledWith("allowed", false);
});

test("characters that do not show are marked", () => {
  const { rerender } = render(<ApprovalCard title="Send it?" command={"open safe\u202Etxt.exe\u00A0now"} details={[{ label: "To", value: "sam@north\u200Bwind.dev" }]} />);
  expect(screen.getAllByText(/^U\+/).map((mark) => mark.textContent)).toEqual(["U+200B", "U+202E", "U+00A0"]);
  expect(screen.getByText(/characters that do not show/)).toBeTruthy();
  /* Emoji, tabs and line breaks are ordinary. */
  rerender(<ApprovalCard title="Send it? 👩‍💻" command={"a\tb\r\nc"} />);
  expect(screen.queryByText(/^U\+/)).toBeNull();
});

test.each(["\ufe01", "\ufe0f", "\u180b", "\u180f", "\u2065", "\ufff0", "\u{e0fff}"])("a command shows the code of a character that draws nothing (%j)", (odd) => {
  render(<ApprovalCard title="Run this?" command={`rm ./a${odd}`} />);
  expect(document.querySelector("pre")!.textContent).toBe(`rm ./aU+${odd.codePointAt(0)!.toString(16).toUpperCase()}`);
  expect(screen.getByText(/characters that do not show/)).toBeTruthy();
});

test("the parts of an emoji are left alone", () => {
  const command = "echo \u2764\ufe0f 1\ufe0f\u20e3 \u{1f469}\u200d\u{1f4bb}";
  render(<ApprovalCard title="Run this?" command={command} />);
  expect(document.querySelector("pre")!.textContent).toBe(command);
  expect(screen.queryByText(/characters that do not show/)).toBeNull();
});

test("words of Persian and Hindi are not broken up, and a hidden joiner in English is", () => {
  const { rerender } = render(<ApprovalCard title="این را می‌فرستید؟" description="क्‍ष" />);
  expect(document.body.textContent).toContain("می\u200cفرستید");
  expect(screen.queryByText(/characters that do not show/)).toBeNull();
  rerender(<ApprovalCard title={"Pay ac\u200cme?"} />);
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Pay acU+200Cme?");
  /* In a command they are always marked. */
  rerender(<ApprovalCard title="Run this?" command={"rm می\u200cفرستید"} />);
  expect(document.querySelector("pre")!.textContent).toContain("U+200C");
});

test.each(["\u{13441}", "\u{16fe4}", "\u{1d159}", "\ue000", "\ufdd0"])("a command shows the code of a blank or unknown character (%j)", (odd) => {
  render(<ApprovalCard title="Run this?" command={`rm ./a${odd}b`} />);
  expect(document.querySelector("pre")!.textContent).toBe(`rm ./aU+${odd.codePointAt(0)!.toString(16).toUpperCase()}b`);
});

test("a long command folded at an emoji does not look like it hides something", () => {
  for (const at of [898, 899, 900]) {
    const { unmount } = render(<ApprovalCard title="Run this?" command={`${"x".repeat(at)}😀${"y".repeat(3000)}`} />);
    expect(document.querySelector("pre")!.textContent, String(at)).not.toContain("U+");
    unmount();
  }
});

test("a long command folded inside a joined emoji does not look like it hides something", () => {
  for (const emoji of ["\u{1f468}\u200d\u{1f469}\u200d\u{1f467}", "1\ufe0f\u20e3", "\u2764\ufe0f\u200d\u{1f525}"]) {
    /* The longest is 8 long, so an earlier start does not reach the fold at 900. */
    for (let at = 893; at <= 900; at++) {
      const { unmount } = render(<ApprovalCard title="Run this?" command={`${"x".repeat(at)}${emoji}${"y".repeat(3000)}`} />);
      expect(document.querySelector("pre")!.textContent, `${emoji} at ${at}`).not.toContain("U+");
      unmount();
    }
  }
});

test("a hidden joiner at the end of the last line that shows is still marked", () => {
  render(<ApprovalCard title="Run this?" command={`${"ls\n".repeat(11)}rm\u200d\n${"ls\n".repeat(9)}`} />);
  expect(document.querySelector("pre")!.textContent).toMatch(/rmU\+200D$/);
});
