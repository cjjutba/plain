import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { CharcoalTimelineScreen, type CharcoalTimelineScreenProps } from "@/components/screens/charcoal-timeline-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

const show = (props: CharcoalTimelineScreenProps) =>
  render(
    <TooltipProvider>
      <CharcoalTimelineScreen
        project={{ id: "p", name: "Site" }}
        today="2026-12-16"
        me="mo"
        people={[{ id: "mo", name: "Mo" }, { id: "mira", name: "Mira" }]}
        defaultSections={[{ id: "s", title: "Walls" }]}
        defaultTasks={[
          { id: "t", name: "Paint", sectionId: "s", start: "2026-12-16", due: "2026-12-18" },
          { id: "sub", name: "Buy paint", sectionId: "s", parentId: "t" },
        ]}
        {...props}
      />
    </TooltipProvider>
  );

test("Add section beside Add task tells the app that the view changed", async () => {
  const onViewChange = vi.fn();
  show({ defaultView: "timeline", onViewChange, onSectionCreate: vi.fn(), onTaskCreate: vi.fn() });
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "Add something else" }));
  const item = await screen.findByRole("menuitem", { name: "Add section" });
  /* The next frame can come before the list is drawn. Here it always does. */
  const frames = vi.spyOn(window, "requestAnimationFrame").mockImplementation((frame) => (frame(0), 0));
  await user.click(item);
  expect(onViewChange.mock.calls).toEqual([["list"]]);
  expect(await screen.findByRole("textbox", { name: "Name of the section" })).toBeTruthy();
  frames.mockRestore();
});

test("a task picked from the search on the overview tells the app that the view changed", async () => {
  const onViewChange = vi.fn();
  show({ defaultView: "overview", onViewChange });
  const user = userEvent.setup();
  await user.click(screen.getByRole("combobox", { name: "Search tasks and projects" }));
  await user.keyboard("Paint{Enter}");
  expect(onViewChange.mock.calls).toEqual([["timeline"]]);
});

test("giving a subtask to somebody leaves a line, as with any task", async () => {
  const onTaskUpdate = vi.fn();
  show({ defaultView: "list", defaultOpenId: "t", onTaskUpdate });
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "Pick an assignee for Buy paint" }));
  await user.click(await screen.findByRole("option", { name: "Mira" }));
  await vi.waitFor(() => expect(onTaskUpdate).toHaveBeenCalledWith("sub", { assigneeId: "mira" }));
  await user.click(within(screen.getByRole("button", { name: "Buy paint" }).closest("li")!).getByRole("button", { name: "Buy paint" }));
  await user.click(screen.getByRole("tab", { name: "All activity" }));
  expect(document.body.textContent).toContain("gave this task to Mira");
});
