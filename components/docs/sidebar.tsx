"use client";

import { Suspense, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { OPEN_SEARCH } from "@/components/site/search";
import { Button } from "@/components/ui/button";
import { SearchField } from "@/components/ui/search-field";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import type { NavIndex } from "@/lib/catalog";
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
};
type Group = { id: string; label: string; items: Item[] };
type Section = {
  id: string;
  title: string;
  /** What the filter and its messages call the things in it. */
  noun: string;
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

/** The section a page is in. Icons is one page with a search of its own, so it has none. */
function sectionAt(path: string, index: NavIndex): Section | null {
  if (under(path, "/components"))
    return {
      id: "components",
      title: "Components",
      noun: "components",
      all: { href: "/components", title: "All components", count: index.count },
      groups: index.groups.map((g) => ({
        id: g.id,
        label: g.label,
        items: g.items.map((c) => ({ href: `/components/${c.name}`, name: c.name, title: c.title, label: c.title })).sort(byTitle),
      })),
    };
  if (under(path, "/blocks"))
    return {
      id: "blocks",
      title: "Blocks",
      noun: "blocks",
      all: { href: "/blocks", title: "All blocks", count: index.blocks.reduce((n, g) => n + g.items.length, 0) },
      groups: index.blocks.map((g) => ({
        id: g.id,
        label: g.label,
        items: g.items
          .map((b) => ({ href: `/blocks/${b.name}`, name: b.name, title: b.title, label: b.title, peek: { src: `/view/${b.name}`, title: b.title, width: b.width } }))
          .sort(byTitle),
      })),
    };
  if (under(path, "/screens"))
    return {
      id: "screens",
      title: "Screens",
      noun: "screens",
      all: { href: "/screens", title: "All screens", count: index.screens.reduce((n, g) => n + g.items.length, 0) },
      groups: index.screens.map((g) => ({
        id: g.id,
        label: g.label,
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
    };
  if (under(path, "/docs") || under(path, "/design-system"))
    return {
      id: "docs",
      title: "Docs",
      noun: "docs",
      groups: [
        { id: "docs", label: "Docs", items: index.docs.map((l) => ({ ...l, label: l.title })) },
        { id: "design", label: "Design system", items: index.design.map((l) => ({ ...l, label: l.title })) },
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
  if (typed.length < 3 || !item.name) return null;
  let best: Hit | null = null;
  for (const [phrase, names] of Object.entries(aliases)) {
    const at = phrase.startsWith(typed) ? names.indexOf(item.name) : -1;
    /* A whole name beats the start of one, and the first thing it names beats the next. */
    const rank = (phrase === typed ? 2 : 20) + at;
    if (at >= 0 && (!best || rank < best.rank)) best = { ...item, rank, via: phrase };
  }
  return best;
}

function filter(groups: Group[], query: string, aliases: NavAliases): { id: string; label: string; items: Hit[] }[] {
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

  /* A new page starts with the whole list again, so the page you are on is always in it. */
  const [seen, setSeen] = useState(path);
  if (seen !== path) {
    setSeen(path);
    setQuery("");
  }

  const asked = wordsOf(query).length ? query.trim() : "";
  const groups = useMemo(
    () => (asked ? filter(section.groups, asked, aliases) : section.groups.filter((g) => g.items.length).map((g) => ({ ...g, items: g.items as Hit[] }))),
    [section, asked, aliases],
  );
  const best = asked ? groups[0]?.items[0] : undefined;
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

  /* The arrow keys walk from the field through the links and back. Tab still works on every link. */
  const onArrow = (e: React.KeyboardEvent) => {
    if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.nativeEvent.isComposing) return;
    const stops = [input.current, ...(list.current?.querySelectorAll<HTMLElement>("a") ?? [])];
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
                    <span className="flex-1">{section.all.title}</span>
                    <Count>{section.all.count}</Count>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          )}
          {groups.map((g, n) => (
            <SidebarGroup key={g.id} className={cn("gap-0", (n > 0 || (section.all && !asked)) && "mt-3")}>
              <SidebarGroupLabel id={`${id}-${g.id}`} className="sticky top-0 z-1 h-8 bg-(--side) font-medium text-ink">
                <span className="flex-1">{g.label}</span>
                <Count>{g.items.length}</Count>
              </SidebarGroupLabel>
              <SidebarMenu aria-labelledby={`${id}-${g.id}`} className="gap-0">
                {g.items.map((i) => (
                  <SidebarMenuItem key={i.href}>
                    <SidebarMenuButton asChild isActive={path === i.href} className={cn(i === best && path !== i.href && "bg-hover text-ink")}>
                      <Link href={i.href} aria-label={i.label === i.title ? undefined : i.title} {...(i.peek && !menu && path !== i.href ? peek.on(i.peek) : {})}>
                        <span className="flex-1">{i.label}</span>
                        {i.via && <small className="max-w-24 shrink-0 truncate text-[11.5px] text-ink-2">{i.via}</small>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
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

function Count({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[11.5px] font-normal text-ink-2 tabular-nums">{children}</span>;
}

type Props = { index: NavIndex; aliases: NavAliases; menu?: boolean };

function Live({ index, aliases, menu = false }: Props) {
  const path = usePathname();
  const section = useMemo(() => sectionAt(path, index), [path, index]);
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
 * page of that section under the name of its group, always open. Pointing at a
 * block or a screen shows it. With `menu` it is the same list in the phone menu.
 */
export function DocsSidebar(props: Props) {
  return (
    <Suspense fallback={props.menu ? null : <Rail />}>
      <Live {...props} />
    </Suspense>
  );
}
