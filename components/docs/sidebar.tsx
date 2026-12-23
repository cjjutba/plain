"use client";

import { Suspense, useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { AppWindowIcon } from "@/components/icons/app-window";
import { BlocksIcon } from "@/components/icons/blocks";
import { BookOpenIcon } from "@/components/icons/book-open";
import { ChevronRightIcon } from "@/components/icons/chevron-right";
import { GridIcon } from "@/components/icons/grid";
import { ShapesIcon } from "@/components/icons/shapes";
import { SwatchBookIcon } from "@/components/icons/swatch-book";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Sidebar, SidebarContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub } from "@/components/ui/sidebar";
import type { NavIndex } from "@/lib/catalog";
import { cn } from "@/lib/utils";

type Section = {
  id: string;
  title: string;
  /** Where the title goes. The arrow beside it opens and closes the list. */
  href: string;
  /** Solid when its title is the page you are on. */
  icon: ComponentType<{ variant?: "outline" | "solid" }>;
  /** A number beside the title. */
  count?: number;
  /** Empty when the section is a single page. It then has no arrow. */
  links: { href: string; title: string; /** A label above the first link of each group. */ group?: string }[];
};

function sections(index: NavIndex): Section[] {
  /* A to Z, the way the components are listed. The search still groups them. */
  const blocks = index.blocks.flatMap((g) => g.items).sort((a, b) => a.title.localeCompare(b.title));
  const screens = index.screens.flatMap((g) => g.items.map((s) => ({ href: `/screens/${s.name}`, title: s.title, group: g.label })));
  return [
    { id: "docs", title: "Docs", href: "/docs", icon: BookOpenIcon, links: index.docs },
    { id: "design", title: "Design system", href: "/design-system", icon: SwatchBookIcon, links: index.design },
    {
      id: "components",
      title: "Components",
      href: "/components",
      icon: GridIcon,
      count: index.count,
      links: index.components.map((c) => ({ href: `/components/${c.name}`, title: c.title })),
    },
    {
      id: "blocks",
      title: "Blocks",
      href: "/blocks",
      icon: BlocksIcon,
      count: blocks.length,
      links: blocks.map((b) => ({ href: `/blocks/${b.name}`, title: b.title })),
    },
    {
      id: "screens",
      title: "Screens",
      href: "/screens",
      icon: AppWindowIcon,
      count: screens.length,
      links: screens,
    },
    { id: "icons", title: "Icons", href: "/icons", icon: ShapesIcon, count: index.icons, links: [] },
  ];
}

function Tree({ index, path, className }: { index: NavIndex; path: string; className?: string }) {
  const tree = sections(index);
  const here = tree.find((s) => s.href === path || s.links.some((l) => l.href === path))?.id;
  const [opened, setOpened] = useState<string[]>(here ? [here] : []);
  const open = (id: string) => setOpened((o) => (o.includes(id) ? o : [...o, id]));
  const scroller = useRef<HTMLDivElement>(null);

  /*
   * Only the section you are in starts open, so the long list of components never
   * pushes the blocks out of sight. Moving to another section closes the rest, and
   * moving inside one leaves alone whatever was opened by hand.
   */
  const [seen, setSeen] = useState({ path, here });
  if (seen.path !== path) {
    setSeen({ path, here });
    if (here && here !== seen.here) setOpened([here]);
    else if (here) open(here);
  }

  /* Keep the current link in view. This moves the sidebar's own scroll, never the page. */
  useEffect(() => {
    const box = scroller.current;
    const on = box?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!box || !on) return;
    const a = on.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (a.top < b.top + 8 || a.bottom > b.bottom - 8) box.scrollTop += a.top - b.top - (b.height - a.height) / 2;
  }, [path]);

  return (
    <Sidebar role="none" className={cn("w-full", className)}>
      <SidebarContent ref={scroller} className="py-4">
        <nav aria-label="Docs and components">
          <SidebarMenu className="gap-1">
            {tree.map((s) => {
              const isOpen = opened.includes(s.id);
              /* The title is the current page only when no link under it is. */
              const active = path === s.href && !s.links.some((l) => l.href === path);
              return (
                <Collapsible key={s.id} asChild open={isOpen} onOpenChange={(next) => (next ? open(s.id) : setOpened((o) => o.filter((x) => x !== s.id)))}>
                  <SidebarMenuItem className="group/section">
                    {/* One highlight for the whole row. The title inside opens the page, the arrow opens and closes the list. */}
                    <div
                      data-active={active}
                      className="group/row flex items-center rounded-lg transition-colors hover:bg-hover data-[active=true]:bg-raised data-[active=true]:shadow-raised"
                    >
                      <SidebarMenuButton
                        asChild
                        isActive={active}
                        className={cn(
                          "min-w-0 flex-1 font-medium text-ink hover:bg-transparent data-[active=true]:bg-transparent data-[active=true]:shadow-none",
                          s.links.length > 0 && "rounded-r-none",
                        )}
                      >
                        <Link href={s.href} onClick={() => open(s.id)}>
                          <s.icon variant={active ? "solid" : "outline"} />
                          <span className="flex-1">{s.title}</span>
                          {s.count !== undefined && (
                            /* With no arrow beside the link, the margin keeps the counts in one line. */
                            <span className={cn("font-mono text-[11.5px] font-normal text-ink-2 tabular-nums", !s.links.length && "mr-8")}>{s.count}</span>
                          )}
                        </Link>
                      </SidebarMenuButton>
                      {s.links.length > 0 && (
                        <CollapsibleTrigger
                          aria-label={`${isOpen ? "Collapse" : "Expand"} ${s.title}`}
                          className="grid h-nav w-8 shrink-0 place-items-center rounded-l-none rounded-r-lg text-ink-3 transition-colors group-hover/row:text-ink-2 hover:text-ink! focus-ring"
                        >
                          <ChevronRightIcon play="none" className="size-3.5 transition-transform duration-200 group-data-[state=open]/section:rotate-90 motion-reduce:transition-none" />
                        </CollapsibleTrigger>
                      )}
                    </div>
                    {s.links.length > 0 && (
                      <CollapsibleContent className="-mr-1">
                        <SidebarMenuSub className="pr-1 pb-2">
                          {s.links.map((l, n) => (
                            <SidebarMenuItem key={l.href}>
                              {l.group && l.group !== s.links[n - 1]?.group && (
                                <span className="block px-3 pt-3 pb-1 text-[12px] text-ink-2">{l.group}</span>
                              )}
                              <SidebarMenuButton asChild isActive={path === l.href}>
                                <Link href={l.href}>
                                  <span>{l.title}</span>
                                </Link>
                              </SidebarMenuButton>
                            </SidebarMenuItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    )}
                  </SidebarMenuItem>
                </Collapsible>
              );
            })}
          </SidebarMenu>
        </nav>
      </SidebarContent>
    </Sidebar>
  );
}

function Live(props: { index: NavIndex; className?: string }) {
  return <Tree {...props} path={usePathname()} />;
}

/*
 * The one tree for the docs, the design system, every component, block and screen, and the icons. A section
 * title opens that section's first page, and the arrow beside it opens and
 * closes the list. It is the Sidebar component from the kit, with Collapsible
 * around each section.
 */
export function DocsSidebar(props: { index: NavIndex; className?: string }) {
  return (
    <Suspense fallback={<Tree {...props} path="" />}>
      <Live {...props} />
    </Suspense>
  );
}
