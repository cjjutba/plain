import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarTrigger } from "@/components/ui/menubar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { followLink } from "@/lib/block-utils";

const item = (name: string) => screen.getByRole("menuitem", { name });

describe("DropdownMenu", () => {
  function Account({ onNavigate, onSelect }: { onNavigate?: (href: string) => void; onSelect?: (event: Event) => void }) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger>Account</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem asChild onSelect={onSelect}>
            <a href="#plans" onClick={(event) => followLink(event, "#plans", onNavigate)}>Plans</a>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  it.each(["mouse", "keyboard"])("closes when a link in it goes to the router, by %s", async (by) => {
    const onNavigate = vi.fn();
    render(<Account onNavigate={onNavigate} />);
    await userEvent.click(screen.getByRole("button", { name: "Account" }));
    if (by === "mouse") await userEvent.click(item("Plans"));
    else await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(onNavigate.mock.calls).toEqual([["#plans"]]);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("stays open when onSelect asks for it, and the link still works", async () => {
    const onNavigate = vi.fn();
    render(<Account onNavigate={onNavigate} onSelect={(event) => event.preventDefault()} />);
    await userEvent.click(screen.getByRole("button", { name: "Account" }));
    await userEvent.click(item("Plans"));
    expect(onNavigate).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).not.toBeNull();
  });
});

describe("ContextMenu", () => {
  function File({ onOpen, onDelete }: { onOpen?: () => void; onDelete?: () => void }) {
    const [pinned, setPinned] = React.useState(false);
    return (
      <ContextMenu>
        <ContextMenuTrigger>notes.md</ContextMenuTrigger>
        <ContextMenuContent className="w-80">
          <ContextMenuItem onSelect={onOpen}>Open</ContextMenuItem>
          <ContextMenuItem disabled onSelect={onDelete}>Delete</ContextMenuItem>
          <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>Pinned</ContextMenuCheckboxItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
            <ContextMenuSubContent><ContextMenuItem>Archive</ContextMenuItem></ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>
    );
  }
  const open = () => fireEvent.contextMenu(screen.getByText("notes.md"));

  it("opens on a right click, and works from the keyboard", async () => {
    const [onOpen, onDelete] = [vi.fn(), vi.fn()];
    render(<File onOpen={onOpen} onDelete={onDelete} />);
    expect(screen.queryByRole("menu")).toBeNull();
    open();
    expect(screen.getByRole("menu").classList.contains("w-80")).toBe(true);
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(document.activeElement).toBe(item("Open")));
    await userEvent.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(screen.getByRole("menuitemcheckbox", { name: "Pinned" }));
    await userEvent.keyboard("{ArrowDown}{ArrowRight}");
    await waitFor(() => expect(document.activeElement).toBe(item("Archive")));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(onDelete).not.toHaveBeenCalled();
  });

  it("runs an item and remembers a check", async () => {
    const onOpen = vi.fn();
    render(<File onOpen={onOpen} />);
    open();
    await userEvent.click(item("Open"));
    expect(onOpen).toHaveBeenCalledOnce();
    open();
    await userEvent.click(screen.getByRole("menuitemcheckbox", { name: "Pinned" }));
    open();
    expect(screen.getByRole("menuitemcheckbox", { name: "Pinned" }).getAttribute("aria-checked")).toBe("true");
  });
});

describe("Menubar", () => {
  it("is one tab stop whose arrows go along the bar, open menus too", async () => {
    const onNew = vi.fn();
    render(
      <Menubar aria-label="Main">
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent><MenubarItem onSelect={onNew}>New</MenubarItem></MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarRadioGroup value="list">
              <MenubarRadioItem value="list">List</MenubarRadioItem>
              <MenubarRadioItem value="board">Board</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu><MenubarTrigger disabled>Help</MenubarTrigger></MenubarMenu>
      </Menubar>,
    );
    expect(screen.getByRole("menubar", { name: "Main" })).toBeTruthy();
    await userEvent.tab();
    expect(document.activeElement).toBe(item("File"));
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(document.activeElement).toBe(item("New")));
    await userEvent.keyboard("{ArrowRight}");
    const list = await screen.findByRole("menuitemradio", { name: "List" });
    expect(list.getAttribute("aria-checked")).toBe("true");
    expect(screen.queryByRole("menuitem", { name: "New" })).toBeNull();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(document.activeElement).toBe(item("View")));
    await userEvent.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(item("File"));
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(onNew).toHaveBeenCalledOnce());
  });
});

describe("Menubar, while a menu fades out", () => {
  /* jsdom has no animations. With this a closed menu stays until its animation ends, as it does in a browser. */
  const real = window.getComputedStyle;
  afterEach(() => void (window.getComputedStyle = real));

  it("keeps the next menu open, and Escape closes it", async () => {
    window.getComputedStyle = (node, pseudo) => {
      const style = real(node, pseudo);
      const name = () => ((node as HTMLElement).dataset?.state === "closed" ? "out" : "in");
      return new Proxy(style, {
        get(target, key) {
          const value: unknown = Reflect.get(target, key, target);
          return key === "animationName" ? name() : typeof value === "function" ? value.bind(target) : value;
        },
      });
    };
    render(
      <Menubar aria-label="Main">
        {["File", "Edit", "View"].map((name) => (
          <MenubarMenu key={name}>
            <MenubarTrigger>{name}</MenubarTrigger>
            <MenubarContent><MenubarItem>{name} row</MenubarItem></MenubarContent>
          </MenubarMenu>
        ))}
      </Menubar>,
    );
    await userEvent.click(item("File"));
    await userEvent.keyboard("{ArrowDown}");
    for (const name of ["Edit", "View"]) {
      await userEvent.keyboard("{ArrowRight}");
      await act(() => new Promise<void>((done) => setTimeout(done, 20)));
      expect(item(name).getAttribute("aria-expanded"), name).toBe("true");
      expect(screen.getByRole("menu", { name }).contains(document.activeElement), name).toBe(true);
    }
    /* Back to one that is still fading out. */
    await userEvent.keyboard("{ArrowLeft}");
    await act(() => new Promise<void>((done) => setTimeout(done, 20)));
    expect(item("Edit").getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("menu", { name: "Edit" }).contains(document.activeElement)).toBe(true);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(item("Edit").getAttribute("aria-expanded")).toBe("false"));
  });
});

describe("NavigationMenu", () => {
  it("opens a panel of links from the keyboard, and marks the page you are on", async () => {
    render(
      <NavigationMenu aria-label="Main">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Product</NavigationMenuTrigger>
            <NavigationMenuContent><NavigationMenuLink href="/board">Board</NavigationMenuLink></NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink active href="/pricing" className="px-9">Pricing</NavigationMenuLink></NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>,
    );
    expect(screen.getByRole("navigation", { name: "Main" })).toBeTruthy();
    const pricing = screen.getByRole("link", { name: "Pricing" });
    expect(pricing.getAttribute("aria-current")).toBe("page");
    expect(pricing.classList.contains("px-9")).toBe(true);
    expect(pricing.classList.contains("px-3")).toBe(false);

    const product = screen.getByRole("button", { name: "Product" });
    product.focus();
    await userEvent.keyboard("{Enter}");
    expect(product.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("link", { name: "Board" }).getAttribute("href")).toBe("/board");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(product.getAttribute("aria-expanded")).toBe("false"));
  });
});

describe("HoverCard", () => {
  it("opens for the keyboard too, leaves the focus on the link, and closes again", async () => {
    render(
      <>
        <HoverCard openDelay={0} closeDelay={0}>
          <HoverCardTrigger href="/jo">@jo</HoverCardTrigger>
          <HoverCardContent className="w-96">Joined in 2024</HoverCardContent>
        </HoverCard>
        <button>After</button>
      </>,
    );
    await userEvent.tab();
    const card = await screen.findByText("Joined in 2024");
    expect(card.classList.contains("w-96")).toBe(true);
    expect(card.classList.contains("w-72")).toBe(false);
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "@jo" }));
    await userEvent.tab();
    await waitFor(() => expect(screen.queryByText("Joined in 2024")).toBeNull());
  });
});
