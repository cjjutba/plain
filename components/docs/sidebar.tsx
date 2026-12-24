"use client";

import { Suspense, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ChevronRightIcon } from "@/components/icons/chevron-right";
import { ProBadge } from "@/components/site/pro-badge";
import { OPEN_SEARCH } from "@/components/site/search";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { SearchField } from "@/components/ui/search-field";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import type { NavIndex } from "@/lib/catalog";
import { dropFoldStyle, getFolds, getServerFolds, setFolded, subscribeFolds } from "@/lib/folds";
import type { IconNav } from "@/lib/icons";
import type { ProNav, ProNavGroup } from "@/lib/pro-nav";
import { cn } from "@/lib/utils";

import { usePeek, type PeekItem } from "./peek";

type Item = {
  href: string;
  /** The registry name, which the other names people use point at. */
  name?: string;
  title: string;
  /** The title without the word its group already says: "Pill" under Auth. */
  label: string;
  /** What to show when it is pointed at. */
  peek?: PeekItem;
  /** It comes with Plain Pro. */
  pro?: boolean;
  /** More words that find it. */
  words?: string;
};
type Group = { id: string; label: string; items: Item[]; /** Its own page, or its place on the page with everything. */ href?: string; /** All of it comes with Plain Pro. */ pro?: boolean };
type Section = {
  id: string;
  title: string;
  /** What the filter and its messages call the things in it. */
  noun: string;
  /** Its groups start shut, because each one has a page and the list would be very long. */
  shut?: boolean;
  /** The page that shows all of them. */
  all?: { href: string; title: string; count: number };
  groups: Group[];
};
/** Other names for things, by what people call them. */
export type NavAliases = Record<string, string[]>;

const under = (path: string, href: string) => path === href || path.startsWith(`${href}/`);
const byTitle = (a: Item, b: Item) => a.title.localeCompare(b.title);

function without(title: string, group: string) {
  const end = ` ${group.toLowerCase()}`;
  return title.toLowerCase().endsWith(end) ? title.slice(0, -end.length) : title;
}

const proGroup = (g: ProNavGroup): Group => ({
  id: g.id,
  label: g.label,
  href: g.href,
  pro: true,
  items: g.items.map((i) => ({ href: i.href, title: i.title, label: without(i.title, g.label), words: i.words, pro: true, peek: i.picture ? { src: i.picture, title: i.title, width: 1440, pro: true } : undefined })),
});
/** Pro comes after what is free, in a list that has both. */
const withPro = (groups: Group[], pro: ProNavGroup[]) => [...groups, ...pro.map(proGroup)];
const total = (groups: Group[]) => groups.reduce((n, g) => n + g.items.length, 0);

/** The section a page is in. */
function sectionAt(path: string, index: NavIndex, pro: ProNav, icons: IconNav): Section | null {
  const product = pro.products.find((p) => under(path, p.href));
  if (product)
    return {
      id: product.href,
      title: product.title,
      noun: "parts",
      all: { href: product.href, title: product.title, count: product.groups.reduce((n, g) => n + g.items.length, 0) },
      groups: product.groups.map(proGroup),
    };
  if (under(path, "/components"))
    return {
      id: "components",
      title: "Components",
      noun: "components",
      all: { href: "/components", title: "All components", count: index.count + total(pro.components.map(proGroup)) },
      groups: withPro(
        index.groups.map((g) => ({
          id: g.id,
          label: g.label,
          href: `/components#${g.id}`,
          items: g.items.map((c) => ({ href: `/components/${c.name}`, name: c.name, title: c.title, label: c.title })).sort(byTitle),
        })),
        pro.components,
      ),
    };
  if (under(path, "/blocks"))
    return {
      id: "blocks",
      title: "Blocks",
      noun: "blocks",
      shut: true,
      all: { href: "/blocks", title: "All blocks", count: index.blocks.reduce((n, g) => n + g.items.length, 0) + total(pro.blocks.map(proGroup)) },
      groups: withPro(
        index.blocks.map((g) => ({
          id: g.id,
          label: g.label,
          href: `/blocks/${g.id}`,
          items: g.items
            .map((b) => ({ href: `/blocks/${b.name}`, name: b.name, title: b.title, label: b.title, peek: { src: `/view/${b.name}`, title: b.title, width: b.width } }))
            .sort(byTitle),
        })),
        pro.blocks,
      ),
    };
  if (under(path, "/screens"))
    return {
      id: "screens",
      title: "Screens",
      noun: "screens",
      shut: true,
      all: { href: "/screens", title: "All screens", count: index.screens.reduce((n, g) => n + g.items.length, 0) + total(pro.screens.map(proGroup)) },
      groups: withPro(
        index.screens.map((g) => ({
          id: g.id,
          label: g.label,
          href: `/screens/${g.id}`,
          items: g.items
            .map((s) => ({
              href: `/screens/${s.name}`,
              name: s.name,
              title: s.title,
              label: without(s.title, g.label),
              peek: { src: `/view/${s.name}${s.mode ? `?mode=${s.mode}` : ""}`, title: s.title, width: 1280 },
            }))
            .sort(byTitle),
        })),
        pro.screens,
      ),
    };
  if (under(path, "/icons"))
    return {
      id: "icons",
      title: "Icons",
      noun: "icons",
      all: { href: "/icons", title: "All icons", count: index.icons },
      groups: icons.map((g) => ({ id: g.id, label: g.label, href: `/icons#icons-${g.id}`, items: g.items.map((i) => ({ href: `/icons/${i.name}`, title: i.title, label: i.title, words: i.words })).sort(byTitle) })),
    };
  if (under(path, "/docs") || under(path, "/design-system"))
    return {
      id: "docs",
      title: "Docs",
      noun: "docs",
      groups: [
        { id: "docs", label: "Docs", href: "/docs", items: index.docs.map((l) => ({ ...l, label: l.title })) },
        { id: "design", label: "Design system", href: "/design-system", items: index.design.map((l) => ({ ...l, label: l.title })) },
      ],
    };
  return null;
}

/* Colour is spelled both ways, so either one finds it. */
const plain = (text: string) => text.toLowerCase().replaceAll("colour", "color");
const wordsOf = (text: string) => plain(text).split(/[^a-z0-9]+/).filter(Boolean);

type Hit = Item & { rank: number; /** The other name that found it. */ via?: string };

/** Lower is better: the start of the title, then any word in it, then another name for it. */
function match(item: Item, query: string, aliases: NavAliases): Hit | null {
  const asked = wordsOf(query);
  const words = wordsOf(`${item.title} ${item.name ?? ""}`);
  const typed = asked.join(" ");
  const title = wordsOf(item.title);
  /* "codeblock" is "code block". */
  if (title.join(" ").startsWith(typed) || title.join("").startsWith(asked.join(""))) return { ...item, rank: 0 };
  if (asked.every((a) => words.some((w) => w.startsWith(a)))) return { ...item, rank: 1 };
  if (typed.length < 3) return null;
  if (item.words && asked.every((a) => wordsOf(item.words!).some((w) => w.startsWith(a)))) return { ...item, rank: 30 };
  if (!item.name) return null;
  let best: Hit | null = null;
  for (const [phrase, names] of Object.entries(aliases)) {
    const at = phrase.startsWith(typed) ? names.indexOf(item.name) : -1;
    /* A whole name beats the start of one, and the first thing it names beats the next. */
    const rank = (phrase === typed ? 2 : 20) + at;
    if (at >= 0 && (!best || rank < best.rank)) best = { ...item, rank, via: phrase };
  }
  return best;
}

function filter(groups: Group[], query: string, aliases: NavAliases): (Omit<Group, "items"> & { items: Hit[] })[] {
  const find = (q: string) =>
    groups
      .map((g) => ({ ...g, items: g.items.flatMap((i) => match(i, q, aliases) ?? []).sort((a, b) => a.rank - b.rank) }))
      .filter((g) => g.items.length)
      .sort((a, b) => a.items[0].rank - b.items[0].rank);
  const found = find(query);
  /* "modals" is "modal". */
  return found.length || !/\w{3,}s$/i.test(query) ? found : find(query.slice(0, -1));
}

/* Places where a slash is something you type. */
const TYPING = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]';

type TreeProps = { section: Section; path: string; aliases: NavAliases; /** In the phone menu: taller rows, and the menu scrolls. */ menu: boolean };

function Tree({ section, path, aliases, menu }: TreeProps) {
  const id = useId();
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const searchAll = useRef<HTMLButtonElement>(null);
  const peek = usePeek(path);

  /* What someone folds stays folded. The group you are in opens anyway, until it is folded by hand on this page. */
  const folds = useSyncExternalStore(subscribeFolds, getFolds, getServerFolds);
  const [foldedHere, setFoldedHere] = useState(false);
  /* Only a press moves a group. One that was folded before is simply shut. */
  const [pressed, setPressed] = useState(false);
  useEffect(dropFoldStyle, []);

  /* A new page starts with the whole list again, so the page you are on is always in it. */
  const [seen, setSeen] = useState(path);
  if (seen !== path) {
    setSeen(path);
    setQuery("");
    setFoldedHere(false);
    setPressed(false);
  }

  const asked = wordsOf(query).length ? query.trim() : "";
  const groups = useMemo(
    () => (asked ? filter(section.groups, asked, aliases) : section.groups.filter((g) => g.items.length).map((g) => ({ ...g, items: g.items as Hit[] }))),
    [section, asked, aliases],
  );
  const best = asked ? groups[0]?.items[0] : undefined;
  const here = section.groups.find((g) => g.href === path || g.items.some((i) => i.href === path))?.id;
  const nameOf = (id: string) => `${section.id}/${id}`;
  /* What is saved is the groups that are not the way they start, under a name of its own for the ones that start shut. */
  const savedAs = (id: string) => (section.shut ? `open-${nameOf(id)}` : nameOf(id));
  const isOpen = (id: string) => !!asked || (id === here ? !foldedHere : folds.includes(savedAs(id)) === !!section.shut);

  const fold = (id: string, open: boolean, group: HTMLElement | null) => {
    setPressed(true);
    if (id === here) setFoldedHere(!open);
    setFolded(savedAs(id), open === !!section.shut);
    /* Its name may be held at the top while its list is scrolled away. Go back to its start, or the name would leave with the list. */
    const box = menu ? scroller.current?.closest("[role=dialog]") : scroller.current;
    if (open || !box || !group) return;
    const above = box.getBoundingClientRect().top - group.getBoundingClientRect().top;
    if (above > 0) box.scrollTop -= above;
  };
  const count = groups.reduce((n, g) => n + g.items.length, 0);

  /* Keep the current link in view. This moves the sidebar's own scroll, never the page. */
  useLayoutEffect(() => {
    const box = scroller.current;
    if (!box || menu) return;
    if (asked) return void (box.scrollTop = 0);
    const on = box.querySelector<HTMLElement>('[aria-current="page"]');
    if (!on) return;
    const a = on.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    /* 40 is the group name that stays at the top. */
    if (a.top < b.top + 40 || a.bottom > b.bottom - 8) box.scrollTop += a.top - b.top - (b.height - a.height) / 2;
  }, [path, asked, menu]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.defaultPrevented || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof Element && e.target.closest(TYPING)) return;
      /* Hidden on a small screen, and behind a dialog the key is not ours. */
      if (!input.current?.checkVisibility() || input.current.closest("[aria-hidden=true], [inert]")) return;
      e.preventDefault();
      input.current.focus();
      input.current.select();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* The arrow keys walk from the field through the group names and the links, and back. Tab still works on all of them. */
  const onArrow = (e: React.KeyboardEvent) => {
    if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.nativeEvent.isComposing) return;
    const stops = [input.current, ...(list.current?.querySelectorAll<HTMLElement>("a, button") ?? [])];
    const next = stops[stops.indexOf(e.target as HTMLInputElement) + (e.key === "ArrowDown" ? 1 : -1)];
    if (!stops.includes(e.target as HTMLInputElement)) return;
    e.preventDefault();
    next?.focus();
  };

  const onFieldKey = (e: React.KeyboardEvent) => {
    if (e.key !== "Enter" || !asked || e.nativeEvent.isComposing) return;
    e.preventDefault();
    if (best) list.current?.querySelector<HTMLElement>("a")?.click();
    else searchAll.current?.click();
  };

  return (
    <div onKeyDown={onArrow} className="flex min-h-0 flex-1 flex-col">
      <SidebarHeader className={cn("pb-2", menu && "px-4 pt-4")}>
        <SearchField
          ref={input}
          value={query}
          onValueChange={setQuery}
          onKeyDown={onFieldKey}
          placeholder={`Filter ${section.noun}`}
          aria-label={`Filter ${section.noun}`}
          aria-keyshortcuts={menu ? undefined : "/"}
          shortcut={menu ? undefined : "/"}
          className={cn(menu && "h-10")}
        />
        <p role="status" className="sr-only">
          {asked && (best ? `${count} ${count === 1 ? "match" : "matches"}. Enter opens ${best.title}.` : `No ${section.noun} match.`)}
        </p>
      </SidebarHeader>
      {/* No padding at the top, or the links would show above the group name that stays there. */}
      <SidebarContent ref={scroller} onScroll={peek.close} className={cn("scroll-pt-10 pt-0 pb-5", menu && "flex-none overflow-visible px-3")}>
        <nav ref={list} aria-label={section.title} className="grid grid-cols-[minmax(0,1fr)]">
          {section.all && !asked && (
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={path === section.all.href}>
                  <Link href={section.all.href}>
                    {/* The room of an arrow, so the counts stay in one line. */}
                    <span className="flex-1">{section.all.title}</span>
                    <Count className="me-5.5">{section.all.count}</Count>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          )}
          {groups.map((g, n) => (
            <Collapsible key={g.id} asChild open={isOpen(g.id)}>
              <SidebarGroup data-fold={nameOf(g.id)} data-here={g.id === here ? "" : undefined} className={cn("group/fold gap-0", (n > 0 || (section.all && !asked)) && (section.shut && !asked ? "mt-1" : "mt-3"))}>
                <SidebarGroupLabel className={cn("sticky top-0 z-1 h-8 bg-(--side) px-0 font-medium text-ink", menu && "h-(--nav)")}>
                  {asked ? (
                    <span className="flex flex-1 items-center gap-2 px-3">
                      <span id={`${id}-${g.id}`}>{g.label}</span>
                      {g.pro && <ProBadge className="h-[18px] px-1.5 text-[11px]" />}
                      <Count className="ms-auto">{g.items.length}</Count>
                    </span>
                  ) : (
                    <>
                      {/* The name goes to the group and the arrow folds it. */}
                      <Link
                        id={`${id}-${g.id}`}
                        href={g.href ?? section.all?.href ?? path}
                        aria-current={g.href === path ? "page" : undefined}
                        className="flex h-(--nav) min-w-0 flex-1 items-center gap-2 rounded-lg ps-3 pe-8.5 transition-colors duration-(--motion-fast) hover:bg-hover focus-ring-inset aria-[current=page]:bg-raised aria-[current=page]:shadow-raised"
                      >
                        <span className="truncate">{g.label}</span>
                        {g.pro && <ProBadge className="h-[18px] px-1.5 text-[11px] in-aria-[current=page]:text-ink" />}
                        <Count className="ms-auto">{g.items.length}</Count>
                      </Link>
                      <CollapsibleTrigger
                        type="button"
                        aria-label={`List ${g.label}`}
                        onClick={(e) => fold(g.id, !isOpen(g.id), e.currentTarget.closest<HTMLElement>("[data-fold]"))}
                        className="absolute inset-y-0 end-0 my-auto grid h-(--nav) w-8 cursor-pointer place-items-center rounded-lg text-ink-2 transition-colors duration-(--motion-fast) hover:bg-hover hover:text-ink focus-ring-inset"
                      >
                        <ChevronRightIcon play="none" className="size-3.5 transition-transform duration-(--motion-base) ease-plain group-data-[state=open]/fold:rotate-90 motion-reduce:transition-none" />
                      </CollapsibleTrigger>
                    </>
                  )}
                </SidebarGroupLabel>
                <CollapsibleContent className={cn(!pressed && "animate-none!")}>
                  <SidebarMenu aria-labelledby={`${id}-${g.id}`} className="gap-0">
                    {g.items.map((i) => (
                      <SidebarMenuItem key={i.href}>
                        <SidebarMenuButton asChild isActive={path === i.href} className={cn(i === best && path !== i.href && "bg-hover text-ink")}>
                          <Link href={i.href} aria-label={i.label === i.title ? undefined : i.title} {...(i.peek && !menu && path !== i.href ? peek.on(i.peek) : {})}>
                            <span className="flex-1">{i.label}</span>
                            {i.pro && g.pro && <span className="sr-only">Pro</span>}
                            {i.pro && !g.pro && <ProBadge className="h-[18px] px-1.5 text-[11px] in-data-[active=true]:text-ink" />}
                            {i.via && <small className="max-w-24 shrink-0 truncate text-[11.5px] text-ink-2">{i.via}</small>}
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          ))}
        </nav>
        {asked && !best && (
          <div className="grid justify-items-start gap-3 px-3 pt-2 text-ink-2">
            <p>No {section.noun} match.</p>
            {/* The phone menu closes on this, so the search is not behind it. */}
            <Button ref={searchAll} data-closes-menu size="sm" variant="secondary" onClick={() => window.dispatchEvent(new CustomEvent(OPEN_SEARCH, { detail: asked }))}>
              Search all of Plain
            </Button>
          </div>
        )}
      </SidebarContent>
      {peek.panel}
    </div>
  );
}

function Count({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={cn("font-mono text-[11.5px] font-normal text-ink-2 tabular-nums", className)}>{children}</span>;
}

type Props = { index: NavIndex; pro: ProNav; icons: IconNav; aliases: NavAliases; menu?: boolean };

function Live({ index, pro, icons, aliases, menu = false }: Props) {
  const path = usePathname();
  const section = useMemo(() => sectionAt(path, index, pro, icons), [path, index, pro, icons]);
  if (!section) return null;
  /* A new section starts at the top, with nothing typed. */
  const tree = <Tree key={section.id} section={section} path={path} aliases={aliases} menu={menu} />;
  return menu ? (
    <Sidebar role="none" className="h-auto w-full border-e-0 border-t bg-transparent [--nav:40px] [--side:var(--surface)]">
      {tree}
    </Sidebar>
  ) : (
    <Rail>{tree}</Rail>
  );
}

function Rail({ children }: { children?: React.ReactNode }) {
  return (
    <div className="sticky top-[calc(4rem+1px)] hidden h-[calc(100dvh-4rem-1px)] w-[264px] shrink-0 lg:block">
      <Sidebar role="none" className="[--nav:28px] [--side:var(--canvas)] in-data-[density=compact]:[--nav:26px]">
        {children}
      </Sidebar>
    </div>
  );
}

/*
 * The list beside a docs page. It shows only the section you are in, because
 * the bar at the top already goes from one to the next: a filter, then every
 * page of that section under the name of its group. The name goes to the group.
 * The arrow beside it folds the group, and it stays that way (`lib/folds.ts`). Pointing at a
 * block or a screen shows it. With `menu` it is the same list in the phone menu.
 */
export function DocsSidebar(props: Props) {
  return (
    <Suspense fallback={props.menu ? null : <Rail />}>
      <Live {...props} />
    </Suspense>
  );
}
