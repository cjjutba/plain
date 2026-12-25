"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";

import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { cn } from "@/lib/utils";

export type LibraryPage = { href: string; label: string; text: string; count: number; /** For what is all Pro. */ badge?: React.ReactNode };

/**
 * The button in the nav that opens the list of what Plain has. The list is a
 * plain set of links, right after the button, so Tab walks into it. It is not
 * loaded on demand, because it is smaller than the code that would ask for it.
 */
export function LibraryMenu({ path, pages, className }: { path: string; pages: (LibraryPage & { /** The page you are on. */ on: boolean })[]; className?: string }) {
  const [open, setOpen] = useState(false);
  /* Another page closes it, however someone got there. */
  const [last, setLast] = useState(path);
  if (last !== path) {
    setLast(path);
    setOpen(false);
  }
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const on = pages.some((p) => p.on);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onPress = (e: PointerEvent) => !root.current?.contains(e.target as Node) && close();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPress, true);
    document.addEventListener("keydown", onKey);
    /* A press in a preview never reaches this page. It only takes the focus from the window. */
    window.addEventListener("blur", close);
    return () => {
      document.removeEventListener("pointerdown", onPress, true);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("blur", close);
    };
  }, [open]);

  return (
    <div
      ref={root}
      onBlur={(e) => {
        /* Nothing takes the focus when the empty part of the list is pressed, and then it stays open. */
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (!step || (!open && step < 0)) return;
        e.preventDefault();
        setOpen(true);
        const links = [...e.currentTarget.querySelectorAll("a")];
        const at = links.indexOf(document.activeElement as HTMLAnchorElement);
        const next = at < 0 ? (step > 0 ? 0 : links.length - 1) : (at + step + links.length) % links.length;
        /* A closed list can't take the focus, so wait until it shows. */
        requestAnimationFrame(() => links[next].focus());
      }}
    >
      <button
        ref={button}
        type="button"
        data-pill={on || undefined}
        aria-current={on || undefined}
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => {
          /* Safari does not focus a button that is pressed. */
          e.currentTarget.focus();
          setOpen(!open);
        }}
        className={cn(className, "flex items-center gap-1", open && "text-ink")}
      >
        Library
        <ChevronDownIcon play="none" aria-hidden className={cn("size-3.5 text-ink-3 transition-transform duration-(--motion-base) ease-plain motion-reduce:transition-none", open && "rotate-180")} />
      </button>
      <ul
        id={id}
        aria-label="Library"
        className={cn(
          "absolute top-[calc(100%+10px)] left-0 max-h-[calc(100dvh-80px)] w-[308px] origin-top-left overflow-y-auto rounded-2xl border border-line bg-popover p-2 shadow-pop ease-plain motion-reduce:transition-none",
          /* It shows at once and hides at the end, so what is closed is out of reach of Tab and screen readers. */
          open ? "transition-[opacity,scale] duration-(--motion-base)" : "invisible scale-[0.98] opacity-0 transition-[opacity,scale,visibility] duration-(--motion-fast)",
        )}
      >
        {pages.map((p) => (
          <li key={p.href}>
            <Link
              href={p.href}
              aria-current={p.on ? "page" : undefined}
              onClick={(e) => {
                setOpen(false);
                /* Not back to the button: there the arrow that scrolls the new page would open the list again. */
                e.currentTarget.blur();
              }}
              className={cn("block rounded-lg px-3 py-2 transition-colors duration-(--motion-fast) hover:bg-hover focus-ring-inset", p.on && "bg-fill")}
            >
              <span className="flex items-center gap-2 text-[14px] font-medium text-ink">
                {p.label} <span className="text-[13px] font-normal text-ink-3 tabular-nums">{p.count}</span>
                {p.badge}
              </span>
              <span className="mt-0.5 block text-[13px] text-ink-2">{p.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
