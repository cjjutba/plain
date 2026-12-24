"use client";

import { useRef } from "react";
import Link from "next/link";

import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { Button } from "@/components/ui/button";

import type { Picture } from "@/lib/pro";

/** Pictures in a row that runs to the edges of the screen, one for each step of a flow. */
export function Strip({ heading, steps, colour }: { heading: React.ReactNode; steps: { label: string; /** Opens that step, live. */ href: string; picture: Picture }[]; colour: string }) {
  const row = useRef<HTMLUListElement>(null);
  const move = (by: number) => row.current?.scrollBy({ left: by * row.current.clientWidth * 0.6 });

  return (
    <>
      <div className="flex items-end justify-between gap-6">
        {heading}
        <div className="flex shrink-0 gap-1.5 max-sm:hidden">
          <Button variant="secondary" size="icon-lg" aria-label="Earlier steps" onClick={() => move(-1)}>
            <ArrowLeftIcon />
          </Button>
          <Button variant="secondary" size="icon-lg" aria-label="Later steps" onClick={() => move(1)}>
            <ArrowRightIcon />
          </Button>
        </div>
      </div>
      {/* The side padding lines the first one up with the column. */}
      <ul
        ref={row}
        tabIndex={0}
        aria-label="Steps, scroll sideways"
        className="relative left-1/2 mt-10 flex w-screen -translate-x-1/2 snap-x gap-4 overflow-x-auto scroll-smooth scroll-px-5 px-5 pb-2 [scrollbar-width:none] focus-ring-inset motion-reduce:scroll-auto sm:scroll-px-10 sm:px-10 lg:scroll-px-[max(56px,calc(50vw-544px))] lg:px-[max(56px,calc(50vw-544px))] [&::-webkit-scrollbar]:hidden"
      >
        {steps.map((s) => (
          <li key={s.label} className="group relative w-[252px] shrink-0 snap-start sm:w-[268px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.picture.src} width={s.picture.width} height={s.picture.height} alt="" loading="lazy" decoding="async" className="block h-auto w-full rounded-card border border-line" style={{ background: colour }} />
            <Link
              href={s.href}
              prefetch={false}
              className="mt-3 flex items-center gap-1.5 text-[14px] text-ink-2 outline-none transition-colors after:absolute after:inset-0 after:rounded-card group-hover:text-ink focus-visible:after:focus-outline-inset"
            >
              {s.label}
              <ArrowUpRightIcon className="size-3.5 text-ink-3 transition-colors group-hover:text-ink" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
