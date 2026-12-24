/* Numbers, codes and keys read left to right on a right to left page. jsdom has no layout, so these check what tells the browser. */
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { CopyButton } from "@/components/ui/copy-button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { StatValue } from "@/components/ui/stat";

test("a stat keeps its digits in order", () => {
  const { container } = render(<StatValue>$48,200</StatValue>);
  expect(container.querySelector("[aria-hidden]")?.getAttribute("dir")).toBe("ltr");
});

test("a stat does not split a Hebrew or Arabic word into letters", () => {
  const { container, rerender } = render(<StatValue>שלום</StatValue>);
  expect(container.querySelector("[aria-hidden]")).toBeNull();
  expect(container.textContent).toBe("שלום");
  rerender(<StatValue>12 يوم</StatValue>);
  expect(container.textContent).toBe("12 يوم");
});

test("the letters of a copy label keep their order", () => {
  const { container } = render(<CopyButton value="x">Copy link</CopyButton>);
  expect(container.querySelector("span[aria-hidden][dir=ltr]")?.textContent).toContain("C");
});

test("keys pressed together and the boxes of a code keep their order", () => {
  const { container } = render(
    <>
      <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
      <InputOTP maxLength={1} aria-label="Code"><InputOTPGroup><InputOTPSlot index={0} /></InputOTPGroup></InputOTP>
    </>,
  );
  expect(container.querySelector("[data-slot=kbd-group]")?.getAttribute("dir")).toBe("ltr");
  expect(screen.getByRole("textbox").closest("[data-input-otp-container]")?.className).toContain("rtl:[direction:ltr]");
});
