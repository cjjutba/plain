"use client";

import { createContext, useCallback, useContext, useDeferredValue, useEffect, useEffectEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useRouter } from "next/navigation";

import { Icon, type IconPlay, type IconProps, type IconVariant } from "@/components/icons/icon";
import { SearchIcon } from "@/components/icons/search";
import { Seg } from "@/components/site/look";
import { Button } from "@/components/ui/button";
import { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@/components/ui/empty-state";
import { SearchField } from "@/components/ui/search-field";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { rankIcons } from "@/lib/icon-search";
import { ICON_CATEGORIES, ICON_PIXELS, ICON_STYLE, ICON_STYLES, type IconItem, type IconName } from "@/lib/icons";

import { IconLink } from "./icon-link";
import type { Outline } from "./icon-outlines";
import { IconStyleSync, useIconStyle } from "./icon-style";
import { goToField, useSlashKey } from "./slash-key";

/* The drawings are data, so the page needs the code of no icon. Each one has every style in it. */
type Drawings = Record<string, Outline>;
const DrawingsContext = createContext<Drawings>({});

/** One icon by name. Its place stays empty until its drawing is here. */
function Drawing({ name, ...props }: IconProps & { name: IconName }) {
  const drawing = useContext(DrawingsContext)[name];
  return drawing ? <Icon {...drawing} {...props} /> : null;
}

/* Far enough ahead that a normal scroll never meets an empty card. */
const AHEAD = "1500px 0px";

/* Every icon of the list, watched by one observer. Glass is up to a hundred elements an icon, so only the ones near the window are drawn. */
const watched = new WeakMap<Element, (near: boolean) => void>();
let watcher: IntersectionObserver | undefined;

function watch(place: Element, tell: (near: boolean) => void) {
  watcher ??= new IntersectionObserver((entries) => entries.forEach((entry) => watched.get(entry.target)?.(entry.isIntersecting)), { rootMargin: AHEAD });
  watched.set(place, tell);
  watcher.observe(place);
  return () => watcher?.unobserve(place);
}

/** The drawing on a card, there while the card is near the window, or `always`. The card has a height of its own, so nothing moves. */
function NearDrawing({ always, ...props }: React.ComponentProps<typeof Drawing> & { always: boolean }) {
  const place = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => watch(place.current!, setNear), []);
  return (
    <span ref={place} className="grid flex-1 place-items-center self-stretch">
      {(near || always) && <Drawing {...props} />}
    </span>
  );
}

/* What was asked for, by category. It outlives the page, so coming back asks for nothing again. */
const asking = new Map<string, Promise<Drawings>>();

/* A connection that drops is tried twice more, a little later each time. */
async function load(category: string, waits = [1000, 4000]): Promise<Drawings> {
  try {
    const response = await fetch(`/api/icons/${category}`);
    if (!response.ok) throw new Error(`The icons of ${category} did not load`);
    return await response.json();
  } catch (error) {
    const [wait, ...rest] = waits;
    if (!wait) throw error;
    await new Promise((done) => setTimeout(done, wait));
    return load(category, rest);
  }
}

function ask(category: string) {
  const known = asking.get(category);
  if (known) return known;
  const answer = load(category);
  asking.set(category, answer);
  /* One that failed is asked for again the next time it is needed. */
  answer.catch(() => asking.delete(category));
  return answer;
}

/** The drawings that came with the page, and a way to load those of a category. */
function useDrawings(first: Drawings) {
  const [drawings, setDrawings] = useState(first);
  const need = useCallback((category: string) => {
    ask(category).then(
      (more) => setDrawings((now) => (Object.keys(more).every((name) => name in now) ? now : { ...now, ...more })),
      () => {},
    );
  }, []);
  return [drawings, need] as const;
}

/* The icons at the top that are always drawn: they come with the page from the server, stand there with every letter of a search, and wait for the Home key. More than a tall window shows. */
const FIRST = 120;

/** The address of an icon, opened in the style that was picked. */
const pageOf = (icon: IconItem, style: IconVariant) => `/icons/${icon.name}${style === ICON_STYLE ? "" : `?style=${style}`}`;

/** Takes the category out of the address once someone moves on from it. Back would go to its heading, and not to where they were. */
function dropCategory() {
  if (window.location.hash) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
}

/** The list and the drawings are data from the server, so the browser gets no code for them. `outlines` holds the ones that are there from the start. */
export function IconLibrary({ icons, outlines }: { icons: readonly IconItem[]; outlines: Drawings }) {
  const router = useRouter();
  const [drawings, need] = useDrawings(outlines);
  const [style, setStyle] = useIconStyle();
  const [size, setSize] = useState("24");
  const [play, setPlay] = useState<IconPlay>("hover");
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useSlashKey(() => goToField(input.current));

  const search = (words: string) => {
    setQuery(words);
    if (words) dropCategory();
  };

  /* A category is asked for while a search hides it: back to the whole list, then to its place. Without a search the browser goes there, or back to where someone was. */
  const show = useEffectEvent((hash: string) => {
    if (!query || !hash.startsWith("#icons-")) return;
    /* The list has to be there before the page can go to a part of it. */
    flushSync(() => setQuery(""));
    document.getElementById(hash.slice(1))?.scrollIntoView();
  });
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>('a[href*="#icons-"]');
      if (link && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) show(link.hash);
    };
    const frame = requestAnimationFrame(() => show(window.location.hash));
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick);
    };
  }, []);

  /* Icons used to be parts of this page, so /icons#lock goes to the page of the lock. */
  useEffect(() => {
    const icon = icons.find((i) => i.name === window.location.hash.slice(1));
    if (icon) router.replace(`/icons/${icon.name}`);
  }, [icons, router]);

  /* Paper shows the whole list. */
  const [printing, setPrinting] = useState(false);
  useEffect(() => {
    const before = () => flushSync(() => setPrinting(true));
    const after = () => setPrinting(false);
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);

  const asked = query.trim();
  /* One letter fits most of the icons. The field waits for the first of them, and the others follow a moment later. */
  const settled = useDeferredValue(asked) === asked;
  const found = asked ? rankIcons(icons, asked) : icons;
  const groups = asked
    ? [{ id: "found", label: found.length === 1 ? "1 match" : `${found.length} matches`, icons: found }]
    : ICON_CATEGORIES.map((c) => ({ ...c, icons: icons.filter((i) => i.category === c.id) }));

  /* The categories with an icon that has no drawing yet. A search needs those of its matches at once, the whole list the ones that come near. */
  const missing = [...new Set(found.filter((icon) => !(icon.name in drawings)).map((icon) => icon.category))].join(" ");
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!missing) return;
    if (asked) return missing.split(" ").forEach(need);
    const near = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => isIntersecting && need((target as HTMLElement).dataset.iconCategory!)), { rootMargin: AHEAD });
    for (const category of missing.split(" ")) near.observe(list.current!.querySelector(`[data-icon-category="${category}"]`)!);
    return () => near.disconnect();
  }, [missing, asked, need]);

  return (
    <DrawingsContext value={drawings}>
      <IconStyleSync />
      <div className="mt-8 flex flex-wrap items-center gap-2.5">
        <SearchField
          ref={input}
          value={query}
          onValueChange={search}
          onKeyDown={(e) => {
            if (e.key !== "Enter" || !asked || !found.length || e.nativeEvent.isComposing) return;
            e.preventDefault();
            router.push(pageOf(found[0], style));
          }}
          placeholder="Search icons"
          aria-label="Search icons"
          aria-keyshortcuts="/"
          shortcut="/"
          className="w-full sm:w-64 max-lg:[&_kbd]:hidden"
        />
        {/* On a phone the row of styles is wider than the page, so it scrolls. */}
        <div className="-m-1 max-w-[calc(100%+8px)] overflow-x-auto p-1 [scrollbar-width:none]">
          <Seg label="Style" value={style} onChange={setStyle} options={ICON_STYLES.map((s) => ({ value: s.id, label: s.label }))} />
        </div>
        <Seg label="Size" value={size} onChange={setSize} options={ICON_PIXELS.map((s) => ({ value: String(s), label: `${s}px` }))} />
        <Seg
          label="Play on"
          value={play}
          onChange={setPlay}
          options={[
            { value: "hover", label: "On hover" },
            { value: "none", label: "Still" },
          ]}
        />
      </div>
      <p aria-live="polite" className="sr-only">
        {asked && `${found.length} ${found.length === 1 ? "icon" : "icons"} found.${found.length ? ` Enter opens ${found[0].title}.` : ""}`}
      </p>

      <div ref={list}>
        {asked && !found.length ? (
          <EmptyState className="mt-10 rounded-(--card-radius) border border-line">
            <EmptyStateIcon>
              <SearchIcon />
            </EmptyStateIcon>
            <EmptyStateTitle>No icon for that yet</EmptyStateTitle>
            <EmptyStateDescription>Try another word for the same thing.</EmptyStateDescription>
            <EmptyStateActions>
              <Button variant="secondary" onClick={() => setQuery("")}>
                Show every icon
              </Button>
            </EmptyStateActions>
          </EmptyState>
        ) : (
          groups.map((group, at) => (
            <section key={group.id} data-icon-category={asked ? undefined : group.id} aria-labelledby={`icons-${group.id}`} className="mt-10">
              <h2 id={`icons-${group.id}`} className="scroll-mt-6 text-[19px] font-semibold tracking-[-0.015em]">
                {group.label}
              </h2>
              <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-2.5">
                {(asked && !settled ? group.icons.slice(0, FIRST) : group.icons).map((icon, i) => (
                  <li key={icon.name}>
                    <IconLink
                      href={pageOf(icon, style)}
                      onClick={dropCategory}
                      className="flex h-28 flex-col items-center rounded-xl border border-line bg-surface px-1.5 pb-1.5 text-ink shadow-card focus-ring"
                    >
                      <NearDrawing always={printing || (at === 0 && i < FIRST)} name={icon.name} variant={style} size={Number(size)} play={play} />
                      <span className="line-clamp-2 min-h-8 w-full text-center text-[12.5px] leading-4 text-balance text-ink-2">{icon.title}</span>
                    </IconLink>
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>

      <h2 className="mt-16 text-[20px] font-semibold tracking-[-0.015em]">
        In an app
      </h2>
      <InUse play={play} />
    </DrawingsContext>
  );
}

const NAV: { title: string; icon: IconName }[] = [
  { title: "Inbox", icon: "inbox" },
  { title: "Search", icon: "search" },
  { title: "Projects", icon: "folder" },
  { title: "Notifications", icon: "bell" },
  { title: "Settings", icon: "settings" },
];

function InUse({ play }: { play: IconPlay }) {
  const [active, setActive] = useState("Inbox");
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-[264px_minmax(0,1fr)]">
      <div className="rounded-card border border-line bg-canvas p-2.5">
        <SidebarMenu>
          {NAV.map(({ title, icon }) => (
            <SidebarMenuItem key={title}>
              <SidebarMenuButton isActive={active === title} onClick={() => setActive(title)}>
                <Drawing name={icon} variant={active === title ? "solid" : "outline"} play={play} />
                <span>{title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </div>
      <div className="flex flex-wrap content-center items-center justify-center gap-2.5 rounded-card border border-line bg-page px-6 py-10">
        <Button>
          <Drawing name="sparkles" play={play} /> Summarise
        </Button>
        <Button variant="secondary">
          <Drawing name="download" play={play} /> Export
        </Button>
        <Button variant="outline">
          Sort <Drawing name="chevron-down" play={play} />
        </Button>
        <Button variant="destructive">
          <Drawing name="trash" play={play} /> Delete
        </Button>
        <Button variant="ghost">
          <Drawing name="copy" play={play} /> Copy link
        </Button>
        <Button variant="secondary" size="icon" aria-label="Notifications">
          <Drawing name="bell" play={play} />
        </Button>
        <Button variant="secondary" size="icon" aria-label="Preview">
          <Drawing name="eye" play={play} />
        </Button>
        <Button variant="secondary" size="icon" aria-label="Lock">
          <Drawing name="lock" play={play} />
        </Button>
      </div>
    </div>
  );
}
