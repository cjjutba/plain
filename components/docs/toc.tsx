"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { ArrowUpIcon } from "@/components/icons/arrow-up";
import { FileTextIcon } from "@/components/icons/file-text";
import { cn } from "@/lib/utils";

export type TocItem = { id: string; title: string };

const glide = (): ScrollBehavior => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

function toTop(e: React.MouseEvent) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: glide() });
}

/** Scrolls to a section instead of jumping. The URL and the keyboard focus still move there, as a plain link would do. */
function toSection(e: React.MouseEvent, id: string) {
  const el = document.getElementById(id);
  /* Leave "open in a new tab" and the like to the browser. */
  if (!el || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
  el.tabIndex = -1;
  el.style.outline = "none";
  el.focus({ preventScroll: true });
  el.scrollIntoView({ behavior: glide(), block: "start" });
}

/** "On this page": the section headings, with the one you are reading marked. */
export function Toc({ items, markdown }: { items: TocItem[]; markdown?: string }) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id);
  const list = useRef<HTMLUListElement>(null);
  const [mark, setMark] = useState<{ top: number; height: number } | null>(null);

  /* The line beside the current section. It slides, so it is placed from the link's own offset. */
  useLayoutEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const place = () => {
      const link = ul.querySelector<HTMLElement>("[aria-current]");
      if (link) setMark({ top: link.offsetTop, height: link.offsetHeight });
    };
    place();
    const seen = new ResizeObserver(place);
    seen.observe(ul);
    return () => seen.disconnect();
  }, [active, items]);

  useEffect(() => {
    const onScroll = () => {
      let current = items[0]?.id;
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= 128) current = i.id;
      }
      /* At the very bottom the last heading may never reach the top, so mark it. Only on pages long enough to scroll properly. */
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const atEnd = range > 240 && window.scrollY >= range - 4;
      setActive(atEnd ? items.at(-1)?.id : current);
    };
    /* Once at the start too: a link to a section opens the page there without a scroll to hear about. */
    const first = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, [items]);

  /*
   * A link to something folded opens it, such as #source under Install. The page streams in, so
   * the browser may have looked for the section before it was there. Then it is still at the top.
   */
  useEffect(() => {
    const unfold = () => {
      const el = document.getElementById(location.hash.slice(1));
      if (el instanceof HTMLDetailsElement) el.open = true;
      return el;
    };
    const el = unfold();
    if (window.scrollY === 0) el?.scrollIntoView();
    window.addEventListener("hashchange", unfold);
    return () => window.removeEventListener("hashchange", unfold);
  }, []);

  if (items.length < 2) return null;

  return (
    <nav aria-label="On this page" className="sticky top-24 hidden w-[200px] shrink-0 self-start xl:block">
      <p className="mb-3 text-[12.5px] text-ink-2">On this page</p>
      <ul ref={list} className="relative grid gap-0.5 border-l border-line">
        {mark && (
          <li
            aria-hidden
            className="pointer-events-none absolute top-0 -left-px w-px bg-brand transition-[translate,height] duration-(--motion-slow) ease-plain motion-reduce:transition-none"
            style={{ height: mark.height, translate: `0 ${mark.top}px` }}
          />
        )}
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              onClick={(e) => toSection(e, i.id)}
              aria-current={active === i.id ? "location" : undefined}
              className={cn(
                "block rounded-sm py-1.5 pl-4 text-[13.5px] text-ink-2 transition-colors hover:text-ink focus-ring",
                active === i.id && "text-ink",
              )}
            >
              {i.title}
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-5 grid gap-1 border-t border-line pt-4 text-[13px] text-ink-2">
        {markdown && (
          <a href={markdown} className="flex items-center gap-2 py-1 transition-colors hover:text-ink">
            <FileTextIcon className="size-3.5" />
            View as markdown
          </a>
        )}
        <a href="#top" onClick={toTop} className="flex items-center gap-2 py-1 transition-colors hover:text-ink">
          <ArrowUpIcon className="size-3.5" />
          Back to top
        </a>
      </div>
    </nav>
  );
}
