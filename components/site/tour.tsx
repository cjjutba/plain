"use client";

import { useRef, useState } from "react";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import type { Pictures } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { ProPicture } from "./pro-picture";

export type Stop = { id: string; title: string; text: string; href: string; pictures: Pictures };

/** A walk through a product: press what someone does in it and see that page. Pictures, so it costs the visitor little. */
export function Tour({ stops, name }: { stops: Stop[]; name: string }) {
  const [at, setAt] = useState(0);
  /* A picture stays once it was shown, so going back to it does not blink. */
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0]));
  const row = useRef<HTMLDivElement>(null);
  const stop = stops[at];
  const load = (n: number) => setSeen((old) => (old.has(n) ? old : new Set(old).add(n)));
  const go = (n: number) => {
    load(n);
    setAt(n);
    row.current?.children[n]?.scrollIntoView({ block: "nearest", inline: "center" });
  };

  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:-mx-14 lg:px-14 [&::-webkit-scrollbar]:hidden">
        <div ref={row} role="group" aria-label={`Page of the ${name} to show`} className="flex w-max gap-1 py-1">
          {stops.map((one, n) => (
            <button
              key={one.id}
              type="button"
              aria-pressed={n === at}
              onPointerEnter={() => load(n)}
              onFocus={() => load(n)}
              onClick={() => go(n)}
              className={cn("h-9 rounded-pill px-4 text-[14px] whitespace-nowrap text-ink-2 transition-colors hover:text-ink focus-ring", n === at && "bg-fill text-ink")}
            >
              {one.title}
            </button>
          ))}
        </div>
      </div>
      <div className="relative mt-4 aspect-[390/780] overflow-hidden rounded-card border border-line bg-fill shadow-pop max-sm:mx-auto max-sm:max-w-[330px] sm:aspect-[1440/900]">
        {stops.map(
          (one, n) =>
            seen.has(n) && (
              <div key={one.id} aria-hidden={n !== at || undefined} className={cn("absolute inset-0 transition-opacity duration-300 ease-plain motion-reduce:transition-none", n !== at && "opacity-0")}>
                {/* A page made for a wide window can't be read on a phone, so a phone gets the page at its own size. */}
                <div className="max-sm:hidden">
                  <ProPicture pictures={one.pictures} alt={`${one.title} in the ${name}`} />
                </div>
                <div className="sm:hidden">
                  <ProPicture pictures={{ light: one.pictures.phone }} alt={`${one.title} in the ${name}, on a phone`} />
                </div>
              </div>
            ),
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
        <p aria-live="polite" className="max-w-[60ch] text-[15px] leading-relaxed text-ink-2">
          <span className="font-medium text-ink">{stop.title}.</span> {stop.text}
        </p>
        <Link href={stop.href} className="inline-flex items-center gap-1.5 rounded-sm text-[15px] font-medium decoration-1 underline-offset-4 hover:underline focus-ring">
          Look closer
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </div>
  );
}
