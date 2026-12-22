import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { activeHref, APP_NAV, AppFrame, AppShell } from "@/components/blocks/app-shell";
import { TooltipProvider } from "@/components/ui/tooltip";

const wrapper = TooltipProvider;

test("nobody is signed in until the app says who is", () => {
  render(<AppShell title="Home">Page</AppShell>, { wrapper });
  expect(screen.queryByRole("button", { name: /Account|Workspace/ })).toBeNull();
  expect(document.body.textContent).not.toMatch(/Jo Rivera|Acme/);
});

test("the account menu and the workspace switcher call back", async () => {
  const user = userEvent.setup();
  const [onSignOut, onAccount, onWorkspaceChange] = [vi.fn(), vi.fn(), vi.fn()];
  render(
    <AppShell title="Home" user={{ name: "Ana Cruz", email: "ana@example.com" }} workspaces={["One", "Two"]} {...{ onSignOut, onAccount, onWorkspaceChange }}>
      Page
    </AppShell>,
    { wrapper },
  );
  await user.click(screen.getByRole("button", { name: "Workspace: One" }));
  await user.click(screen.getByRole("menuitemradio", { name: "Two" }));
  expect(onWorkspaceChange).toHaveBeenCalledWith("Two");
  expect(screen.getByRole("button", { name: "Workspace: Two" })).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Account: Ana Cruz" }));
  await user.click(screen.getByRole("menuitem", { name: "Sign out" }));
  expect(onSignOut).toHaveBeenCalledOnce();
});

test("a page inside a section marks the section", () => {
  expect(activeHref(APP_NAV, "/projects/12")).toBe("/projects");
  expect(activeHref(APP_NAV, "/settings/members")).toBe("/settings/members");
  expect(activeHref(APP_NAV, "/settings/billing")).toBe("/settings");
  expect(activeHref(APP_NAV, "/projects-old")).toBeUndefined();
  expect(activeHref(APP_NAV, "/issues?status=open")).toBe("/issues");
});

test("inside a frame the pages change and the sidebar stays", async () => {
  const user = userEvent.setup();
  const App = ({ page }: { page: string }) => (
    <AppFrame current={page} user={{ name: "Ana Cruz" }}>
      <AppShell key={page} title={page} user={{ name: "Someone else" }}>
        Page
      </AppShell>
    </AppFrame>
  );
  const { rerender } = render(<App page="/issues" />, { wrapper });
  await user.click(screen.getByRole("button", { name: "Collapse sidebar" }));
  const nav = screen.getByRole("navigation", { name: "Main" });
  rerender(<App page="/board" />);
  expect(screen.getByRole("navigation", { name: "Main" })).toBe(nav);
  expect(screen.getByRole("button", { name: "Expand sidebar" })).toBeTruthy();
  expect(within(nav).getByRole("link", { name: "Board" }).getAttribute("aria-current")).toBe("page");
  expect(document.body.textContent).not.toContain("Someone else");
});

test("the skip link points at the page", () => {
  render(<AppShell title="Home">Page</AppShell>, { wrapper });
  expect(screen.getByRole("link", { name: "Skip to content" }).getAttribute("href")).toBe(`#${screen.getByRole("main").id}`);
});
