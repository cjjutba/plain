/* The small parts that no other test loads. What needs a real layout, such as dragging a Resizable, is not covered. */
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { PageHeader } from "@/components/blocks/page-header";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { CodeBlock } from "@/components/ui/code-block";
import { NumberField, NumberFieldDecrement, NumberFieldGroup, NumberFieldIncrement, NumberFieldInput } from "@/components/ui/number-field";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

describe("Breadcrumb", () => {
  it("reads as a list of links that ends with the page you are on", () => {
    render(
      <Breadcrumb>
        <BreadcrumbList className="gap-4">
          <BreadcrumbItem><BreadcrumbLink href="/projects">Projects</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink asChild><button>Site</button></BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          <BreadcrumbItem><BreadcrumbPage>Settings</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    const nav = within(screen.getByRole("navigation", { name: "Breadcrumb" }));
    /* The separators are only for the eye. */
    expect(nav.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Projects", "Site", "Settings"]);
    expect(nav.getByRole("link", { name: "Projects" }).getAttribute("href")).toBe("/projects");
    expect(nav.getByRole("button", { name: "Site" }).dataset.slot).toBe("breadcrumb-link");
    expect(nav.getByText("Settings").getAttribute("aria-current")).toBe("page");
    expect([...nav.getByRole("list").classList].filter((name) => name.startsWith("gap-"))).toEqual(["gap-4"]);
  });
});

describe("ButtonGroup", () => {
  it("is a named group whose buttons keep working", async () => {
    const onClick = vi.fn();
    render(
      <ButtonGroup aria-label="Zoom" orientation="vertical" className="w-full">
        <Button variant="outline" onClick={onClick}>Out</Button>
        <ButtonGroupText>80%</ButtonGroupText>
        <Button variant="outline">In</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole("group", { name: "Zoom" });
    expect(group.dataset.orientation).toBe("vertical");
    expect(group.classList.contains("w-full")).toBe(true);
    expect(group.classList.contains("w-fit")).toBe(false);
    expect(group.textContent).toBe("Out80%In");
    await userEvent.click(within(group).getByRole("button", { name: "Out" }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});

describe("CodeBlock", () => {
  const writeText = vi.fn(async () => {});
  const setup = () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    return user;
  };

  it("copies the raw code, and the code takes focus so the arrow keys can scroll it", async () => {
    const user = setup();
    render(<CodeBlock name="app.ts" code={"const a = 1\n"} head={<span>TypeScript</span>} />);
    expect(screen.getByText("TypeScript")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Copy app.ts" }));
    expect(writeText).toHaveBeenLastCalledWith("const a = 1\n");
    await screen.findByRole("button", { name: "Copied" });
    await user.tab();
    expect(document.activeElement?.tagName).toBe("PRE");
    expect(document.activeElement?.textContent).toBe("const a = 1\n");
  });

  it("shows highlighted markup and still copies the code", async () => {
    const user = setup();
    render(<CodeBlock code="a < b" html={'<pre tabindex="0"><code><span style="color:red">a</span> &lt; b</code></pre>'} copyLabel="Copy it" />);
    expect(document.querySelector("pre")!.textContent).toBe("a < b");
    await user.click(screen.getByRole("button", { name: "Copy it" }));
    expect(writeText).toHaveBeenLastCalledWith("a < b");
  });
});

describe("NumberField", () => {
  const Seats = (props: React.ComponentProps<typeof NumberField>) => (
    <NumberField name="seats" min={1} max={12} {...props}>
      <NumberFieldGroup>
        <NumberFieldDecrement aria-label="Fewer" />
        <NumberFieldInput aria-label="Seats" />
        <NumberFieldIncrement aria-label="More" />
      </NumberFieldGroup>
    </NumberField>
  );
  const field = () => screen.getByLabelText<HTMLInputElement>("Seats");

  it("steps with the buttons and the arrow keys, and stops at the ends", async () => {
    const onValueChange = vi.fn();
    render(<form><Seats defaultValue={2} onValueChange={onValueChange} /></form>);
    await userEvent.click(screen.getByRole("button", { name: "Fewer" }));
    expect(field().value).toBe("1");
    expect(screen.getByRole("button", { name: "Fewer" }).hasAttribute("data-disabled")).toBe(true);
    await userEvent.type(field(), "{ArrowDown}{ArrowUp}");
    expect(field().value).toBe("2");
    await userEvent.type(field(), "{Shift>}{ArrowUp}{/Shift}");
    expect(field().value).toBe("12");
    expect(onValueChange.mock.calls.at(-1)?.[0]).toBe(12);
    expect(new FormData(document.querySelector("form")!).get("seats")).toBe("12");
  });

  it("cannot be changed while disabled", async () => {
    const onValueChange = vi.fn();
    render(<Seats defaultValue={2} disabled onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "More" }));
    expect(field().disabled).toBe(true);
    expect(onValueChange).not.toHaveBeenCalled();
  });
});

describe("Resizable", () => {
  it("has a handle between the panels that takes focus and says its place", async () => {
    render(
      <ResizablePanelGroup orientation="horizontal" className="h-40">
        <ResizablePanel defaultSize="30%">List</ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize the list" />
        <ResizablePanel>Detail</ResizablePanel>
      </ResizablePanelGroup>,
    );
    await act(async () => {});
    const handle = screen.getByRole("separator", { name: "Resize the list" });
    expect(handle.getAttribute("aria-orientation")).toBe("vertical");
    expect(handle.getAttribute("aria-controls")).toBeTruthy();
    await userEvent.tab();
    expect(document.activeElement).toBe(handle);
    const group = document.querySelector('[data-slot="resizable-panel-group"]')!;
    expect(group.classList.contains("h-40")).toBe(true);
    expect(group.classList.contains("h-full")).toBe(false);
  });
});

describe("Separator and Skeleton", () => {
  it("stay out of the way of a screen reader, unless the line means something", () => {
    const { rerender } = render(<><Separator className="h-0.5" /><Skeleton data-testid="wait" className="h-4 rounded-full" /></>);
    expect(screen.queryByRole("separator")).toBeNull();
    expect(screen.getByTestId("wait").getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByTestId("wait").classList.contains("rounded-lg")).toBe(false);
    rerender(<Separator decorative={false} orientation="vertical" />);
    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe("vertical");
  });
});

describe("PageHeader", () => {
  it("has one h1, goes through onNavigate, and marks the open view", () => {
    const onNavigate = vi.fn();
    render(
      <PageHeader
        title="Website"
        description="Everything for the launch."
        back={{ label: "Projects", href: "/projects" }}
        tabs={[{ label: "Tasks", href: "/projects/1", count: 0 }, { label: "Files", href: "/projects/1/files" }]}
        current="/projects/1"
        onNavigate={onNavigate}
      />,
    );
    expect(screen.getAllByRole("heading").map((h) => [h.tagName, h.textContent])).toEqual([["H1", "Website"]]);
    expect(screen.queryByRole("button")).toBeNull();
    const views = within(screen.getByRole("navigation", { name: "Views" }));
    expect(views.getByRole("link", { name: /^Tasks/ }).getAttribute("aria-current")).toBe("page");
    expect(views.getByRole("link", { name: "Files" }).getAttribute("aria-current")).toBeNull();
    fireEvent.click(screen.getByRole("link", { name: "Projects" }));
    fireEvent.click(views.getByRole("link", { name: "Files" }));
    expect(onNavigate.mock.calls).toEqual([["/projects"], ["/projects/1/files"]]);
    /* A new tab is the browser's. */
    fireEvent.click(views.getByRole("link", { name: "Files" }), { metaKey: true });
    expect(onNavigate).toHaveBeenCalledTimes(2);
  });

  it("keeps the main action in sight and a destructive one in the menu", async () => {
    const [onNew, onShare, onDelete] = [vi.fn(), vi.fn(), vi.fn()];
    render(
      <PageHeader
        title="Website"
        action={{ label: "New task", onSelect: onNew }}
        actions={[{ label: "Share", onSelect: onShare }, { label: "Delete", onSelect: onDelete, destructive: true }]}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "New task" }));
    await userEvent.click(screen.getByRole("button", { name: "Share" }));
    expect(onNew).toHaveBeenCalledOnce();
    expect(onShare).toHaveBeenCalledOnce();
    expect(screen.queryByRole("button", { name: "Delete" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "More actions" }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Delete" }));
    await waitFor(() => expect(onDelete).toHaveBeenCalledOnce());
  });
});
