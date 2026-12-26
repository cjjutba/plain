"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import type { Piece } from "./product-dialog";
import { useOnDemand } from "./on-demand";

const load = () => import("./product-dialog").then((m) => m.ProductDialog);

/**
 * Opens what is behind a card in a dialog over the page. The card stays a link to its own page,
 * which is what a new tab, a reload and a search engine get. The address changes to that page
 * while the dialog is open, so it can be shared, and Back closes it.
 */
export function ProductPieces({ home, product, pieces, children }: { home: string; /** The name of the product in its address. */ product: string; pieces: Piece[]; children: React.ReactNode }) {
  /* If it can't be downloaded, the page itself is the next best thing. */
  const failed = useCallback(() => window.location.pathname !== home && window.location.reload(), [home]);
  const [Dialog, want] = useOnDemand(load, failed);
  const path = usePathname();
  const slug = path.startsWith(`${home}/`) ? path.slice(home.length + 1) : undefined;
  const piece = pieces.find((one) => one.slug === slug);

  /* Forward opens it again, also when nothing here was pressed yet. */
  useEffect(() => {
    if (piece) want();
  }, [piece, want]);

  /* Going back takes a moment. A second Escape in that time would leave the product too. */
  const leaving = useRef(false);
  useEffect(() => {
    leaving.current = false;
  }, [slug]);

  const cards = useRef<HTMLDivElement>(null);
  const cardOf = useCallback((slug: string) => cards.current?.querySelector<HTMLElement>(`a[href="${home}/${slug}"]`) ?? null, [home]);
  /* Not a step for the Back button, which closes it whatever was looked at. */
  const onMove = useCallback((to: string) => leaving.current || window.history.replaceState(null, "", `${home}/${to}`), [home]);
  const onClose = useCallback(() => {
    if (leaving.current) return;
    leaving.current = true;
    window.history.back();
  }, []);

  const pieceOf = (e: React.SyntheticEvent) => {
    const link = e.target instanceof Element ? e.target.closest("a") : null;
    return link && pieces.find((one) => link.getAttribute("href") === `${home}/${one.slug}`);
  };

  return (
    <>
      <div
        ref={cards}
        onPointerOver={(e) => pieceOf(e) && want()}
        onFocus={(e) => pieceOf(e) && want()}
        onClickCapture={(e) => {
          const pressed = pieceOf(e);
          if (!pressed || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          want();
          window.history.pushState(null, "", `${home}/${pressed.slug}`);
        }}
      >
        {children}
      </div>
      {Dialog && <Dialog pieces={pieces} piece={piece} product={product} cardOf={cardOf} onMove={onMove} onClose={onClose} />}
    </>
  );
}
