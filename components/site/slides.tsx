"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { Button } from "@/components/ui/button";
import type { Picture } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { ProBadge } from "./pro-badge";

export type Slide = { id: string; title: string; text: string; href: string; pro?: boolean; wide: Picture; /** The same page at night, for a screen that follows the mode of the site. */ dark?: Picture; phone: Picture };

function SlidePicture({ wide, phone, eager, className }: { wide: Picture; phone?: Picture; eager?: boolean; className: string }) {
  return (
    <picture>
      {/* A page made for a wide window can't be read on a phone, so a phone gets the page at its own size. */}
      {phone && <source media="(max-width: 639px)" srcSet={phone.src} width={phone.width} height={phone.height} />}
      {/* The pictures are small AVIF files already, so there is nothing for an image service to do. */}
      <img src={wide.src} width={wide.width} height={wide.height} alt="" draggable={false} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" className={cn("h-auto w-full", className)} />
    </picture>
  );
}

/*
 * Screens in a row, one in the middle and the edges of the next ones beside it.
 * The browser does the scrolling, so a swipe, a trackpad and the arrow keys all
 * work. They are pictures, and only the one in the middle and the ones next to
 * it load, so the row costs a visitor little.
 */
export function Slides({ label, slides, first = false }: { label: string; slides: Slide[]; /** The row is on screen when the page opens, so its first picture comes before the rest. */ first?: boolean }) {
  const row = useRef<HTMLUListElement>(null);
  /* Where a press is taking it, so a second quick press counts from there. */
  const target = useRef<number | null>(null);
  /* Where the row is. A press can come before `now` is drawn, so it reads this. */
  const here = useRef(0);
  const [now, setNow] = useState(0);
  /* A picture stays once it was close, so going back to it does not blink. */
  const [seen, setSeen] = useState(1);

  const rest = () => {
    target.current = null;
  };
  /* The end of an earlier scroll can come in after a new press. Only the end at the place it was going to counts. */
  const ended = () => {
    const el = row.current;
    if (!el || target.current === null) return;
    const [one, two] = el.children as unknown as HTMLElement[];
    if (Math.abs(el.scrollLeft - target.current * (two.offsetLeft - one.offsetLeft)) < 2) rest();
  };
  const measure = () => {
    const el = row.current;
    if (!el) return;
    const [one, two] = el.children as unknown as HTMLElement[];
    const at = Math.max(0, Math.min(slides.length - 1, Math.round(el.scrollLeft / (two.offsetLeft - one.offsetLeft))));
    if (at === target.current) target.current = null;
    here.current = at;
    setNow(at);
    setSeen((old) => Math.max(old, at + 1));
  };
  /* A reload can come back with the row already scrolled. */
  useEffect(() => {
    measure();
    return () => {
      target.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (to: number) => {
    const el = row.current;
    const at = Math.max(0, Math.min(slides.length - 1, to));
    if (!el || at === (target.current ?? here.current)) return;
    const [one, two] = el.children as unknown as HTMLElement[];
    target.current = at;
    setSeen((old) => Math.max(old, at + 1));
    el.scrollTo({ left: at * (two.offsetLeft - one.offsetLeft) });
  };
  const step = (by: number) => go((target.current ?? here.current) + by);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
      }}
      className="[--slide:min(76vw,320px)] sm:[--slide:min(82vw,1088px)]"
    >
      {/* As wide as the window. The site layout clips what goes past it. The side padding puts the first and the last in the middle too. */}
      <ul
        ref={row}
        tabIndex={0}
        aria-label={`${label}, scroll sideways`}
        onScroll={measure}
        onScrollEnd={ended}
        onFocus={rest}
        onPointerDown={rest}
        onWheel={rest}
        className="relative left-1/2 flex w-screen -translate-x-1/2 snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-smooth px-[calc(50vw-var(--slide)/2)] pt-1 pb-3 [scrollbar-width:none] focus-ring-inset motion-reduce:scroll-auto sm:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, n) => {
          const middle = n === now;
          return (
            <li key={slide.id} className="group relative w-(--slide) shrink-0 snap-center snap-always">
              <div className="aspect-[390/600] overflow-hidden rounded-card border border-line bg-fill sm:aspect-[1440/860]">
                {n <= seen &&
                  (slide.dark ? (
                    <>
                      {/* Dark is where the site starts, so that one is the first to load. The hidden one never does when it is lazy. */}
                      <SlidePicture wide={slide.dark} phone={slide.phone} eager={first && n === 0} className="hidden max-sm:block dark:block" />
                      <SlidePicture wide={slide.wide} className="max-sm:hidden dark:hidden" />
                    </>
                  ) : (
                    <SlidePicture wide={slide.wide} phone={slide.phone} eager={first && n === 0} className="block" />
                  ))}
              </div>
              <div className={cn("mt-4 px-1 text-center transition-opacity duration-300 ease-plain focus-within:opacity-100 motion-reduce:transition-none", !middle && "opacity-0")}>
                <h3 className="flex items-center justify-center gap-2 text-[16px] font-medium">
                  {/* The link covers the picture too. */}
                  <Link href={slide.href} className="inline-flex items-center gap-1.5 outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline-inset">
                    {slide.title}
                    <ArrowRightIcon className="size-4 text-ink-3 transition-colors group-hover:text-ink" />
                  </Link>
                  {slide.pro && <ProBadge />}
                </h3>
                <p className="mx-auto mt-1 max-w-[52ch] text-[14.5px] leading-relaxed text-balance text-ink-2">{slide.text}</p>
              </div>
              {/* A press on a neighbour brings it to the middle. The link under it stays for the keyboard and a screen reader. */}
              {!middle && <button type="button" tabIndex={-1} aria-hidden onClick={() => go(n)} className="absolute inset-0 z-1 cursor-pointer" />}
            </li>
          );
        })}
      </ul>

      <div className="mt-3 flex items-center justify-center gap-4">
        {/* At the ends they only look disabled. A disabled button would lose the focus. */}
        <Button variant="secondary" size="icon-lg" aria-label="Previous screen" aria-disabled={now === 0 || undefined} onClick={() => step(-1)}>
          <ArrowLeftIcon />
        </Button>
        <span aria-hidden className="flex items-center gap-2">
          {slides.map((slide, n) => (
            <span key={slide.id} className={cn("h-1.5 rounded-pill transition-[width,background-color] duration-300 ease-plain motion-reduce:transition-none", n === now ? "w-5 bg-ink" : "w-1.5 bg-line-strong")} />
          ))}
        </span>
        <span aria-live="polite" className="sr-only">
          {slides[now].title}, {now + 1} of {slides.length}
        </span>
        <Button variant="secondary" size="icon-lg" aria-label="Next screen" aria-disabled={now === slides.length - 1 || undefined} onClick={() => step(1)}>
          <ArrowRightIcon />
        </Button>
      </div>
    </div>
  );
}
