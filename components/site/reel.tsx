"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { Button } from "@/components/ui/button";
import type { Mode } from "@/lib/look";
import { cn } from "@/lib/utils";

import { Command } from "./copy";
import type { Flow } from "./flows";
import { LiveFrame } from "./live-frame";
import { ModePair } from "./look";

/* The window each flow is laid out in, at the width its own breakpoints are for. */
const WINDOWS = { phone: { width: 390, height: 760 }, desktop: { width: 1360, height: 860 } };

const query = "(min-width: 768px)";
function subscribe(changed: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", changed);
  return () => media.removeEventListener("change", changed);
}

/** How many places a flow is from the middle, the short way round. */
function place(at: number, now: number, count: number) {
  const half = Math.floor(count / 2);
  return ((((at - now + half) % count) + count) % count) - half;
}

/*
 * The flows in a ring. The one in the middle is running and can be used. The
 * next one waits on each side, running but still, so at most three load. A
 * press on a side or on a name brings that flow to the middle.
 */
export function Reel({ flows, start = 0 }: { flows: Flow[]; start?: number }) {
  const [{ now, before }, setAt] = useState({ now: start, before: start });
  const [modes, setModes] = useState<Record<string, Mode>>({});
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true);
  /* The sides wait until the middle one has had the network to itself. */
  const [sides, setSides] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSides(true), 900);
    return () => clearTimeout(timer);
  }, []);

  const size = desktop ? WINDOWS.desktop : WINDOWS.phone;
  const flow = flows[now];
  const modeOf = (f: Flow) => modes[f.name] ?? f.mode;
  const names = useRef<HTMLDivElement>(null);
  const go = (to: number) => {
    setAt({ now: to, before: now });
    /* On a phone the names scroll sideways, so bring the picked one into view. */
    names.current?.children[to]?.scrollIntoView({ block: "nearest", inline: "center" });
  };

  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-10 lg:px-14 [&::-webkit-scrollbar]:hidden">
        <div ref={names} role="group" aria-label="Auth flow to show" className="flex w-max gap-1 py-1">
          {flows.map((f, n) => {
            const { page, brand } = f.colours[f.mode];
            return (
              <button
                key={f.name}
                type="button"
                aria-pressed={n === now}
                onClick={() => go(n)}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-pill pr-3.5 pl-2.5 text-[14px] text-ink-2 transition-colors outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-brand",
                  n === now && "bg-fill text-ink",
                )}
              >
                {/* Its page and its accent, from its own file. */}
                <span aria-hidden className="grid size-[18px] place-items-center rounded-[6px] border border-line-strong" style={{ background: page }}>
                  <span className="size-2 rounded-[2.5px]" style={{ background: brand }} />
                </span>
                {f.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* As wide as the window. The site layout clips what goes past it. */}
      <div className="relative left-1/2 mt-4 w-screen -translate-x-1/2 overflow-hidden pt-1 pb-12">
        <div className="relative mx-auto grid w-[86vw] md:w-[min(78vw,1088px)]">
          {flows.map((f, n) => {
            const at = place(n, now, flows.length);
            const from = place(n, before, flows.length);
            /* Going round the back: it leaves one side and turns up on the other, with no trip across the middle. */
            const wraps = Math.abs(at - from) > flows.length / 2;
            const middle = at === 0;
            return (
              <div
                key={f.name}
                aria-hidden={!middle || undefined}
                className={cn(
                  "relative col-start-1 row-start-1 overflow-hidden rounded-card border border-line",
                  wraps ? "animate-in duration-500 fade-in-0" : "transition-[translate] duration-600 ease-plain motion-reduce:transition-none",
                  middle && "z-10 shadow-pop",
                )}
                style={{ translate: `calc(${at} * (100% + clamp(10px, 1.8vw, 24px))) 0` }}
              >
                {middle || (sides && Math.abs(at) === 1) ? (
                  <LiveFrame
                    keep={middle}
                    still={!middle}
                    src={`/view/${f.name}?mode=${modeOf(f)}`}
                    title={`${f.title} auth, running`}
                    colour={f.colours[modeOf(f)].page}
                    {...size}
                  />
                ) : (
                  <div style={{ aspectRatio: `${size.width} / ${size.height}`, background: f.colours[modeOf(f)].page }} />
                )}
                {!middle && <button type="button" tabIndex={-1} onClick={() => go(n)} className="absolute inset-0 size-full" />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative -mt-6 flex flex-wrap items-start justify-between gap-x-10 gap-y-5 sm:px-10 lg:px-14">
        <div className="min-w-0 flex-1 basis-[300px]">
          <p className="max-w-[60ch] text-[15px] leading-relaxed text-ink-2" aria-live="polite">
            <span className="font-medium text-ink">{flow.title}.</span> {flow.description}
          </p>
          <p className="mt-1.5 text-[14px] text-ink-3">It is running, so type in it. The menu in its corner goes to any step.</p>
        </div>
        <div className="flex max-w-full flex-wrap items-center gap-2">
          <Command value={`npx shadcn@latest add @plain/${flow.name}`} />
          <ModePair value={modeOf(flow)} onChange={(mode) => setModes((m) => ({ ...m, [flow.name]: mode }))} className="h-10 [&_button]:size-[34px]" />
          <Button asChild variant="outline" size="lg">
            <Link href={`/screens/${flow.name}`}>
              Code and props
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
