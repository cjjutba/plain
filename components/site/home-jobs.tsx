"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ProBadge } from "@/components/site/pro-badge";
import type { Picture } from "@/lib/pro";
import { cn } from "@/lib/utils";

export type Job = { id: string; title: string; count: number; href: string; pro?: boolean; screens: { name: string; title: string; picture: Picture }[] };

/* Three phones that stand on the lower edge, the middle one higher. */
function Phones({ job, className }: { job: Job; className?: string }) {
  return (
    <ul key={job.id} className={cn("flex animate-in items-start gap-3 duration-300 fade-in motion-reduce:animate-none sm:gap-5", className)}>
      {job.screens.map((screen, n) => (
        <li key={screen.name} className={cn("group/phone relative min-w-0 flex-1 overflow-hidden rounded-[18px] border border-line bg-page shadow-pop transition-[translate] duration-(--motion-slow) ease-plain hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:rounded-[22px]", n !== 1 && "mt-6 sm:mt-12")}>
          {/* eslint-disable-next-line @next/next/no-img-element -- already small, and in the right size */}
          <img src={screen.picture.src} width={screen.picture.width} height={screen.picture.height} alt="" loading="lazy" decoding="async" className="block h-auto w-full" />
          <Link href={`/screens/${screen.name}`} aria-label={screen.title} className="absolute inset-0 rounded-[inherit] focus-ring-inset" />
        </li>
      ))}
    </ul>
  );
}

/** What a launch needs, as a list of words. The one that is picked shows three of its screens. */
export function Jobs({ jobs }: { jobs: Job[] }) {
  const [at, setAt] = useState(0);
  const job = jobs[at];

  /* A mouse that rests on a word picks it. One on its way to the pictures crosses other words, and those stay as they are. */
  const wait = useRef<{ n: number; timer: ReturnType<typeof setTimeout> } | null>(null);
  const forget = () => {
    if (wait.current) clearTimeout(wait.current.timer);
    wait.current = null;
  };
  useEffect(() => forget, []);
  /* Where the mouse was. Scrolling the list under a still mouse is no move, and `movementX` stays 0 in some browsers. */
  const mouse = useRef<{ x: number; y: number } | null>(null);
  const point = (n: number, event: React.PointerEvent) => {
    const from = mouse.current;
    if (event.pointerType !== "mouse" || !from || (from.x === event.clientX && from.y === event.clientY)) return;
    /* Where the pictures sit in the list, only a press opens them. */
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (wait.current?.n === n) return;
    forget();
    wait.current = { n, timer: setTimeout(() => setAt(n), 120) };
  };

  /* On a phone the pictures sit in the list, so closing the ones above would move the pressed row away. */
  const pick = (n: number, row: HTMLElement) => {
    forget();
    const top = row.getBoundingClientRect().top;
    flushSync(() => setAt(n));
    window.scrollBy({ top: row.getBoundingClientRect().top - top, behavior: "instant" });
  };

  return (
    <div
      className="grid gap-x-14 lg:grid-cols-[300px_minmax(0,1fr)]"
      onPointerMove={(event) => (mouse.current = { x: event.clientX, y: event.clientY })}
      onPointerLeave={() => (mouse.current = null)}
    >
      <ul className="flex flex-col justify-between [overflow-anchor:none]">
        {jobs.map((one, n) => {
          const on = n === at;
          return (
            <li key={one.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={(event) => pick(n, event.currentTarget)}
                onPointerMove={(event) => point(n, event)}
                onPointerLeave={forget}
                className={cn("flex w-full items-center gap-2.5 rounded-[10px] py-2 text-left text-[clamp(24px,2.5vw,30px)] leading-tight font-semibold tracking-[-0.03em] text-ink-3 transition-colors duration-(--motion-base) hover:text-ink focus-ring", on && "text-ink")}
              >
                {one.title}
                {one.pro && <ProBadge />}
                <span className="ml-auto text-[14px] font-normal tracking-normal text-ink-2 tabular-nums">{one.count}</span>
              </button>
              {on && (
                <div className="mt-2 mb-5 overflow-hidden rounded-[22px] bg-fill px-4 pt-5 lg:hidden">
                  <Phones job={one} className="h-[206px] sm:h-[400px]" />
                </div>
              )}
              {on && <More job={one} className="mb-5 lg:hidden" />}
            </li>
          );
        })}
      </ul>
      <div className="max-lg:hidden">
        <div className="h-[448px] overflow-hidden rounded-[28px] bg-fill px-6 pt-10">
          <Phones job={job} />
        </div>
        <More job={job} className="mt-4" />
      </div>
    </div>
  );
}

function More({ job, className }: { job: Job; className?: string }) {
  return (
    <Link href={job.href} className={cn("inline-flex items-center gap-1.5 rounded-sm text-[15px] font-medium decoration-1 underline-offset-4 hover:underline focus-ring", className)}>
      See all {job.count} screens
      <ArrowRightIcon className="size-4" />
    </Link>
  );
}
