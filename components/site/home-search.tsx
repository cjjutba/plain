"use client";

import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";

import { PauseIcon } from "@/components/icons/pause";
import { PlayIcon } from "@/components/icons/play";
import { SearchIcon } from "@/components/icons/search";
import { Button } from "@/components/ui/button";
import { FINDS_KEY, FINDS_STYLE, type FindsAt } from "@/lib/finds-script";
import type { Picture } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { GUTTER } from "./frame";
import { OPEN_SEARCH } from "./search";
import { setStopped, useLessMotion, useSeen, useStopped } from "./seen";

export type Find = { id: string; title: string; picture: Picture };
/** A search and what it finds: a wide page and a phone in turn, as many for each search. */
export type HomeQuery = { words: string; /** How the title ends while it is there. */ needs: string; finds: Find[] };

/* In milliseconds: from one search to the next, and how long the change takes. globals.css has the moves. */
const EVERY = 4000;
const TURN = 700;
/* A letter typed, and one taken away, like someone at a keyboard. Each takes up to a part of that more or less. */
const TYPE = { beat: 90, uneven: 0.35 };
const ERASE = { beat: 55, uneven: 0.15 };
/* With nothing there, before the next word. */
const REST = 300;

const COPIES = [0, 1, 2];
const isWide = (n: number) => n % 2 === 0;

/** The others in a random order, so none comes twice in a row and all of them have a turn. */
function shuffled(many: number, but: number) {
  const list = Array.from({ length: many }, (_, n) => n).filter((n) => n !== but);
  for (let n = list.length - 1; n > 0; n--) {
    const other = Math.floor(Math.random() * (n + 1));
    [list[n], list[other]] = [list[other], list[n]];
  }
  return list;
}

function read(many: number): FindsAt | undefined {
  try {
    const { at, rest, row, spent } = JSON.parse(localStorage.getItem(FINDS_KEY) ?? "") as FindsAt;
    const known = (n: unknown) => Number.isInteger(n) && (n as number) >= 0 && (n as number) < many;
    if (!known(at) || !Array.isArray(rest)) return;
    return { at, rest: rest.filter((n) => known(n) && n !== at), row: row >= 0 && row < 1 ? row : 0, spent: spent >= 0 ? spent : 0 };
  } catch {}
}

/** The very pictures that come next, ready to be painted. After a while it goes on without them. */
const ready = (pictures: HTMLImageElement[]) => Promise.race([Promise.allSettled(pictures.map((one) => one.decode())), new Promise((done) => setTimeout(done, 3000))]);

/** Counts from 0 to `to` by the clock, however busy the page is. It stops when `over` says so. */
const count = (to: number, { beat, uneven }: typeof TYPE, over: () => boolean, each: (n: number) => void) =>
  new Promise<void>((done) => {
    const begin = performance.now();
    /* When each one is due. */
    let due = 0;
    const times = Array.from({ length: to }, () => (due += beat * (1 + uneven * (Math.random() * 2 - 1))));
    const step = () => {
      if (over()) return done();
      const n = times.filter((time) => time <= performance.now() - begin).length;
      each(n);
      if (n < to) requestAnimationFrame(step);
      else done();
    };
    step();
  });

/** What the row shows, what it goes to and what it leaves. All of them are in the page, and only these are drawn. What it left stays under it, in case a picture is late. */
type Turn = { at: number; next?: number; old?: number };
const showOf = (n: number, { at, next, old }: Turn) => (n === at ? (old === undefined ? "now" : "come") : n === old ? "old" : n === next ? "next" : undefined);

/** The end of the title. Its letters are apart, so they can rise one after the other (.home-need in globals.css). */
function Need({ text }: { text: string }) {
  let n = 0;
  return text.split(" ").map((word, at) => (
    <Fragment key={at}>
      {at > 0 && " "}
      {[...word].map((letter) => (
        <span key={n} style={{ "--n": n++ } as CSSProperties} className="inline-block">
          {letter}
        </span>
      ))}
    </Fragment>
  ));
}

/**
 * A search that types something, takes it away a letter at a time and types something else every few seconds, over a row of screens that moves all the time and
 * turns into what the words find. The words are a button that opens the search
 * of the site, and every picture is a link.
 *
 * The next pictures are in place before their turn, unseen, so the change is one fade. It begins with
 * the first letter. Words that are stopped halfway are there whole. The order is
 * random, and a reload goes on where the page was (lib/finds-script.ts).
 *
 * The title over it says what an app needs, in step with the search: it turns with the first letter. A
 * screen reader gets one title that stays.
 *
 * There are three copies of the row, so the end meets the start and two of them always cover a
 * wide window (.home-row in globals.css). It all waits for the button, which stops the rest of the page too, for the mouse, for the keyboard
 * and when it is out of view.
 * For people who ask for less motion it stands still, and they scroll the row.
 */
export function HomeSearch({ queries, title }: { queries: HomeQuery[]; /** Classes of the title. */ title?: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.15);
  const still = useLessMotion();
  const track = useRef<HTMLDivElement>(null);
  const paused = useStopped();
  const [held, setHeld] = useState(false);
  const [turn, setTurn] = useState<Turn>({ at: 0 });
  /* How many letters are there while it types or takes away. */
  const [letters, setLetters] = useState<number>();
  const now = useRef({ at: 0, rest: [] as number[], spent: 0 });
  /* When these words began to count, while they do. */
  const since = useRef<number>(undefined);
  const running = seen && !still && !paused && !held;
  const many = queries.length;

  /* Before the first paint, so nobody sees the first search and then another. */
  useLayoutEffect(() => {
    const el = track.current!;
    const saved = read(many);
    if (saved) {
      now.current = saved;
      el.style.setProperty("--row-at", String(-saved.row));
      // eslint-disable-next-line react-hooks/set-state-in-effect -- only the browser knows where it was
      setTurn({ at: saved.at });
    }
    document.getElementById(FINDS_STYLE)?.remove();
    const save = () => {
      const spent = since.current === undefined ? now.current.spent : performance.now() - since.current;
      const row = el.getAnimations()[0]?.effect?.getComputedTiming().progress ?? 0;
      try {
        localStorage.setItem(FINDS_KEY, JSON.stringify({ ...now.current, row, spent } satisfies FindsAt));
      } catch {}
    };
    window.addEventListener("pagehide", save);
    return () => {
      window.removeEventListener("pagehide", save);
      save();
    };
  }, [many]);

  useEffect(() => {
    if (!running) return;
    let over = false;
    let timer: ReturnType<typeof setTimeout>;
    const wait = (ms: number) => new Promise<void>((done) => (timer = setTimeout(done, ms)));
    /* It can have been stopped after a while, and goes on from there. */
    since.current = performance.now() - now.current.spent;
    void (async () => {
      for (;;) {
        const { at } = now.current;
        if (now.current.rest.length === 0) now.current.rest = shuffled(many, at);
        const [next, ...rest] = now.current.rest;
        setTurn((turn) => ({ ...turn, next }));
        await wait(Math.max(TURN, EVERY - REST - queries[at].words.length * ERASE.beat - (performance.now() - since.current!)));
        if (over) return;
        await ready([...track.current!.querySelectorAll<HTMLImageElement>(`[data-find="${next}"]`)]);
        if (over) return;
        const from = queries[at].words.length;
        await count(from, ERASE, () => over, (n) => setLetters(from - n));
        if (over) return;
        await wait(REST);
        if (over) return;
        now.current = { at: next, rest, spent: 0 };
        since.current = performance.now();
        setTurn({ at: next, old: at });
        /* The next pictures wait until this change is over. */
        const faded = wait(TURN);
        await count(queries[next].words.length, TYPE, () => over, setLetters);
        if (over) return;
        setLetters(undefined);
        await faded;
        if (over) return;
      }
    })();
    return () => {
      over = true;
      clearTimeout(timer);
      now.current.spent = Math.min(EVERY, performance.now() - since.current!);
      since.current = undefined;
      setLetters(undefined);
    };
  }, [running, many, queries]);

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

  const { words, finds } = queries[turn.at];
  return (
    <div ref={ref}>
      <h2 className={title}>
        Every app needs <span className="sr-only">{queries[0].needs}</span>
        {/* On a phone it has a line of its own, so the title is as high for each of them. */}
        <span aria-hidden className="grid sm:inline-grid">
          {queries.map((one, n) => (
            <span key={one.words} data-find={n} data-show={showOf(n, turn)} className="home-need col-start-1 row-start-1 whitespace-nowrap">
              <Need text={one.needs} />
            </span>
          ))}
        </span>{" "}
        <span className="block text-ink-2">Yours is already built.</span>
      </h2>
      <div className={cn("flex items-center justify-between gap-3", GUTTER)}>
        <button
          type="button"
          aria-label={`Search for ${words}`}
          onClick={() => window.dispatchEvent(new CustomEvent(OPEN_SEARCH, { detail: words }))}
          className="-ml-1 flex h-12 min-w-0 items-center gap-3 rounded-lg px-1 text-[clamp(22px,2.6vw,30px)] font-medium tracking-[-0.03em] focus-ring"
        >
          <SearchIcon className="size-[0.95em] shrink-0" />
          <span aria-hidden className="grid text-left">
            {queries.map((one, n) => (
              <span key={one.words} data-find={n} data-show={showOf(n, turn)} className="home-words col-start-1 row-start-1 whitespace-nowrap">
                {n === turn.at ? one.words.slice(0, letters) : one.words}
                <span className={cn("ml-[0.08em] inline-block h-[1em] w-[2px] translate-y-[0.14em] bg-brand motion-reduce:hidden", running && letters === undefined && "home-caret")} />
              </span>
            ))}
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
                    <Link href={`/screens/${find.id}`} prefetch={false} tabIndex={copy > 0 ? -1 : undefined} className={cn("relative isolate block h-(--row-height) overflow-hidden rounded-card bg-fill focus-ring-inset after:absolute after:inset-0 after:z-2 after:rounded-[inherit] after:border after:border-line", isWide(n) ? "aspect-[1.6]" : "aspect-[0.6]")}>
                      {queries.map((one, of) => {
                        const { src, width, height } = one.finds[n].picture;
                        const show = showOf(of, turn);
                        /* A small AVIF file already, so there is nothing for an image service to do. One that is not drawn never loads, because it is lazy. */
                        // eslint-disable-next-line @next/next/no-img-element
                        return <img key={of} data-find={of} data-show={show} src={src} width={width} height={height} alt="" draggable={false} loading={show === "next" ? "eager" : "lazy"} decoding="sync" className="home-find absolute inset-0 size-full object-cover object-top" />;
                      })}
                      <span className="sr-only">{find.title}</span>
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
