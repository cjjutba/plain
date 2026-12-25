"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { PauseIcon } from "@/components/icons/pause";
import { PlayIcon } from "@/components/icons/play";
import { Button } from "@/components/ui/button";
import type { Picture } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { useHeroPaused } from "./hero-motion";
import { ProBadge } from "./pro-badge";

export type RowScreen = { id: string; title: string; href: string; pro?: boolean; phone: Picture; /** Left out for a screen that shows as a phone on a computer too. */ wide?: Picture };

/* How many are on screen when the page opens. */
const FIRST = 3;

/*
 * Screens that move past from left to right, all the time. There are two copies
 * of the row, so the end meets the start and nobody sees it begin again. The first
 * copy has the links, and the second one is only for the eye and the mouse.
 * .home-row in globals.css moves it.
 *
 * It stops for the button, and while a link in it has the keyboard's focus. For
 * people who ask for less motion it stands still, and they scroll it instead.
 */
export function HomeRow({ label, screens }: { label: string; screens: RowScreen[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useHeroPaused();
  /* The rest of the pictures wait until the page has loaded. A lazy one would only start when it is already in view. */
  const [rest, setRest] = useState(false);
  useEffect(() => {
    const load = () => setRest(true);
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, []);

  /* The keyboard can reach one that is out of sight, so the row goes to it. */
  const show = (item: HTMLElement) => {
    const el = track.current;
    if (item.matches(":has(:focus-visible)") && matchMedia("(prefers-reduced-motion: reduce)").matches) return item.scrollIntoView({ block: "nearest", inline: "center" });
    const moving = el?.getAnimations()[0];
    const timing = moving?.effect?.getComputedTiming();
    if (!el || !moving || !timing || !item.matches(":has(:focus-visible)")) return;
    const half = el.offsetWidth / 2;
    /* Never the very end, which is the start again. */
    const x = Math.min(-1, Math.max(-half, (window.innerWidth - item.offsetWidth) / 2 - item.offsetLeft));
    moving.currentTime = (timing.delay ?? 0) + (1 + x / half) * Number(timing.duration);
  };

  return (
    <div role="region" aria-label={label} className="home-row" data-paused={paused || undefined}>
      <div className="overflow-clip motion-reduce:overflow-x-auto">
        <div ref={track} className="home-row-track flex w-max motion-reduce:pl-3 motion-reduce:sm:pl-8">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className={cn("flex", copy && "motion-reduce:hidden")}>
              {screens.map((screen, n) => {
                const { wide, phone } = screen;
                /* The page opens on the copy, a little before its first one. */
                const now = copy && n < FIRST;
                return (
                  <li key={screen.id} onFocus={(event) => show(event.currentTarget)} className="group relative mr-3 shrink-0 sm:mr-5">
                    <div className="h-(--row-height) overflow-hidden rounded-card border border-line bg-fill">
                      <picture>
                        {wide && <source media="(max-width: 639px)" srcSet={phone.src} width={phone.width} height={phone.height} />}
                        <img
                          src={(wide ?? phone).src}
                          srcSet={wide?.srcSet}
                          sizes={wide?.srcSet && "768px"}
                          width={(wide ?? phone).width}
                          height={(wide ?? phone).height}
                          alt=""
                          draggable={false}
                          decoding="async"
                          loading={now || rest ? "eager" : "lazy"}
                          fetchPriority={now && n === 0 ? "high" : undefined}
                          className="h-full w-auto max-w-none"
                        />
                      </picture>
                    </div>
                    <p className="mt-3 flex items-center gap-2 text-[14px] text-ink-2 transition-colors group-hover:text-ink">
                      {/* The link covers the picture too. */}
                      <Link href={screen.href} prefetch={false} tabIndex={copy ? -1 : undefined} className="outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline-inset">
                        {screen.title}
                      </Link>
                      {screen.pro && <ProBadge />}
                    </p>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-1 flex w-full max-w-[1200px] justify-end px-3 motion-reduce:hidden sm:px-8 lg:px-12">
        <Button variant="ghost" size="icon-md" aria-label={paused ? "Move the screens" : "Stop the screens"} onClick={() => setPaused(!paused)} className="text-ink-3 hover:text-ink">
          {paused ? <PlayIcon /> : <PauseIcon />}
        </Button>
      </div>
    </div>
  );
}
