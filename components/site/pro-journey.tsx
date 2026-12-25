"use client";

import { useState } from "react";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import type { Stop } from "@/lib/tour";
import { cn } from "@/lib/utils";

import { ProBadge } from "./pro-badge";
import { ProPicture } from "./pro-picture";

export type Journey = { id: string; title: string; href: string; stops: Stop[]; /** The step it opens on. */ start: number };

const pill = "h-9 shrink-0 rounded-pill px-4 text-[14px] whitespace-nowrap text-ink-2 transition-colors hover:text-ink focus-ring aria-pressed:bg-fill aria-pressed:text-ink";

/**
 * A product from the first page to the last, one step at a time. With more
 * than one product, a row above picks which. It shows pictures, never code.
 */
export function ProJourney({ products }: { products: Journey[] }) {
  const [which, setWhich] = useState(0);
  const [at, setAt] = useState(products[0].start);
  /* A picture stays once it was shown, so going back to it does not blink. */
  const [seen, setSeen] = useState<ReadonlySet<string>>(() => new Set([`${products[0].id}-${products[0].start}`]));
  const product = products[which];
  const load = (p: number, n: number) => {
    const key = `${products[p].id}-${n}`;
    setSeen((old) => (old.has(key) ? old : new Set(old).add(key)));
  };
  const go = (p: number, n: number) => {
    load(p, n);
    setWhich(p);
    setAt(n);
  };

  return (
    <div>
      {products.length > 1 && (
        <div role="group" aria-label="Product to show" className="mb-8 flex flex-wrap gap-1">
          {products.map((one, p) => (
            <button key={one.id} type="button" aria-pressed={p === which} onClick={() => go(p, one.start)} className={cn(pill, "flex items-center gap-2")}>
              {one.title}
              <ProBadge small />
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-x-12 gap-y-5 lg:grid-cols-[250px_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col">
          <ol aria-label={`Steps in the ${product.title}`} className="-mx-5 flex gap-1 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:mx-0 lg:block lg:overflow-visible lg:p-0 [&::-webkit-scrollbar]:hidden">
            {product.stops.map((stop, n) => (
              <li key={stop.id} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={n === at}
                  onPointerEnter={() => load(which, n)}
                  onFocus={() => load(which, n)}
                  onClick={(event) => {
                    go(which, n);
                    event.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
                  }}
                  className={cn(pill, "lg:h-auto lg:w-full lg:rounded-card lg:px-5 lg:py-3.5 lg:text-left lg:text-[17px] lg:font-medium lg:whitespace-normal")}
                >
                  {stop.title}
                  <span className={cn("mt-1 hidden text-[14px] leading-relaxed font-normal text-ink-2", n === at && "lg:block")}>{stop.text}</span>
                </button>
              </li>
            ))}
          </ol>
          <Link href={product.href} className="mt-auto hidden items-center gap-1.5 self-start rounded-sm pl-5 text-[15px] font-medium underline-offset-4 hover:underline focus-ring lg:inline-flex">
            Look inside
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
        <div className="relative aspect-[390/780] overflow-hidden rounded-card border border-line bg-fill max-sm:mx-auto max-sm:w-full max-sm:max-w-[320px] sm:aspect-[1440/900]">
          {products.map((one, p) =>
            one.stops.map((stop, n) => {
              const on = p === which && n === at;
              return (
                seen.has(`${one.id}-${n}`) && (
                  <div key={`${one.id}-${stop.id}`} aria-hidden={!on || undefined} className={cn("absolute inset-0 transition-opacity duration-300 ease-plain motion-reduce:transition-none", !on && "opacity-0")}>
                    {/* A page made for a wide window can't be read on a phone, so a phone gets the page at its own size. */}
                    <div className="max-sm:hidden">
                      <ProPicture pictures={stop.pictures} alt={`${stop.title} in the ${one.title}`} sizes="(min-width: 1024px) 900px, 100vw" />
                    </div>
                    <div className="sm:hidden">
                      <ProPicture pictures={{ light: stop.pictures.phone }} alt={`${stop.title} in the ${one.title}, on a phone`} />
                    </div>
                  </div>
                )
              );
            }),
          )}
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 lg:hidden">
          <p aria-live="polite" className="max-w-[46ch] text-[15px] leading-relaxed text-ink-2">
            {product.stops[at].text}
          </p>
          <Link href={product.href} className="inline-flex items-center gap-1.5 rounded-sm text-[15px] font-medium underline-offset-4 hover:underline focus-ring">
            Look inside
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
