import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { CharcoalTimelineScreen, type CharcoalTimelineScreenProps } from "@/components/screens/charcoal-timeline-screen";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";

const show = (props: CharcoalTimelineScreenProps) =>
  render(
    <TooltipProvider>
      <CharcoalTimelineScreen project={{ id: "p", name: "Site" }} today="2026-12-16" defaultView="list" {...props} />
      <Toaster />
    </TooltipProvider>
  );
async function addTask() {
  const user = userEvent.setup();
  await user.keyboard("q");
  await user.type(await screen.findByRole("textbox", { name: "Name" }), "Draw the plan");
  await user.click(screen.getByRole("button", { name: "Create task" }));
}

test("the first task of a project with no sections brings a first section", async () => {
  const onSectionCreate = vi.fn(async () => ({ id: "s1" }));
  const onTaskCreate = vi.fn();
  show({ onTaskCreate, onSectionCreate });
  await addTask();
  await vi.waitFor(() => expect(onTaskCreate).toHaveBeenCalledWith(expect.objectContaining({ name: "Draw the plan", sectionId: "s1" }), null));
  expect(onSectionCreate).toHaveBeenCalledTimes(1);
  expect(onSectionCreate).toHaveBeenCalledWith(expect.objectContaining({ title: "To do" }));
  expect(document.querySelector("[role=table]")?.textContent).toContain("Draw the plan");
});

test("a task whose section was not saved is not sent, and the page says so", async () => {
  const onTaskCreate = vi.fn();
  show({ onTaskCreate, onSectionCreate: async () => ({ error: "No" }) });
  await addTask();
  expect(await screen.findByText("The task was not added")).toBeTruthy();
  expect(onTaskCreate).not.toHaveBeenCalled();
});

test("no task is offered where no section can be made", () => {
  show({ onTaskCreate: vi.fn(), defaultView: "timeline", defaultShow: "create" });
  expect(screen.getByText("Nothing planned yet")).toBeTruthy();
  expect(screen.queryByRole("button", { name: /Add task/ })).toBeNull();
  expect(screen.queryByRole("dialog", { name: "New task" })).toBeNull();
});
