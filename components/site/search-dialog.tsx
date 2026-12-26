"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Dialog as DialogPrimitive } from "radix-ui";

import { AppWindowIcon } from "@/components/icons/app-window";
import { BookOpenIcon } from "@/components/icons/book-open";
import { ComponentIcon } from "@/components/icons/component";
import { GridIcon } from "@/components/icons/grid";
import { LayoutIcon } from "@/components/icons/layout";
import { MonitorIcon } from "@/components/icons/monitor";
import { MoonIcon } from "@/components/icons/moon";
import { SearchIcon } from "@/components/icons/search";
import { ShapesIcon } from "@/components/icons/shapes";
import { SunIcon } from "@/components/icons/sun";
import { XIcon } from "@/components/icons/x";
import { Button } from "@/components/ui/button";
import { Dialog, DialogOverlay, DialogPortal } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { SECTIONS, find, grouped, sectionOf, wordsOf, type Hit, type SectionId } from "@/lib/find";
import type { Entry } from "@/lib/library";
import { isOnList, isShown } from "@/lib/list-match";
import { getListPage, readListQuery, subscribeListPage, writeListQuery } from "@/lib/list-query";
import { addRecent, clearRecent, getRecent, getServerRecent, subscribeRecent } from "@/lib/recent";
import { START_GROUPS, type StartLook } from "@/lib/search-start";
import { useLibrary } from "@/lib/use-library";
import { cn } from "@/lib/utils";

import { useCloseOnLeave } from "./leave";
import { useLook } from "./look";
import { ProBadge } from "./pro-badge";
import { Thumb } from "./thumb";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  query: string;
  onQueryChange: (query: string) => void;
  /** Where it grows from, and goes back to. */
  from: () => DOMRect | undefined;
};

const KINDS: { id?: SectionId; label: string; icon: typeof GridIcon }[] = [
  { label: "Everything", icon: GridIcon },
  ...SECTIONS.map(({ id, label }) => ({ id, label, icon: { products: AppWindowIcon, screens: MonitorIcon, blocks: LayoutIcon, components: ComponentIcon, icons: ShapesIcon, docs: BookOpenIcon }[id] })),
];

/* Pictures three in a row, two on a phone. The others are what it shows before anyone types. */
type Look = "pictures" | "icons" | "docs" | "recent" | StartLook;
const LAYOUT: Record<Look, string> = {
  pictures: "grid grid-cols-2 gap-1 sm:grid-cols-3",
  icons: "grid grid-cols-3 gap-1 sm:grid-cols-6",
  docs: "grid gap-0.5",
  recent: "flex gap-1.5 overflow-x-auto px-2 [scrollbar-width:none] [mask-image:linear-gradient(to_right,transparent,#000_8px,#000_calc(100%-32px),transparent)]",
  marks: "grid grid-cols-3 gap-1 sm:grid-cols-5",
  cards: "grid grid-cols-2 gap-2 px-2 sm:grid-cols-4",
  chips: "flex flex-wrap gap-1.5 px-2",
  glyphs: "grid grid-cols-6 gap-1 px-1 sm:grid-cols-12",
};
const layoutOf = (id: SectionId) => (id === "icons" || id === "docs" ? id : "pictures");
/* How many of a section show before "Show all". The first one is what was most likely meant. */
const FIRST = { pictures: [6, 3], icons: [12, 6], docs: [5, 3] };
/** How many of a long list there are at first, and how many more come near its end. */
const PAGE = 60;
/** Above the options, with room for "Show all" at its end. */
const HEADING = "flex h-9 items-center gap-2 px-2 text-[12.5px] text-ink-2";
const OPTION = "min-w-0 cursor-default rounded-[14px] outline-none scroll-my-12 aria-selected:bg-hover";
/* These stand on a tint already, so the one that is picked gets an edge too. */
const CHIP = "flex h-8 shrink-0 cursor-default items-center gap-2 rounded-pill bg-fill px-3 text-[13.5px] whitespace-nowrap outline-none scroll-my-12 scroll-mx-10 aria-selected:bg-hover aria-selected:shadow-[inset_0_0_0_1px_var(--line-field)]";

const hrefOf = ({ entry, view }: Hit) => (view?.thumb ? `${entry.href}?view=${view.id}` : entry.href);
const hit = (entry: Entry): Hit => ({ entry, score: 0 });

const useListPage = () => useSyncExternalStore(subscribeListPage, getListPage, () => null);

/** What the site search opens. search.tsx loads it when it is needed. */
export function SearchDialog(props: Props) {
  const { open, from } = props;
  const list = useListPage();
  useCloseOnLeave(open, props.onOpenChange);
  /* The row of what was last needs room of its own. */
  const known = useSyncExternalStore(subscribeRecent, getRecent, getServerRecent).length > 0;
  const box = useRef<HTMLDivElement | null>(null);
  /* Where the button is, for the movement in site.css. */
  const place = useCallback(() => {
    const at = from();
    if (!at || !box.current) return;
    for (const side of ["top", "left", "width", "height"] as const) box.current.style.setProperty(`--from-${side}`, `${at[side]}px`);
  }, [from]);
  const mount = useCallback(
    (el: HTMLDivElement | null) => {
      box.current = el;
      place();
    },
    [place],
  );
  /* The window can have another size by the time it closes. */
  useLayoutEffect(() => void (!open && place()), [open, place]);
  /** What had the focus before. It gets it back. */
  const before = useRef<HTMLElement | null>(null);
  return (
    <Dialog open={open} onOpenChange={props.onOpenChange}>
      <DialogPortal>
        {/* A list page changes behind the search, so it stays easy to see there. */}
        <DialogOverlay className={cn("data-[state=closed]:duration-(--motion-slow)", list && "bg-overlay/50")} />
        <DialogPrimitive.Content
          ref={mount}
          data-search
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            before.current = document.activeElement as HTMLElement | null;
            const field = (e.currentTarget as HTMLElement).querySelector("input");
            field?.focus({ preventScroll: true });
            field?.setSelectionRange(field.value.length, field.value.length);
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (before.current?.isConnected) before.current.focus({ preventScroll: true });
          }}
/* A phone is all search. Elsewhere it is one card under the header, or at the top when a keyboard leaves little room, and as tall with one result as with a hundred. */
          className={cn(
            "search-box fixed top-(--above,0px) left-[calc(50%-var(--wide)/2)] z-50 h-(--tall) w-(--wide) overflow-clip bg-surface text-[length:var(--fs-ui)] text-ink outline-none [--tall:var(--seen,100dvh)] [--wide:100vw]",
            "sm:[--head:clamp(8px,var(--seen,100dvh)-400px,76px)] sm:top-[calc(var(--above,0px)+var(--head))] sm:rounded-[24px] sm:shadow-[0_0_0_1px_var(--line-strong),var(--elev-pop)] sm:[--wide:min(840px,100vw-32px)]",
            list ? "sm:[--tall:min(440px,56dvh,var(--seen,100dvh)-var(--head)-8px)]" : known ? "sm:[--tall:min(640px,var(--seen,100dvh)-var(--head)-24px)]" : "sm:[--tall:min(568px,var(--seen,100dvh)-var(--head)-24px)]",
          )}
        >
          {/* It has its full size from the start, so nothing in it moves apart while the card grows. */}
          <div className="relative left-1/2 flex h-(--tall) w-(--wide) -translate-x-1/2 flex-col">
            <DialogPrimitive.Title className="sr-only">Search</DialogPrimitive.Title>
            <Body {...props} />
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

/* It is made again each time the search opens, so it starts with nothing picked. */
function Body({ onOpenChange, query, onQueryChange }: Props) {
  const id = useId();
  const { entries, failed, want } = useLibrary();
  const recent = useSyncExternalStore(subscribeRecent, getRecent, getServerRecent);
  const { mode, setMode } = useLook();
  const list = useListPage();
  const [section, setSection] = useState<SectionId>();
  /** The option the arrows are on. Undefined is where a new list starts. */
  const [picked, setPicked] = useState<string>();
  const [most, setMost] = useState(PAGE);
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const options = useRef<HTMLDivElement>(null);

  useEffect(want, [want]);

  const typed = query.trim() !== "";
  const found = useMemo(() => find(entries ?? [], query), [entries, query]);
  /* A list page follows along, a moment after the last letter. */
  const settled = useRef(readListQuery());
  useEffect(() => {
    if (!list || settled.current === query) return;
    const timer = window.setTimeout(() => {
      if (settled.current === query) return;
      settled.current = query;
      writeListQuery(query);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [list, query]);
  /* Closing in that moment must not lose the last letters. */
  const last = useRef(query);
  useEffect(() => void (last.current = query), [query]);
  useEffect(() => () => void (list && settled.current !== last.current && writeListQuery(last.current)), [list]);

  /* A phone's keyboard covers the page without making it smaller, so the panel would end under it. */
  useEffect(() => {
    const view = window.visualViewport;
    const card = box.current?.closest<HTMLElement>("[data-search]");
    if (!view || !card) return;
    const fit = () => {
      card.style.setProperty("--seen", `${view.height}px`);
      card.style.setProperty("--above", `${view.offsetTop}px`);
    };
    fit();
    view.addEventListener("resize", fit);
    view.addEventListener("scroll", fit);
    return () => {
      view.removeEventListener("resize", fit);
      view.removeEventListener("scroll", fit);
    };
  }, []);

  const change = (next: string) => {
    onQueryChange(next);
    setPicked(undefined);
    setMost(PAGE);
    panel.current?.scrollTo({ top: 0 });
  };
  const show = (next?: SectionId) => {
    setSection(next);
    setPicked(undefined);
    setMost(PAGE);
    panel.current?.scrollTo({ top: 0 });
    /* On a phone the field would bring the keyboard back over what was just asked for. */
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus();
  };

  /* The numbers on the filters: everything, or what matches. */
  const counts = useMemo(() => {
    const all = Object.fromEntries(SECTIONS.map(({ id }) => [id, 0])) as Record<SectionId, number>;
    for (const entry of typed ? found.hits.map((one) => one.entry) : (entries ?? [])) if (entry.kind !== "set" || typed) all[sectionOf(entry.kind)]++;
    return all;
  }, [entries, found, typed]);

  type Shown = { key: string; label: string; layout: Look; hits: Hit[]; /** All of them, when some are left out. */ of?: number; more?: SectionId; /** All of it is Pro, so its heading says it once. */ pro?: boolean };
  const groups: Shown[] = useMemo(() => {
    if (!entries) return [];
    if (typed || section) {
      /* What anyone can use comes first. */
      const hits = typed ? found.hits : entries.toSorted((a, b) => Number(!!a.pro) - Number(!!b.pro)).map(hit);
      const all = grouped(hits).filter((group) => !section || group.id === section);
      return all.map((group, at) => {
        const layout = layoutOf(group.id);
        const first = section ? Infinity : FIRST[layout][at ? 1 : 0];
        const cut = group.hits.length > first;
        return { key: group.id, label: group.label, layout, hits: cut ? group.hits.slice(0, first) : group.hits, of: cut ? group.hits.length : undefined, more: cut ? group.id : undefined };
      });
    }
    const at = new Map(entries.map((entry) => [entry.href, entry]));
    return START_GROUPS.map(({ id, look, hrefs }) => ({ key: id, label: SECTIONS.find((one) => one.id === id)!.label, layout: look, hits: hrefs.flatMap((href) => at.get(href) ?? []).map(hit), pro: id === "products" }));
  }, [entries, found, section, typed]);

  /* What was opened and what was searched for last, in one row. */
  const lately = useMemo(() => {
    if (!entries || typed || section) return [];
    const at = new Map(entries.map((entry) => [entry.href, entry]));
    return recent.flatMap((one): { key: string; words?: string; entry?: Entry }[] => (one.startsWith("?") ? [{ key: one, words: one.slice(1) }] : at.has(one) ? [{ key: one, entry: at.get(one) }] : [])).slice(0, 8);
  }, [entries, recent, section, typed]);

  const total = section ? counts[section] : found.hits.length;
  /* "dark" is also something to do. */
  const asked = wordsOf(query);
  const switches = Boolean(entries) && !section && asked.length > 0 && asked.every((word) => word.length > 2 && ["light", "dark", "mode", "theme", "switch"].some((one) => one.startsWith(word)));
  const first = groups[0]?.hits[0];
  const optionId = (key: string, href: string) => `${id}-${key}-${href}`;
  /* With words typed, Enter opens the best one. Before that nothing is picked, so it does nothing. */
  const active = picked ?? (typed && first ? optionId(groups[0].key, hrefOf(first)) : typed && switches ? `${id}-mode` : undefined);
  const onPage = list && typed ? found.hits.filter((one) => isOnList(list, one.entry) && isShown(one.entry)).length : 0;

  const move = (next: HTMLElement | undefined) => {
    if (!next) return;
    setPicked(next.id);
    next.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    const all = [...(options.current?.querySelectorAll<HTMLElement>("[role=option]") ?? [])].filter((one) => one.offsetParent);
    const at = all.findIndex((one) => one.id === active);
    const now = all[at];
    if (e.key === "Enter") {
      e.preventDefault();
      /* With ⌘ or Ctrl the browser opens it in a new tab, like any link. */
      now?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, metaKey: e.metaKey, ctrlKey: e.ctrlKey, shiftKey: e.shiftKey }));
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!now) return move(e.key === "ArrowDown" ? all[0] : undefined);
      move(nextRow(all, now, e.key === "ArrowDown" ? 1 : -1));
      /* The filters above the first row come back into view. */
      if (e.key === "ArrowUp" && !nextRow(all, now, -1)) panel.current?.scrollTo({ top: 0 });
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      /* At the end of the words they walk along the pictures. Inside the words they move the caret. */
      const { selectionStart, selectionEnd, value } = e.currentTarget;
      if (!now || selectionStart !== value.length || selectionEnd !== value.length) return;
      const next = all[at + (e.key === "ArrowRight" ? 1 : -1)];
      if (!next && e.key === "ArrowLeft") return;
      e.preventDefault();
      move(next);
    }
  };

  const optionProps = (key: string) => ({
    id: key,
    role: "option",
    tabIndex: -1,
    "aria-selected": active === key,
    /* A pointer that rests while the list scrolls under it picks nothing. */
    onPointerMove: (e: React.PointerEvent) => e.pointerType === "mouse" && picked !== key && setPicked(key),
  });
  /* A click with a key held opens a tab or a window, and the search stays. */
  const onOpen = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    /* Before the link goes: a change of the address after it would call the new page off. */
    if (list) writeListQuery(query);
    settled.current = query;
    if (typed) addRecent(`?${found.fixed ?? query.trim()}`);
    onOpenChange(false);
  };

  return (
    <>
      <div
        ref={box}
        className="flex h-14 shrink-0 items-center gap-3 border-b border-line pr-2 pl-5 sm:h-15 sm:pr-3"
        onMouseDown={(e) => {
          if (e.target === input.current || (e.target as HTMLElement).closest("button")) return;
          e.preventDefault();
          input.current?.focus();
        }}
      >
        <SearchIcon className="size-[18px] shrink-0 text-ink-2" />
        <input
          ref={input}
          role="combobox"
          aria-label="Search"
          aria-expanded
          aria-autocomplete="list"
          aria-controls={`${id}-list`}
          aria-activedescendant={active}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          value={query}
          onChange={(e) => change(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Search by name or need"
          className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-3"
        />
        {query ? (
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            aria-label="Clear the search"
            onClick={() => {
              change("");
              input.current?.focus();
            }}
          >
            <XIcon />
          </Button>
        ) : (
          <Kbd className="mr-2 max-sm:hidden">Esc</Kbd>
        )}
        {/* A phone has no Escape key. */}
        <DialogPrimitive.Close asChild>
          <Button variant="ghost" className="-ml-2 sm:hidden">
            Cancel
          </Button>
        </DialogPrimitive.Close>
      </div>

      <div className="flex min-h-0 flex-1 max-sm:flex-col">
        <div role="group" aria-label="Show only" className="flex shrink-0 gap-1 px-3 [scrollbar-width:none] max-sm:overflow-x-auto max-sm:pt-3 max-sm:pb-1 sm:w-46 sm:flex-col sm:gap-0.5 sm:overflow-y-auto sm:py-3">
          {KINDS.map(({ id: kind, label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              aria-pressed={section === kind}
              disabled={Boolean(entries && kind && !counts[kind] && section !== kind)}
              onClick={() => show(kind)}
              className={cn(
                "flex h-9 shrink-0 items-center gap-2.5 rounded-[10px] px-3 text-[13.5px] text-ink-2 transition-colors hover:text-ink focus-ring-inset disabled:pointer-events-none disabled:opacity-45 max-sm:rounded-pill",
                section === kind && "bg-fill text-ink",
              )}
            >
              <Icon play="none" className="size-4 shrink-0 max-sm:hidden" />
              {label}
              {typed && entries && kind && counts[kind] > 0 && <span className="ml-auto text-[12px] text-ink-3 tabular-nums">{counts[kind]}</span>}
            </button>
          ))}
        </div>

        <div
          ref={panel}
          onScroll={(e) => {
            const { scrollTop, clientHeight, scrollHeight } = e.currentTarget;
            if (section && scrollHeight - scrollTop - clientHeight < 600 && groups.some((group) => group.hits.length > most)) setMost(most + PAGE);
          }}
          className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain"
        >
          <div className="px-2 pt-2 pb-4 sm:pr-3 sm:pl-0">
            {typed && entries && total > 0 && (
              <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-3 px-2 text-[13px] text-ink-2">
                <p>
                  {found.loose ? (
                    <>Nothing has all of these words. The closest:</>
                  ) : (
                    <>
                      <span className="tabular-nums">{total}</span> {total === 1 ? "match" : "matches"}
                      {found.fixed && (
                        <>
                          {" "}
                          for <span className="text-ink">{found.fixed}</span>
                        </>
                      )}
                    </>
                  )}
                </p>
                {onPage > 0 && (
                  <button type="button" onClick={() => onOpenChange(false)} className="rounded-sm text-ink transition-colors hover:text-ink-2 focus-ring">
                    Show {onPage} on the page
                  </button>
                )}
              </div>
            )}
            <p role="status" className="sr-only">
              {typed && entries && (total ? `${total} ${total === 1 ? "match" : "matches"}${found.fixed ? ` for ${found.fixed}` : ""}` : "No matches")}
            </p>

            {!entries && (failed ? <Failed again={want} /> : <Waiting />)}
            {entries && total === 0 && typed && !switches && (
              <div className="px-2 py-8 text-center sm:py-24">
                <p className="text-[15px] wrap-anywhere">Nothing fits “{query.trim()}”{section && found.hits.length ? " here" : ""}.</p>
                {section && found.hits.length ? (
                  <Button variant="secondary" size="sm" className="mt-3" onClick={() => show(undefined)}>
                    Look everywhere
                  </Button>
                ) : (
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-ink-2">
                    {found.ideas?.length ? "Did you mean" : "Try"}
                    {(found.ideas?.length ? found.ideas : ["sign in", "checkout", "calendar"]).map((idea) => (
                      <Button
                        key={idea}
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setSection(undefined);
                          change(idea);
                          input.current?.focus();
                        }}
                      >
                        {idea}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="relative">
              {/* Only options go in the list, so this button stands over its heading. */}
              {lately.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    clearRecent();
                    setPicked(undefined);
                    input.current?.focus();
                  }}
                  className="absolute top-1.5 right-2 z-1 h-6 rounded-sm text-[12.5px] text-ink-2 transition-colors hover:text-ink focus-ring"
                >
                  Clear<span className="sr-only"> recent</span>
                </button>
              )}
              {/* A press keeps the focus, and with it the keys, in the field. */}
              <div ref={options} id={`${id}-list`} role="listbox" aria-label="Results" onMouseDown={(e) => e.preventDefault()}>
                {lately.length > 0 && (
                  <div role="group" aria-label="Recent">
                    <p aria-hidden className={HEADING}>
                      Recent
                    </p>
                    <div role="presentation" className={LAYOUT.recent}>
                      {lately.map(({ key, words, entry }) =>
                        entry ? (
                          <Link key={key} href={key} prefetch={false} onClick={onOpen} {...optionProps(optionId("recent", key))} className={CHIP}>
                            {entry.shapes ? <Shapes entry={entry} className="size-4 text-ink-2" /> : <KindIcon kind={sectionOf(entry.kind)} />}
                            {entry.title}
                            {entry.pro && <ProBadge small />}
                          </Link>
                        ) : (
                          <div
                            key={key}
                            {...optionProps(optionId("recent", key))}
                            onClick={() => change(words!)}
                            className={CHIP}
                          >
                            <SearchIcon play="none" className="size-3.5 text-ink-2" />
                            {words}
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                )}
                {groups.map((group, at) => (
                  <div key={group.key} role="group" aria-label={group.label} className={cn("relative", (at > 0 || lately.length > 0) && "mt-2")}>
                    <p aria-hidden className={HEADING}>
                      {group.label}
                      {group.pro && <ProBadge small />}
                    </p>
                    <div role="presentation" className={LAYOUT[group.layout]}>
                      {group.hits.slice(0, section ? most : undefined).map((one, n) => (
                        <Link
                          key={hrefOf(one)}
                          href={hrefOf(one)}
                          prefetch={false}
                          onClick={onOpen}
                          {...optionProps(optionId(group.key, hrefOf(one)))}
                          className={cn(group.layout === "chips" ? CHIP : OPTION, group.layout === "pictures" && group.hits.length === 3 && n === 2 && group.of && "max-sm:hidden", group.layout === "marks" && n > 2 && "max-sm:hidden")}
                        >
                          <Result hit={one} layout={group.layout} />
                        </Link>
                      ))}
                    </div>
                    {group.more && (
                      <div
                        {...optionProps(`${id}-${group.key}-more`)}
                        onClick={() => show(group.more)}
                        className={cn(OPTION, "absolute top-1 right-0 cursor-pointer rounded-pill px-2.5 py-1 text-[12.5px] text-ink-2 aria-selected:text-ink")}
                      >
                        Show all {group.of}
                        <span className="sr-only"> {SECTIONS.find((one) => one.id === group.more)!.noun}</span>
                      </div>
                    )}
                  </div>
                ))}
                {switches && (
                  <div
                    {...optionProps(`${id}-mode`)}
                    onClick={() => {
                      setMode(mode === "dark" ? "light" : "dark");
                      onOpenChange(false);
                    }}
                    className={cn(OPTION, "mt-2 flex h-11 cursor-pointer items-center gap-3 px-3 [&_svg]:size-4 [&_svg]:text-ink-2")}
                  >
                    {mode === "dark" ? <SunIcon /> : <MoonIcon />}
                    Switch to {mode === "dark" ? "light" : "dark"} mode
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/** The option in the next or the previous row that is nearest across. */
function nextRow(all: HTMLElement[], now: HTMLElement, way: 1 | -1) {
  const here = now.getBoundingClientRect();
  const middle = here.left + here.width / 2;
  const rows = all.flatMap((one) => {
    const there = one.getBoundingClientRect();
    const down = (way > 0 ? there.top - here.bottom : here.top - there.bottom) + 1;
    return down >= 0 && one !== now ? [{ one, top: there.top, across: there.left > middle ? there.left - middle : middle > there.right ? middle - there.right : 0 }] : [];
  });
  if (!rows.length) return undefined;
  const top = way > 0 ? Math.min(...rows.map((row) => row.top)) : Math.max(...rows.map((row) => row.top));
  return rows.filter((row) => Math.abs(row.top - top) < 4).sort((a, b) => a.across - b.across)[0].one;
}

function Result({ hit: { entry, view }, layout }: { hit: Hit; layout: Look }) {
  if (layout === "chips")
    return (
      <>
        {entry.title}
        {entry.pro && <ProBadge small />}
      </>
    );
  if (layout === "glyphs")
    return (
      <span className="grid h-11 place-items-center">
        <Shapes entry={entry} className="size-5" />
        <span className="sr-only">{entry.title}</span>
      </span>
    );
  if (layout === "marks")
    return (
      <span className="grid justify-items-center gap-2 px-1 pt-3 pb-2.5">
        <span className="grid size-11 place-items-center rounded-[12px] bg-ink text-page">
          <Shapes entry={entry} className="size-1/2" />
        </span>
        <span className="w-full truncate text-center text-[12.5px]">{entry.title.replace(/ app$/, "")}</span>
        <ProBadge small className="my-0" />
      </span>
    );
  if (layout === "cards")
    return (
      <span className="block overflow-hidden rounded-[inherit] bg-fill pt-2.5 pl-3 in-aria-selected:bg-hover">
        <span className="flex h-5 items-center gap-1.5 pr-3">
          <span className="truncate text-[13.5px] font-medium">{entry.title.split(" and ")[0]}</span>
          {entry.pro && <ProBadge small />}
        </span>
        <span className="mt-2.5 block aspect-[1.7] overflow-hidden rounded-tl-[8px] border-t border-l border-line bg-page">{entry.thumb && <Thumb {...entry.thumb} />}</span>
      </span>
    );
  if (layout === "docs")
    return (
      <span className="flex min-h-11 items-center gap-3 px-2 py-1.5">
        <BookOpenIcon className="size-4 shrink-0 text-ink-2" />
        <span className="shrink-0 font-medium">{entry.title}</span>
        {entry.pro && <ProBadge small />}
        <span aria-hidden className="truncate text-[13px] text-ink-2">
          {entry.text}
        </span>
      </span>
    );
  if (layout === "icons")
    return (
      <span className="grid justify-items-center gap-2.5 px-1.5 pt-4 pb-3">
        <Shapes entry={entry} className="size-6" />
        <span className="w-full truncate text-center text-[12.5px] text-ink-2">{entry.title}</span>
      </span>
    );
  const thumb = view?.thumb ?? entry.thumb;
  /* What was asked for says more than where it comes from. */
  const note = view ? (view.thumb ? view.label : `Includes: ${view.label}`) : entry.from;
  const told = view || (entry.pro && entry.from) || entry.kind === "flow";
  return (
    <span className="block p-2">
      <span className="block aspect-[1.6] overflow-hidden rounded-[10px] border border-line bg-page">{thumb ? <Thumb {...thumb} /> : entry.shapes && <Shapes entry={entry} className="m-auto h-full w-7" />}</span>
      <span className="mt-2 flex items-center gap-1.5 px-0.5">
        <span className="truncate text-[13.5px] font-medium">{entry.title}</span>
        {entry.pro && <ProBadge small />}
      </span>
      <span aria-hidden={!told} className="block h-[18px] truncate px-0.5 text-[12.5px] text-ink-2">
        {note || (entry.kind === "set" ? "Group of screens" : entry.kind === "product" ? "Whole product" : entry.kind === "icon" ? "Icon" : "")}
      </span>
    </span>
  );
}

const KindIcon = ({ kind }: { kind: SectionId }) => {
  const Icon = KINDS.find((one) => one.id === kind)!.icon;
  return <Icon play="none" className="size-4 text-ink-2" />;
};

const Shapes = ({ entry, className }: { entry: Entry; className?: string }) => (
  /* The shapes are our own, written by lib/icon-svg.ts when the site is built. */
  <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" className={className} dangerouslySetInnerHTML={{ __html: entry.shapes ?? "" }} />
);

/** The place of the first pictures, so nothing jumps when they come. */
const Waiting = () => (
  <div role="status">
    <span className="sr-only">Loading</span>
    <div aria-hidden className={cn("pt-9", LAYOUT.pictures)}>
      {[0, 1, 2, 3, 4, 5].map((n) => (
        <div key={n} className="p-2">
          <div className="aspect-[1.6] rounded-[10px] bg-fill" />
          <div className="mt-2 h-10" />
        </div>
      ))}
    </div>
  </div>
);

const Failed = ({ again }: { again: () => void }) => (
  <p className="flex items-center justify-center gap-3 py-10 text-ink-2">
    The list did not load.
    <Button size="sm" variant="secondary" onClick={again}>
      Try again
    </Button>
  </p>
);
