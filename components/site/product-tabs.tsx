"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

/**
 * What is in a product, one kind at a time. The open tab is in the address, so it can be
 * linked and the Back button comes back to it. The first tab has the bare address.
 */
export function ProductTabs({ home, label, tabs }: { /** The address of the product. */ home: string; label: string; tabs: ProductTab[] }) {
  const hash = useSyncExternalStore(subscribe, () => tabOf(home), () => "");
  const open = tabs.find((tab) => tab.id === hash) ?? tabs[0];
  const show = (id: string) => {
    window.history.replaceState(null, "", `${location.pathname}${location.search}${id === tabs[0].id ? "" : `#${id}`}`);
    window.dispatchEvent(new Event(CHANGED));
  };

  /* On a phone the row is wider than the screen. Bring the open tab into it, without moving the page. */
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = row.current;
    const tab = box?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!box || !tab) return;
    const a = tab.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (a.left < b.left || a.right > b.right) box.scrollLeft += a.left - b.left - (b.width - a.width) / 2;
  }, [open.id]);

  return (
    <Tabs value={open.id} onValueChange={show} className="gap-4 sm:gap-5">
      {/* The room around the row is for the focus outline, which a box that scrolls would cut. */}
      <div ref={row} className="-mx-5 overflow-x-auto px-5 pt-1 [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:-mx-14 lg:px-14 [&::-webkit-scrollbar]:hidden">
        <TabsList variant="line" aria-label={label} className="flex w-max gap-6 border-b-0">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id} className="h-11 text-[15px]">
              {tab.label}
              {tab.count !== undefined && <span className="text-[13px] font-normal tabular-nums">{tab.count}</span>}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {/* All of them stay on the page, so a preview keeps the view someone picked. Pictures in a closed one don't load. */}
      {tabs.map((tab) => (
        <TabsContent key={tab.id} value={tab.id} forceMount className="min-w-0 data-[state=inactive]:hidden">
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
