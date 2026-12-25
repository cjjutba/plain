"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { PauseIcon } from "@/components/icons/pause";
import { PlayIcon } from "@/components/icons/play";
import { SearchIcon } from "@/components/icons/search";
import { Button } from "@/components/ui/button";
import type { Picture } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { ProBadge } from "./pro-badge";
import { OPEN_SEARCH } from "./search";
import { setStopped, useLessMotion, useSeen, useStopped } from "./seen";

export type Find = { id: string; title: string; pro: boolean; picture: Picture };
/** A search and what it finds: a wide page and a phone in turn, as many for each search. */
export type HomeQuery = { words: string; finds: Find[] };

/* In milliseconds: a letter typed, a letter taken away, and how long the words stay. */
const TYPE = 75;
const ERASE = 32;
const HOLD = 4200;
/* A picture comes in this long, and each one starts a little after the one before it. globals.css has the move. */
const COME = 700;
const STEP = 70;

const COPIES = [0, 1, 2];
const isWide = (n: number) => n % 2 === 0;

/** The pictures of a search are asked for while the one before it is on the page. After a while it goes on without them. */
const ready = (finds: Find[]) =>
  Promise.race([
    Promise.allSettled(
      finds.map(({ picture }) => {
        const img = new Image();
        img.src = picture.src;
        return img.decode();
      }),
    ),
    new Promise((done) => setTimeout(done, 3000)),
  ]);

const Shot = ({ picture, className, style }: { picture: Picture; className?: string; style?: React.CSSProperties }) => (
  /* A small AVIF file already, so there is nothing for an image service to do. */
  // eslint-disable-next-line @next/next/no-img-element
  <img src={picture.src} width={picture.width} height={picture.height} alt="" draggable={false} loading="lazy" decoding="async" className={cn("absolute inset-0 size-full object-cover object-top", className)} style={style} />
);

/**
 * A search that types itself, over a row of screens that moves all the time. When the words
 * are there, the row turns into what they find. The words are a button that opens the search
 * of the site, and every picture is a link.
 *
 * There are three copies of the row, so the end meets the start and two of them always cover a
 * wide window (.home-row in globals.css). It all waits for the button, which stops the rest of the page too, for the mouse, for the keyboard
 * and when it is out of view.
 * For people who ask for less motion it stands still, and they scroll the row.
 */
export function HomeSearch({ queries }: { queries: HomeQuery[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.15);
  const still = useLessMotion();
  const track = useRef<HTMLDivElement>(null);
  const paused = useStopped();
  const [held, setHeld] = useState(false);
  /* The words so far, and the search the row shows. `before` is under it until it has come in. */
  const [text, setText] = useState(queries[0].words);
  const [{ at, before }, setRow] = useState<{ at: number; before?: number }>({ at: 0 });
  const now = useRef(0);
  const running = seen && !still && !paused && !held;

  useEffect(() => {
    if (!running) return;
    let over = false;
    let timer: ReturnType<typeof setTimeout>;
    const wait = (ms: number) => new Promise<void>((done) => (timer = setTimeout(done, ms)));
    void (async () => {
      /* It can have been stopped in the middle of a word. */
      setText(queries[now.current].words);
      for (;;) {
        const next = (now.current + 1) % queries.length;
        const loaded = ready(queries[next].finds);
        await wait(HOLD);
        if (over) return;
        for (let n = queries[now.current].words.length - 1; n >= 0; n--) {
          setText(queries[now.current].words.slice(0, n));
          await wait(ERASE);
          if (over) return;
        }
        await loaded;
        if (over) return;
        const { words } = queries[next];
        for (let n = 1; n <= words.length; n++) {
          setText(words.slice(0, n));
          await wait(TYPE);
          if (over) return;
        }
        setRow({ at: next, before: now.current });
        now.current = next;
      }
    })();
    return () => {
      over = true;
      clearTimeout(timer);
    };
  }, [running, queries]);

  /* The keyboard can reach a picture that is out of sight, so the row goes to it. */
  const show = (item: HTMLElement) => {
    const el = track.current;
    if (!el || !item.matches(":has(:focus-visible)")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return item.scrollIntoView({ block: "nearest", inline: "center" });
    const moving = el.getAnimations()[0];
    const timing = moving?.effect?.getComputedTiming();
    if (!timing) return;
    const one = el.offsetWidth / COPIES.length;
    /* Never the very end, which is the start again. */
    const x = Math.min(-1, Math.max(-one, (window.innerWidth - item.offsetWidth) / 2 - item.offsetLeft));
    moving.currentTime = (timing.delay ?? 0) + (1 + x / one) * Number(timing.duration);
  };

  const { words, finds } = queries[at];
  return (
    <div ref={ref}>
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-3 px-5 sm:px-10 lg:px-14">
        <button
          type="button"
          aria-label={`Search for ${words}`}
          onClick={() => window.dispatchEvent(new CustomEvent(OPEN_SEARCH, { detail: words }))}
          className="-ml-1 flex h-12 min-w-0 items-center gap-3 rounded-lg px-1 text-[clamp(22px,2.6vw,30px)] font-medium tracking-[-0.03em] focus-ring"
        >
          <SearchIcon className="size-[0.95em] shrink-0" />
          <span className="flex items-center truncate">
            {text}
            <span aria-hidden className={cn("ml-0.5 h-[1.05em] w-[2px] shrink-0 bg-brand", running && "home-caret")} />
          </span>
        </button>
        <Button variant="ghost" size="icon-md" aria-label={paused ? "Move the screens" : "Stop the screens"} onClick={() => setStopped(!paused)} className="shrink-0 text-ink-3 hover:text-ink motion-reduce:hidden">
          {paused ? <PlayIcon /> : <PauseIcon />}
        </Button>
      </div>
      <div
        role="region"
        aria-label="Screens from Plain"
        className="home-row relative left-1/2 mt-7 w-screen -translate-x-1/2"
        data-paused={paused || !seen || undefined}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <div className="overflow-clip motion-reduce:overflow-x-auto">
          <div ref={track} className="home-row-track flex w-max motion-reduce:pl-3 motion-reduce:sm:pl-8">
            {COPIES.map((copy) => (
              <ul key={copy} role="list" aria-hidden={copy > 0 || undefined} className={cn("flex", copy > 0 && "motion-reduce:hidden")}>
                {finds.map((find, n) => (
                  <li key={n} onFocus={(e) => show(e.currentTarget)} className="mr-3 shrink-0 sm:mr-5">
                    <Link href={`/screens/${find.id}`} prefetch={false} tabIndex={copy > 0 ? -1 : undefined} className={cn("relative block h-(--row-height) overflow-hidden rounded-card bg-fill focus-ring-inset after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line", isWide(n) ? "aspect-[1.6]" : "aspect-[0.6]")}>
                      {before !== undefined && <Shot key={queries[before].finds[n].id} picture={queries[before].finds[n].picture} />}
                      {/* The one that comes is drawn over the other, which stays under it. */}
                      <Shot key={find.id} picture={find.picture} className={before === undefined ? undefined : "home-come"} style={{ animationDelay: `${n * STEP}ms`, animationDuration: `${COME}ms` }} />
                      <span className="sr-only">{find.title}</span>
                      {find.pro && <ProBadge className="absolute top-3 left-3 z-10 my-0" />}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
