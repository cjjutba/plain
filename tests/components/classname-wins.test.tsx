/* A size, height, padding or corner in className has to win over the component's own, and what does nothing else has to stay reachable. */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { Select, SelectTrigger } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

/** Every class that sets a height, width, size, side padding or corner on the element itself, whatever condition is in front of it. */
const sizing = (el: Element, kind: RegExp) => el.className.split(/\s+/).filter((name) => kind.test(name.split(":").pop()!) && !/before:|after:|\*/.test(name));

test.each(["sm", "default"] as const)("SelectTrigger, size %s", (size) => {
  render(
    <Select>
      <SelectTrigger aria-label="Status" size={size} className="h-10" />
    </Select>,
  );
  expect(sizing(screen.getByRole("combobox"), /^h-/)).toEqual(["h-10"]);
});

test.each(["pill", "segmented", "line"] as const)("TabsTrigger, variant %s", (variant) => {
  render(
    <Tabs defaultValue="a">
      <TabsList variant={variant}>
        <TabsTrigger value="a" className="h-12 rounded-sm px-7">
          A
        </TabsTrigger>
      </TabsList>
    </Tabs>,
  );
  const tab = screen.getByRole("tab");
  expect(sizing(tab, /^h-/)).toEqual(["h-12"]);
  expect(sizing(tab, /^rounded/)).toEqual(["rounded-sm"]);
  expect(sizing(tab, /^px-/)).toEqual(["px-7"]);
});

test.each(["sm", "default"] as const)("Switch, size %s", (size) => {
  render(<Switch aria-label="Sync" size={size} className="h-6 w-11" />);
  expect(sizing(screen.getByRole("switch"), /^[hw]-/)).toEqual(["h-6", "w-11"]);
});

test.each(["xs", "sm", "default", "lg"] as const)("Avatar, size %s", (size) => {
  render(
    <Avatar size={size} data-testid="avatar" className="size-14">
      <AvatarFallback className="text-[20px]">AC</AvatarFallback>
      <AvatarBadge data-testid="dot" className="size-4" />
    </Avatar>,
  );
  expect(sizing(screen.getByTestId("avatar"), /^size-/)).toEqual(["size-14"]);
  expect(sizing(screen.getByTestId("dot"), /^size-/)).toEqual(["size-4"]);
  expect(sizing(screen.getByText("AC"), /^text-\[/)).toEqual(["text-[20px]"]);
});

test("an aria-disabled Button takes the pointer, so it can say why. A disabled link does not", async () => {
  const [why, go] = [vi.fn(), vi.fn((event: React.MouseEvent) => event.preventDefault())];
  render(
    <>
      <Button aria-disabled="true" onClick={why}>
        Publish
      </Button>
      <Button asChild disabled>
        <a href="/next" onClick={go}>
          Next
        </a>
      </Button>
    </>,
  );
  const publish = screen.getByRole("button", { name: "Publish" });
  expect(publish.className).not.toContain("aria-disabled:pointer-events-none");
  await userEvent.click(publish);
  expect(why).toHaveBeenCalledOnce();

  const link = screen.getByText("Next");
  expect(link.className.split(" ")).toContain("pointer-events-none");
  link.click();
  expect(go).not.toHaveBeenCalled();
});

test("CodeBlock can say a failed copy in your words", async () => {
  const user = userEvent.setup();
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("no"));
  render(<CodeBlock code="pnpm dev" failedLabel="Kopieren fehlgeschlagen" />);
  await user.click(screen.getByRole("button"));
  expect(await screen.findByRole("button", { name: "Kopieren fehlgeschlagen" })).toBeTruthy();
});

test("a small SelectTrigger keeps its small text on wide screens too", () => {
  render(<Select><SelectTrigger aria-label="Status" size="sm" /></Select>);
  const { classList } = screen.getByRole("combobox");
  expect([...classList].filter((name) => /^md:text-/.test(name))).toEqual(["md:text-[13px]"]);
});
