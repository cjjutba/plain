"use client";

import { useRef, useState } from "react";

import { MoveHorizontalIcon } from "@/components/icons/move-horizontal";
import { cn } from "@/lib/utils";

type Side = { src: string; label: string; alt: string };

const LABEL = "absolute bottom-3 rounded-pill bg-surface px-2.5 py-1 text-[12.5px] font-medium text-ink shadow-pop transition-opacity duration-(--motion-base)";

/** Two pictures of one page on top of each other. The line between them moves with a mouse, a finger or the arrow keys. */
export function Compare({ before, after, label, width, height, className }: { before: Side; after: Side; /** What the slider does, for a screen reader. */ label: string; width: number; height: number; className?: string }) {
  const [at, setAt] = useState(38);
  /** Where a press began, and whether it moves the line yet. */
  const press = useRef<{ x: number; moves: boolean }>(null);
  const follow = (e: React.PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setAt(Math.round(Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)) * 100));
  };
  const picture = "block h-auto w-full select-none";
  return (
    <div
      className={cn("relative cursor-ew-resize touch-pan-y overflow-hidden has-focus-visible:focus-outline", className)}
      /* The range below is for the keyboard and screen readers. Safari on a phone moves one only by its small thumb, so a press anywhere on the picture is read here. */
      onPointerDown={(e) => {
        if (e.button) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        press.current = { x: e.clientX, moves: e.pointerType === "mouse" };
        if (press.current.moves) follow(e);
      }}
      onPointerMove={(e) => {
        const now = press.current;
        if (!now) return;
        /* A finger that goes up or down scrolls the page and leaves the line where it is. */
        now.moves ||= Math.abs(e.clientX - now.x) > 6;
        if (now.moves) follow(e);
      }}
      onPointerUp={(e) => {
        if (press.current) follow(e);
        press.current = null;
      }}
      onPointerCancel={() => {
        press.current = null;
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- already small, and in the right size */}
      <img src={after.src} alt={after.alt} width={width} height={height} decoding="async" draggable={false} className={picture} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- already small, and in the right size */}
        <img src={before.src} alt={before.alt} width={width} height={height} decoding="async" draggable={false} className={picture} />
      </div>
      <span aria-hidden className={cn(LABEL, "left-3", at < 22 && "opacity-0")}>
        {before.label}
      </span>
      <span aria-hidden className={cn(LABEL, "right-3", at > 78 && "opacity-0")}>
        {after.label}
      </span>
      <div aria-hidden className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-brand" style={{ left: `${at}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-9 -translate-1/2 place-items-center rounded-full bg-brand text-brand-ink shadow-pop">
          <MoveHorizontalIcon play="none" className="size-4" />
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={at}
        onChange={(e) => setAt(Number(e.target.value))}
        aria-label={label}
        aria-valuetext={`${at}% ${before.label.toLowerCase()}, ${100 - at}% ${after.label.toLowerCase()}`}
        className="pointer-events-none absolute inset-0 m-0 size-full appearance-none opacity-0"
      />
    </div>
  );
}
