"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";

import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { cn } from "@/lib/utils";

export type NavPage = { href: string; label: string; /** The page you are on. */ on: boolean };
export type LibraryPage = { href: string; label: string; count: number; /** A small drawing of what it is. */ art: React.ReactNode; /** For what is all Pro. */ badge?: React.ReactNode };

/** What the bar is made of. The controls beside it are made of the same. */
export const BAR = "border border-line bg-surface shadow-[inset_0_1px_0_color-mix(in_oklab,var(--ink)_7%,transparent)]";

const LINK = "relative z-10 flex h-9 items-center rounded-pill px-3.5 text-[14px] text-ink-2 transition-colors duration-(--motion-base) hover:text-ink focus-ring";
const LIBRARY = "library";
/** What is in the open bar beside its tiles: 4px between two, and 10px and a line at each end. */
const rest = (tiles: number) => (tiles - 1) * 4 + 22;

type Spot = { left: number; width: number; shown: boolean; /** Another number when it appears again, so it fades in there and does not slide in from its old place. */ time: number };

/*
 * The highlight behind a link: the one pointed at, or else the page you are on.
 * It is placed from the link's own place in the bar, so scrolling and a new mode
 * never move it. Until it has been measured, the link carries the look itself.
 */
function useSpot(nav: React.RefObject<HTMLElement | null>, at: string | undefined) {
  const [spot, setSpot] = useState<Spot | null>(null);
  useEffect(() => {
    const bar = nav.current;
    if (!bar) return;
    /* Runs once on observe, and again when a font load or a resize moves the links. */
    const watch = new ResizeObserver(() => {
      const link = at && bar.querySelector<HTMLElement>(`[data-link="${at}"]`);
      setSpot((was) => {
        if (!link) return was && { ...was, shown: false };
        return { left: link.offsetLeft, width: link.offsetWidth, shown: true, time: was ? was.time + (was.shown ? 0 : 1) : 0 };
      });
    });
    watch.observe(bar);
    return () => watch.disconnect();
  }, [nav, at]);
  return spot;
}

/**
 * The links in the middle of the bar. Library opens the bar itself: it grows into
 * the panel as one shape, while the links stay where they are. The panel is a
 * plain list of links right after its button, so Tab walks into it. Pointing at
 * Library with a mouse opens it too, and leaving the bar closes that again.
 */
export function MainNav({ path, library, pages, onCover }: { path: string; library: (LibraryPage & NavPage)[]; pages: NavPage[]; /** Tells how far the open panel reaches from the left of the window, or null when it closes. */ onCover: (right: number | null) => void }) {
  const nav = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = useId();
  /* "over" closes when the mouse leaves. "press" stays until it is closed. */
  const [open, setOpen] = useState<false | "over" | "press">(false);
  const [over, setOver] = useState<string>();
  const [tile, setTile] = useState<number | null>(null);
  /* Another page closes it, however someone got there. */
  const [last, setLast] = useState(path);
  if (last !== path) {
    setLast(path);
    setOpen(false);
  }

  const here = library.some((p) => p.on) ? LIBRARY : pages.find((p) => p.on)?.href;
  const spot = useSpot(nav, over ?? (open ? LIBRARY : here));
  const look = (key: string) => cn(LINK, key === here && "text-ink", key === here && !spot && "bg-fill");
  const lit = tile ?? library.findIndex((p) => p.on);

  const soon = (next: typeof open, wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), wait);
  };
  /* Next keeps a page that was left, with its bar, for the way back. It has to come back closed. */
  useEffect(
    () => () => {
      clearTimeout(timer.current);
      setOpen(false);
      setOver(undefined);
      setTile(null);
    },
    [],
  );

  /* A drawing moves for as long as its tile is pointed at. After that it ends its round, so it never stops halfway. */
  useEffect(() => {
    const at = tile !== null && list.current?.querySelectorAll<HTMLElement>("[data-tile]")[tile];
    if (!at) return;
    at.dataset.play = "";
  }, [tile]);

  useEffect(() => {
    if (!open) return;
    const box = nav.current!.getBoundingClientRect();
    const wide = list.current!.children[list.current!.children.length - 1].clientWidth * library.length + rest(library.length);
    onCover(box.left + (box.width + wide) / 2);
    const close = () => setOpen(false);
    const onPress = (e: PointerEvent) => !nav.current?.contains(e.target as Node) && close();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      if (nav.current?.contains(document.activeElement)) button.current?.focus();
    };
    document.addEventListener("pointerdown", onPress, true);
    document.addEventListener("keydown", onKey);
    /* A press in a preview never reaches this page. It only takes the focus from the window. */
    window.addEventListener("blur", close);
    window.addEventListener("resize", close);
    return () => {
      onCover(null);
      document.removeEventListener("pointerdown", onPress, true);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("blur", close);
      window.removeEventListener("resize", close);
    };
  }, [open, onCover, library.length]);

  return (
    <nav
      ref={nav}
      aria-label="Main"
      className="relative isolate hidden h-11 items-center gap-0.5 px-1 [--side:calc(50%-(var(--tiles)*var(--tile)+var(--rest))/2)] [--tile:128px] lg:flex xl:[--tile:144px]"
      style={{ "--tiles": library.length, "--rest": `${rest(library.length)}px` } as React.CSSProperties}
      onPointerOver={(e) => {
        if (e.pointerType !== "mouse") return;
        const target = e.target as HTMLElement;
        setOver(target.closest<HTMLElement>("[data-link]")?.dataset.link ?? (target.closest("[data-panel]") && open ? LIBRARY : undefined));
      }}
      onPointerEnter={() => open && clearTimeout(timer.current)}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        setOver(undefined);
        clearTimeout(timer.current);
        if (open === "over") soon(false, 180);
      }}
      onBlur={(e) => {
        /* Nothing takes the focus when the empty part of the panel is pressed, and then it stays open. */
        const to = e.relatedTarget as HTMLElement | null;
        if (to && !to.closest("[data-panel]") && to !== button.current) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        data-link={LIBRARY}
        aria-current={here === LIBRARY || undefined}
        aria-expanded={Boolean(open)}
        aria-controls={id}
        onPointerEnter={(e) => e.pointerType === "mouse" && !open && soon("over", 50)}
        onPointerLeave={() => !open && clearTimeout(timer.current)}
        onClick={(e) => {
          /* Safari does not focus a button that is pressed. */
          e.currentTarget.focus();
          clearTimeout(timer.current);
          /* A press on what the mouse has just opened keeps it open. */
          setOpen(open === "press" ? false : "press");
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown") return;
          e.preventDefault();
          setOpen("press");
          /* A closed panel can't take the focus, so wait until it shows. */
          requestAnimationFrame(() => nav.current?.querySelector<HTMLElement>("[data-panel] a")?.focus());
        }}
        className={cn(look(LIBRARY), "gap-1 pe-2.5", open && "text-ink")}
      >
        Library
        <ChevronDownIcon play="none" aria-hidden className={cn("size-3.5 text-ink-3 transition-transform duration-(--motion-slow) ease-plain motion-reduce:transition-none", open && "-rotate-180")} />
      </button>

      {/* The bar and the panel are this one shape. Only it changes size: what is in it is placed from the middle, which never moves, so no letter does either. It clips and does not hide: a small panel that hides can still be scrolled, and a link that gets the focus then shifts the others. */}
      <div
        data-panel
        className={cn(
          BAR,
          "absolute z-0 overflow-clip rounded-[22px] ease-plain transition-[inset,box-shadow] motion-reduce:transition-none",
          open ? "top-0 right-(--side) bottom-[-164px] xl:bottom-[-176px] left-(--side) shadow-pop duration-(--motion-slow)" : "inset-0 duration-(--motion-base)",
        )}
      >
        <ul
          ref={list}
          id={id}
          aria-label="Library"
          onPointerLeave={() => setTile(null)}
          onAnimationIteration={(e) => {
            const at = (e.target as Element).closest<HTMLElement>("[data-tile]");
            if (at && at.dataset.tile !== String(tile)) delete at.dataset.play;
          }}
          onKeyDown={(e) => {
            const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
            if (!step) return;
            e.preventDefault();
            const links = [...e.currentTarget.querySelectorAll("a")];
            links[(links.indexOf(document.activeElement as HTMLAnchorElement) + step + links.length) % links.length].focus();
          }}
          className={cn("absolute top-12 left-1/2 flex w-max -translate-x-1/2 gap-1", !open && "invisible transition-[visibility] duration-(--motion-fast)")}
        >
          {lit >= 0 && (
            <li
              aria-hidden
              className="absolute inset-y-0 left-0 w-(--tile) rounded-[14px] bg-fill transition-[translate] duration-(--motion-slow) ease-plain motion-reduce:transition-none starting:opacity-0"
              style={{ translate: `calc(${lit} * (var(--tile) + 4px)) 0` }}
            />
          )}
          {library.map((p, n) => (
            <li
              key={p.href}
              data-tile={n}
              className={cn("w-(--tile) transition-opacity ease-plain", open ? "duration-(--motion-base)" : "opacity-0 duration-(--motion-fast)")}
              style={open ? { transitionDelay: `${30 + Math.abs(n - (library.length - 1) / 2) * 20}ms` } : undefined}
            >
              <Link
                href={p.href}
                aria-current={p.on ? "page" : undefined}
                onPointerEnter={() => setTile(n)}
                onFocus={() => setTile(n)}
                onBlur={() => setTile(null)}
                onClick={(e) => {
                  setOpen(false);
                  /* Not back to the button: there the arrow that scrolls the new page would open the panel again. */
                  e.currentTarget.blur();
                }}
                className="group/tile relative block rounded-[14px] p-3 focus-ring-inset"
              >
                {p.art}
                <span className="mt-2.5 flex h-6 items-center gap-2 text-[14px] font-medium xl:text-[15px] text-ink">
                  {p.label} {p.badge}
                </span>{" "}
                <span className="block text-[13.5px] text-ink-2 tabular-nums">{p.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {spot && (
        <span
          key={spot.time}
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-1 left-0 z-[1] rounded-pill bg-fill transition-[translate,width,opacity] duration-(--motion-slow) ease-plain motion-reduce:transition-opacity starting:opacity-0",
            !spot.shown && "opacity-0",
          )}
          style={{ translate: `${spot.left}px 0`, width: spot.width }}
        />
      )}
      {pages.map((p) => (
        <Link key={p.href} href={p.href} data-link={p.href} aria-current={p.on ? "page" : undefined} className={look(p.href)}>
          {p.label}
        </Link>
      ))}
    </nav>
  );
}
