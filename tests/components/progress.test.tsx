import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { Progress } from "@/components/ui/progress";

const rest = () => document.querySelector<HTMLElement>('[data-slot="progress-indicator"]')!.style.getPropertyValue("--rest");

it("is empty when there is nothing to do yet, and never past full", () => {
  const { rerender } = render(<Progress value={0} max={0} aria-label="Files" />);
  expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("0");
  expect(rest()).toBe("100%");
  rerender(<Progress value={12} max={10} aria-label="Files" />);
  expect(rest()).toBe("0%");
});
