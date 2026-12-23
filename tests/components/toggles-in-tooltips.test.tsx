import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

/* A Tooltip writes its own data-state on the control it wraps, so a look read from there is lost. */
const wrapped = (control: React.ReactNode) => (
  <Tooltip>
    <TooltipTrigger asChild>{control}</TooltipTrigger>
    <TooltipContent>Hint</TooltipContent>
  </Tooltip>
);

it("reads what is on from the aria state, which a Tooltip leaves alone", () => {
  render(
    <TooltipProvider>
      {wrapped(<Toggle defaultPressed>Bold</Toggle>)}
      {wrapped(<Switch defaultChecked aria-label="Sync" />)}
      <ToggleGroup type="single" defaultValue="grid">
        {wrapped(<ToggleGroupItem value="grid">Grid</ToggleGroupItem>)}
      </ToggleGroup>
      <Tabs defaultValue="code">
        <TabsList>{wrapped(<TabsTrigger value="code">Code</TabsTrigger>)}</TabsList>
      </Tabs>
    </TooltipProvider>,
  );
  const on: [HTMLElement, string][] = [
    [screen.getByRole("button", { name: "Bold" }), "aria-pressed"],
    [screen.getByRole("switch"), "aria-checked"],
    [screen.getByRole("radio", { name: "Grid" }), "aria-checked"],
    [screen.getByRole("tab", { name: "Code" }), "aria-selected"],
  ];
  for (const [control, state] of on) {
    expect(control.dataset.state).toBe("closed");
    expect(control.getAttribute(state)).toBe("true");
    expect(control.className).toContain(`${state}:`);
    expect(control.className).not.toMatch(/data-\[state=(on|active|checked)\]/);
  }
});
