"use client";

import { Suspense, useSyncExternalStore } from "react";
import { Tabs as TabsPrimitive } from "radix-ui";

import { Tabs, TabsContent } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

import { PILL } from "./filter-row";
import { useKeepInRow } from "./keep-in-row";

export type ProductTab = { id: string; label: string; count?: number; content: React.ReactNode };

/* replaceState tells nobody, so a change made here is told by hand. */
const CHANGED = "plain:product-tab";
const subscribe = (tell: () => void) => {
  for (const event of ["hashchange", "popstate", CHANGED]) window.addEventListener(event, tell);
  return () => {
    for (const event of ["hashchange", "popstate", CHANGED]) window.removeEventListener(event, tell);
  };
};

/* The tab of each product that was open last. A dialog over the page has an address of its own, and the tab under it stays. */
const kept = new Map<string, string>();
const tabOf = (home: string) => {
  if (location.pathname === home) kept.set(home, location.hash.slice(1));
  return kept.get(home) ?? "";
};

/** Opens a tab of the product whose page is open. The first one has the bare address. */
export function openTab(id?: string) {
  window.history.replaceState(null, "", `${location.pathname}${location.search}${id ? `#${id}` : ""}`);
  window.dispatchEvent(new Event(CHANGED));
}

/**
 * What is in a product, one kind at a time. The open tab is in the address, so it can be
 * linked and the Back button comes back to it. The first tab has the bare address.
 */
export function ProductTabs({ home, label, tabs }: { /** The address of the product. */ home: string; label: string; tabs: ProductTab[] }) {
  const hash = useSyncExternalStore(subscribe, () => tabOf(home), () => "");
  const open = tabs.find((tab) => tab.id === hash) ?? tabs[0];
  const show = (id: string) => openTab(id === tabs[0].id ? undefined : id);

  /* On a phone the row is wider than the screen. */
  const row = useKeepInRow<HTMLDivElement>('[aria-selected="true"]', open.id);

  return (
    <Tabs value={open.id} onValueChange={show} className="gap-4">
      {/* The room around the row is for the focus outline, which a box that scrolls would cut. */}
      <div ref={row} className="-mx-5 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-6 lg:px-6 [&::-webkit-scrollbar]:hidden">
        <TabsPrimitive.List aria-label={label} className="flex w-max gap-0.5">
          {tabs.map((tab) => (
            <TabsPrimitive.Trigger key={tab.id} value={tab.id} className={cn(PILL, "gap-1.5")}>
              {tab.label}
              {tab.count !== undefined && <span className="text-[13px] font-normal tabular-nums">{tab.count}</span>}
            </TabsPrimitive.Trigger>
          ))}
        </TabsPrimitive.List>
      </div>
      {/* All of them stay on the page, so a preview keeps the view someone picked. Pictures in a closed one don't load. The large lists have a boundary each, so the page sends them last and the top of it shows before they are here. */}
      {tabs.map((tab) => (
        <TabsContent key={tab.id} value={tab.id} forceMount className="min-w-0 data-[state=inactive]:hidden">
          <Suspense fallback={<div aria-busy className="min-h-dvh" />}>{tab.content}</Suspense>
        </TabsContent>
      ))}
    </Tabs>
  );
}
