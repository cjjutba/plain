import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";

import { SettingsScreen } from "@/components/screens/settings-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

const wrapper = TooltipProvider;

test("with no data there are no made-up settings, people or invoices", () => {
  render(<SettingsScreen />, { wrapper });
  expect(document.body.textContent).not.toMatch(/Acme|Jo Rivera|Visa|INV-/);
  expect(within(screen.getByRole("navigation", { name: "Settings" })).getAllByRole("link").map((a) => a.textContent)).toEqual(["General"]);
});

test("the sidebar marks Members on the members page", () => {
  render(<SettingsScreen current="/settings/members" members={{ defaultMembers: [] }} />, { wrapper });
  expect(within(screen.getByRole("navigation", { name: "Main" })).getByRole("link", { name: "Members" }).getAttribute("aria-current")).toBe("page");
  expect(screen.getAllByRole("heading").map((h) => `${h.tagName} ${h.textContent}`)).toEqual(["H1 Settings", "H2 Members"]);
});

test("a slash at the end of the address opens the same page", () => {
  render(<SettingsScreen current="/settings/members/" members={{ defaultMembers: [] }} />, { wrapper });
  expect(screen.getByRole("heading", { name: "Members" })).toBeTruthy();
});
