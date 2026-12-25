"use client";

import { createContext, useContext, useEffect, useEffectEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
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

import type { Outline } from "./icon-outlines";
import { IconStyleSync, useIconStyle } from "./icon-style";
import { goToField, useSlashKey } from "./slash-key";

/* The drawings come with the page, so it needs the code of no icon. Each one has every style in it. */
const DrawingsContext = createContext<Record<string, Outline>>({});

/** One icon by name. */
function Drawing({ name, ...props }: IconProps & { name: IconName }) {
  return <Icon {...useContext(DrawingsContext)[name]} {...props} />;
}

/** The address of an icon, opened in the style that was picked. */
const pageOf = (icon: IconItem, style: IconVariant) => `/icons/${icon.name}${style === ICON_STYLE ? "" : `?style=${style}`}`;

/** Takes the category out of the address once someone moves on from it. Back would go to its heading, and not to where they were. */
function dropCategory() {
  if (window.location.hash) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
}

/** The list and the drawings are data from the server, so the browser gets no code for them. */
export function IconLibrary({ icons, outlines }: { icons: readonly IconItem[]; outlines: Record<string, Outline> }) {
  const router = useRouter();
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

  const asked = query.trim();
  const found = asked ? rankIcons(icons, asked) : icons;
  const groups = asked
    ? [{ id: "found", label: found.length === 1 ? "1 match" : `${found.length} matches`, icons: found }]
    : ICON_CATEGORIES.map((c) => ({ ...c, icons: icons.filter((i) => i.category === c.id) }));

  return (
    <DrawingsContext value={outlines}>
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
        groups.map((group) => (
          <section key={group.id} data-icon-category={asked ? undefined : group.id} aria-labelledby={`icons-${group.id}`} className="mt-10">
            <h2 id={`icons-${group.id}`} className="scroll-mt-6 text-[19px] font-semibold tracking-[-0.015em]">
              {group.label}
            </h2>
            <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-2.5">
              {group.icons.map((icon) => (
                <li key={icon.name}>
                  <Link
                    href={pageOf(icon, style)}
                    onClick={dropCategory}
                    className="flex h-28 flex-col items-center rounded-xl border border-line bg-surface px-1.5 pb-1.5 text-ink shadow-card transition-colors duration-(--motion-fast) hover:border-line-strong hover:bg-hover focus-ring"
                  >
                    <span className="grid flex-1 place-items-center">
                      <Drawing name={icon.name} variant={style} size={Number(size)} play={play} />
                    </span>
                    <span className="line-clamp-2 min-h-8 w-full text-center text-[12.5px] leading-4 text-balance text-ink-2">{icon.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}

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
