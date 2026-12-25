"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";

import { OPEN_SEARCH } from "@/components/site/search";
import { SidebarContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub } from "@/components/ui/sidebar";
import { readNavIcon, type IconNav } from "@/lib/icon-nav";
import { cn } from "@/lib/utils";

import { IconLink } from "./icon-link";
import { inReach, useSlashKey } from "./slash-key";

const ALL = "/icons";

/**
 * The sidebar of the icons. The page already shows and searches every icon, so
 * this lists only the categories, and marks the one that is in sight. On the page
 * of an icon its own category is open, with its neighbours in it.
 */
export function IconSidebar({ groups, path, menu }: { groups: IconNav; path: string; menu: boolean }) {
  const list = path === ALL;
  const box = useRef<HTMLDivElement>(null);
  const inSight = useCategoryInSight(list && !menu);
  const here = list ? undefined : groups.find((g) => g.items.some((i) => `${ALL}/${readNavIcon(i).name}` === path))?.id;

  /* The page of an icon has no search field, so the key opens the search of the site. The list has its own. */
  useSlashKey(() => {
    if (list || menu || !inReach(box.current)) return false;
    window.dispatchEvent(new CustomEvent(OPEN_SEARCH, { detail: "" }));
    return true;
  });

  /* A long category can hold the icon out of sight. This moves the sidebar's own scroll, never the page. */
  useLayoutEffect(() => {
    const on = box.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!box.current || !on || menu) return;
    const a = on.getBoundingClientRect();
    const b = box.current.getBoundingClientRect();
    if (a.top < b.top + 8 || a.bottom > b.bottom - 8) box.current.scrollTop += a.top - b.top - (b.height - a.height) / 2;
  }, [path, menu]);

  return (
    <SidebarContent ref={box} className={cn("py-3", menu && "flex-none overflow-visible px-3")}>
      <nav aria-label="Icons" className="grid grid-cols-[minmax(0,1fr)]">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={list && !inSight} aria-current={list ? "page" : undefined}>
              <Link href={ALL}>
                <Label count={groups.reduce((n, g) => n + g.items.length, 0)}>All icons</Label>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          {groups.map((g) => (
            <SidebarMenuItem key={g.id}>
              <SidebarMenuButton asChild isActive={g.id === inSight} aria-current={g.id === inSight ? "location" : undefined} className={cn(g.id === here && "font-medium text-ink")}>
                {/* On the list only the end of the address changes, so the style someone picked stays. */}
                <Link href={`${list ? "" : ALL}#icons-${g.id}`}>
                  <Label count={g.items.length}>{g.label}</Label>
                </Link>
              </SidebarMenuButton>
              {g.id === here && (
                <SidebarMenuSub aria-label={g.label} className="gap-0 pb-2">
                  {g.items.map(readNavIcon).map((i) => (
                    <SidebarMenuItem key={i.name}>
                      <SidebarMenuButton asChild isActive={path === `${ALL}/${i.name}`}>
                        <IconLink href={`${ALL}/${i.name}`}>
                          <span>{i.title}</span>
                        </IconLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenuSub>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </nav>
    </SidebarContent>
  );
}

function Label({ count, children }: { count: number; children: React.ReactNode }) {
  return (
    <>
      <span className="flex-1">{children}</span>
      <span className="font-mono text-[11.5px] font-normal text-ink-2 tabular-nums">{count}</span>
    </>
  );
}

/** The category whose heading was the last to pass the top of the window. None at the start of the page, or while someone searches. */
function useCategoryInSight(on: boolean) {
  const [id, setId] = useState<string>();
  useEffect(() => {
    if (!on) return;
    let frame = 0;
    const look = () => {
      frame = 0;
      const passed = [...document.querySelectorAll<HTMLElement>("[data-icon-category]")].filter((s) => s.getBoundingClientRect().top < 140);
      setId(passed.at(-1)?.dataset.iconCategory);
    };
    const soon = () => void (frame ||= requestAnimationFrame(look));
    /* A search changes how tall the page is, without a scroll. */
    const size = new ResizeObserver(soon);
    size.observe(document.body);
    window.addEventListener("scroll", soon, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      window.removeEventListener("scroll", soon);
    };
  }, [on]);
  return on ? id : undefined;
}
