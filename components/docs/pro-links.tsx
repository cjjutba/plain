"use client";

import { useRef, useState } from "react";

import type { ProLink } from "@/lib/pro";

/* The size of the pages in the pictures (scripts/pro-pictures.ts). */
const PAGE = { wide: { width: 1440, height: 900 }, phone: { width: 390, height: 780 } };

/**
 * The links of a page, on top of its picture. A press opens the picture of the page the link
 * leads to. A press beside them shows for a moment where they are. They are one Tab stop, and
 * the arrow keys go through them.
 */
export function ProLinksLayer({ size, links, titleOf, onReach, onOpen }: { size: "wide" | "phone"; links: ProLink[]; titleOf: (to: string) => string; /** Someone points at one, so its picture can start to load. */ onReach: (to: string) => void; onOpen: (to: string) => void }) {
  const [hint, setHint] = useState(0);
  const [stop, setStop] = useState(0);
  const layer = useRef<HTMLDivElement>(null);
  const { width, height } = PAGE[size];
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (stop + step + links.length) % links.length;
    setStop(next);
    layer.current?.querySelectorAll("button")[next]?.focus();
  };
  return (
    <div ref={layer} role="group" aria-label="Links on this page" className="absolute inset-0" onKeyDown={onKeyDown} onClick={(e) => e.target === e.currentTarget && setHint((n) => n + 1)}>
      {links.map(([x, y, w, h, to], n) => (
        <button
          key={`${x}-${y}-${to}`}
          type="button"
          aria-label={`Open ${titleOf(to)}`}
          tabIndex={n === stop ? 0 : -1}
          onPointerEnter={() => onReach(to)}
          onFocus={() => {
            setStop(n);
            onReach(to);
          }}
          onClick={() => onOpen(to)}
          className="absolute rounded-[6px] transition-colors hover:bg-brand/10 focus-ring"
          style={{ left: `${(x / width) * 100}%`, top: `${(y / height) * 100}%`, width: `${(w / width) * 100}%`, height: `${(h / height) * 100}%` }}
        >
          {/* A new key plays the hint again. */}
          {hint > 0 && <span key={hint} aria-hidden className="pointer-events-none absolute inset-0 animate-out rounded-[6px] bg-brand/25 fill-mode-forwards fade-out-0 duration-1000" />}
        </button>
      ))}
    </div>
  );
}
