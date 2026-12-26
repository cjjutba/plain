"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";

const OPENING = 440;
/** How long the way back takes, in milliseconds. */
export const CLOSING = 320;
/* --motion-out in tokens.css. */
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

type Look = { transform: string; clipPath: string; opacity: string };

/** The picture on a card. */
const pictureOf = (card: HTMLElement | null) => card?.firstElementChild as HTMLElement | null | undefined;

/** The corners of the preview, which are on what is in it. */
function cornersOf(box: HTMLElement) {
  for (let el: Element | null = box; el; el = el.firstElementChild) {
    const corner = parseFloat(getComputedStyle(el).borderTopLeftRadius);
    if (corner) return corner;
  }
  return 0;
}

/** How the preview looks when it lies on the picture of its card: as large, in the same place, and cut to the same shape. */
function onCard(box: HTMLElement, picture: HTMLElement): Look {
  const to = picture.getBoundingClientRect();
  const from = box.getBoundingClientRect();
  const scale = Math.max(to.width / from.width, to.height / from.height);
  const x = (from.width - to.width / scale) / 2;
  const y = (from.height - to.height / scale) / 2;
  const corner = parseFloat(getComputedStyle(picture).borderTopLeftRadius) / scale;
  return {
    transform: `translate(${to.left - from.left - x * scale}px, ${to.top - from.top - y * scale}px) scale(${scale})`,
    clipPath: `inset(${y}px ${x}px ${y}px ${x}px round ${corner}px)`,
    opacity: "1",
  };
}

/** The large copy of a picture can still be on its way, so the small one of the card shows behind it until then. */
function showSmallOne(box: HTMLElement, picture: HTMLElement) {
  const small = [...picture.querySelectorAll("img")].find((img) => img.currentSrc && img.complete && img.getClientRects().length);
  for (const img of box.querySelectorAll("img")) {
    if (!small || img.complete) continue;
    img.style.background = `url("${small.currentSrc}") center / 100% 100%`;
    img.addEventListener("load", () => (img.style.background = ""), { once: true });
  }
}

/**
 * Grows a preview out of the card it belongs to, and shrinks it back when it closes. It can turn around at any
 * moment, and goes on from where it is. Without a card in sight, and for less motion, it fades.
 * Answers the ref of the preview, and whether it has arrived.
 */
export function useMorph({ open, slug, cardOf }: { open: boolean; slug: string; cardOf: (slug: string) => HTMLElement | null }) {
  const box = useRef<HTMLDivElement>(null);
  const [there, setThere] = useState(false);
  /* What moves now, the dialog that must not scroll meanwhile, the picture that is out of its card, and what keeps the page where it is. */
  const now = useRef<{ slug: string; motion: Animation; dialog: HTMLElement | null; picture?: HTMLElement; stay?: () => void }>(undefined);

  const stop = useCallback(() => {
    if (!now.current) return;
    const { motion, dialog, picture, stay } = now.current;
    motion.cancel();
    if (picture) picture.style.visibility = "";
    if (dialog) dialog.style.overflow = "";
    if (stay) window.removeEventListener("scroll", stay);
    now.current = undefined;
  }, []);

  const move = useCallback(
    (open: boolean, slug: string) => {
      const el = box.current;
      if (!el) return;
      /* Turned around halfway. Another card pressed while this one closes starts from its own place. */
      const { transform, clipPath, opacity } = getComputedStyle(el);
      const halfway = now.current && (!open || now.current.slug === slug) ? { transform, clipPath, opacity } : undefined;
      stop();

      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const picture = calm ? undefined : pictureOf(cardOf(slug));
      const seen = () => {
        const at = picture?.getBoundingClientRect();
        return Boolean(at?.width && at.bottom > 0 && at.top < window.innerHeight);
      };
      /* The arrow keys can lead to a card further down. */
      let stay: (() => void) | undefined;
      if (!open && picture?.getClientRects().length && !seen()) {
        picture.scrollIntoView({ block: "center", behavior: "instant" });
        /* A moment later the browser goes back to where the page was scrolled before. */
        const top = window.scrollY;
        stay = () => window.scrollTo({ top, behavior: "instant" });
        window.addEventListener("scroll", stay, { once: true });
      }
      const card = seen() ? picture! : undefined;

      const large: Look = { transform: "none", clipPath: `inset(0px 0px 0px 0px round ${cornersOf(el)}px)`, opacity: "1" };
      const small: Look = card ? onCard(el, card) : { ...large, opacity: "0" };
      if (card && open) showSmallOne(el, card);
      if (card) card.style.visibility = "hidden";
      /* On its way it can be past the edge of the window, which is nothing to scroll to. */
      const dialog = el.closest<HTMLElement>("[role=dialog]");
      if (dialog) dialog.style.overflow = "hidden";
      const motion = el.animate(open ? [{ ...(halfway ?? small) }, { ...large }] : [{ ...(halfway ?? large) }, { ...small }], { duration: open ? OPENING : CLOSING, easing: EASE, fill: "both" });
      now.current = { slug, motion, dialog, picture: card, stay };
      if (open)
        motion.onfinish = () => {
          stop();
          setThere(true);
        };
    },
    [cardOf, stop],
  );

  const shown = useRef(slug);
  useLayoutEffect(() => {
    shown.current = slug;
  }, [slug]);
  useLayoutEffect(() => {
    move(open, shown.current);
  }, [open, move]);
  useLayoutEffect(() => stop, [stop]);

  return [box, there && open] as const;
}
