"use client";

import { useCallback, useEffect } from "react";
import { usePathname } from "next/navigation";

import type { Piece } from "./product-dialog";
import { useOnDemand } from "./on-demand";

const load = () => import("./product-dialog").then((m) => m.ProductDialog);

/**
 * Opens what is behind a card in a dialog over the page. The card stays a link to its own page,
 * which is what a new tab, a reload and a search engine get. The address changes to that page
 * while the dialog is open, so it can be shared, and Back closes it.
 */
export function ProductPieces({ home, pieces, icon, product, getIt, children }: { home: string; pieces: Piece[]; icon: React.ReactNode; product: string; getIt: React.ReactNode; children: React.ReactNode }) {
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

  const pieceOf = (e: React.SyntheticEvent) => {
    const link = e.target instanceof Element ? e.target.closest("a") : null;
    return link && pieces.find((one) => link.getAttribute("href") === `${home}/${one.slug}`);
  };

  return (
    <div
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
      {Dialog && (
        <Dialog
          pieces={pieces}
          piece={piece}
          icon={icon}
          product={product}
          getIt={getIt}
          /* Not a step for the Back button, which closes it whatever was looked at. */
          onMove={(to) => window.history.replaceState(null, "", `${home}/${to}`)}
          onClose={() => window.history.back()}
        />
      )}
    </div>
  );
}
