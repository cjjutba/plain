"use client";

import { useState } from "react";

import { GripVerticalIcon } from "@/components/icons/grip-vertical";
import { Badge } from "@/components/ui/badge";

/*
 * The same content in both modes, split by a line you can drag. Each side is
 * a .light or .dark wrapper, which is all a mode is: the tokens inside it
 * resolve to that mode's values. A range input over the panel moves the line,
 * so arrow keys work too.
 */
export function Split({ children }: { children: React.ReactNode }) {
  const [x, setX] = useState(50);
  return (
    <div className="relative isolate overflow-hidden rounded-card border border-line shadow-card select-none" style={{ "--x": `${x}%` } as React.CSSProperties}>
      <div className="light relative bg-canvas text-ink">
        <div inert>{children}</div>
        <Badge variant="outline" className="absolute top-4 left-4 bg-surface">
          Light
        </Badge>
      </div>
      <div aria-hidden className="dark absolute inset-0 bg-canvas text-ink [clip-path:inset(0_0_0_var(--x))]">
        <div inert>{children}</div>
        <Badge variant="outline" className="absolute top-4 right-4 bg-surface">
          Dark
        </Badge>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={x}
        onChange={(e) => setX(Number(e.target.value))}
        aria-label="Where light ends and dark begins"
        aria-valuetext={`${x}% light, ${100 - x}% dark`}
        className="peer absolute inset-0 z-10 size-full cursor-ew-resize opacity-0"
      />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-[var(--x)] w-px -translate-x-1/2 bg-ink-3" />
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-[var(--x)] grid h-9 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-pill border border-line bg-surface text-ink-2 shadow-pop peer-focus-visible:ring-3 peer-focus-visible:ring-brand/40"
      >
        <GripVerticalIcon className="size-3.5" />
      </span>
    </div>
  );
}
