import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { EyeIcon } from "@/components/icons/eye";
import { EyeOffIcon } from "@/components/icons/eye-off";
import { StoneFilesScreen } from "@/components/screens/stone-files-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

const lines = (node: React.ReactElement) => [...render(node).container.querySelectorAll("path")].map((path) => path.getAttribute("d"));

test("the eye beside the suggested files says what a press does", () => {
  const eye = lines(<EyeIcon />);
  const off = lines(<EyeOffIcon />);
  expect(off).not.toEqual(eye);
  render(<StoneFilesScreen items={[{ id: "f", name: "Jar.jpg", kind: "picture", modified: "2026-12-24T09:00:00Z" }]} suggested={["f"]} now="2026-12-25T10:00:00Z" />, { wrapper: TooltipProvider });
  const button = screen.getByRole("button", { name: "Suggested files" });
  const shown = () => [...button.querySelectorAll("path")].map((path) => path.getAttribute("d"));
  /* They show, so a press hides them. */
  expect(shown()).toEqual(off);
  fireEvent.click(button);
  expect(shown()).toEqual(eye);
});
