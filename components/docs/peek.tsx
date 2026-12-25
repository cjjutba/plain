"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { ProBadge } from "@/components/site/pro-badge";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export type PeekItem = {
  /** The page in the frame. */
  src: string;
  title: string;
  /** How wide the frame is laid out, before it is scaled down. */
  width: number;
  /** For something in Pro: `src` is a picture. */
  pro?: boolean;
};

const WIDTH = 440;
const HEIGHT = 275;
/** The picture and the name under it. */
const TALL = HEIGHT + 40;
const GAP = 8;
/** The height of the bar at the top of the page. */
const BAR = 65;

/* A pointer that can rest on a link, room beside the list, and nobody saving data. */
const canPeek = () =>
  window.matchMedia("(hover: hover) and (min-width: 1024px)").matches && !(navigator as { connection?: { saveData?: boolean } }).connection?.saveData;

/*
 * The live block or screen beside the link that is pointed at. It waits until
 * the pointer rests, so running down the list loads nothing, and there is only
 * ever one frame. It is a picture: hidden from screen readers and out of the
 * Tab order, because the link itself goes to the same thing.
 */
export function usePeek(path: string) {
  const [shown, setShown] = useState<{ item: PeekItem; top: number; left: number } | null>(null);
  const timer = useRef<number>(undefined);
  const open = shown !== null;

  const after = useCallback((ms: number, run: () => void) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(run, ms);
  }, []);
  const close = useCallback(() => {
    window.clearTimeout(timer.current);
    setShown(null);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  /* The page it showed is open now. */
  const [seen, setSeen] = useState(path);
  if (seen !== path) {
    setSeen(path);
    setShown(null);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
    };
  }, [open, close]);

  const show = (item: PeekItem, link: HTMLElement) => {
    if (!canPeek()) return;
    /* Once one is open, the next comes sooner. */
    after(open ? 120 : 350, () => {
      const box = link.getBoundingClientRect();
      /* The list changed under the pointer, and the link is gone. */
      if (!box.width) return;
      const top = Math.max(BAR + GAP, Math.min(box.top + box.height / 2 - TALL / 2, window.innerHeight - TALL - GAP));
      setShown({ item, top, left: box.right + 20 });
    });
  };
  const leave = () => after(150, () => setShown(null));

  const on = (item: PeekItem) => ({
    onPointerEnter: (e: React.PointerEvent<HTMLElement>) => e.pointerType !== "touch" && show(item, e.currentTarget),
    onPointerLeave: leave,
    onFocus: (e: React.FocusEvent<HTMLElement>) => e.currentTarget.matches(":focus-visible") && show(item, e.currentTarget),
    onBlur: leave,
    onClick: close,
  });

  const panel =
    shown &&
    createPortal(
      <div
        aria-hidden
        data-peek
        /* The pointer may move onto it without closing it. */
        onPointerEnter={() => window.clearTimeout(timer.current)}
        onPointerLeave={leave}
        className="fixed z-30 overflow-hidden rounded-card border border-line bg-surface text-[13px] text-ink shadow-pop animate-in fade-in-0 duration-(--motion-base) ease-plain"
        style={{ top: shown.top, left: shown.left, width: WIDTH }}
      >
        <Frame key={shown.item.src} item={shown.item} />
        <p className="flex h-10 items-center border-t border-line px-4 font-medium">
          <span className="flex-1 truncate">{shown.item.title}</span>
          {shown.item.pro && <ProBadge small />}
        </p>
      </div>,
      document.body,
    );

  return { on, close, panel };
}

function Frame({ item }: { item: PeekItem }) {
  const [ready, setReady] = useState(false);
  const scale = WIDTH / item.width;
  return (
    /* inert also keeps a page that focuses its first field from taking the focus. */
    <div inert className="relative overflow-hidden bg-page" style={{ height: HEIGHT }}>
      {!ready && <Spinner className="absolute inset-0 m-auto text-ink-3" />}
      {item.pro ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.src} alt="" onLoad={() => setReady(true)} className="block w-full" />
      ) : (
      <iframe
        src={item.src}
        title={`${item.title} preview`}
        tabIndex={-1}
        scrolling="no"
        onLoad={() => setReady(true)}
        className={cn("block origin-top-left border-0 transition-opacity duration-(--motion-base) motion-reduce:transition-none", !ready && "opacity-0")}
        style={{ width: item.width, height: HEIGHT / scale, scale }}
      />
      )}
    </div>
  );
}
