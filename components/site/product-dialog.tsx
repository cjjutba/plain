"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Dialog as DialogPrimitive } from "radix-ui";

import { ProStage } from "@/components/docs/pro-stage";
import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ChevronLeftIcon } from "@/components/icons/chevron-left";
import { ChevronRightIcon } from "@/components/icons/chevron-right";
import { EyeIcon } from "@/components/icons/eye";
import { SaveButton } from "@/components/site/account/save-button";
import { PreviewLink } from "@/components/site/preview-link";
import { ProBadge } from "@/components/site/pro-badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from "@/components/ui/dialog";
import { PortalHost, usePortalHost } from "@/components/ui/portal-container";
import type { Pictures, ProPiece } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { GUTTER } from "./frame";
import { CLOSING, useMorph } from "./product-morph";

/** A flow, a screen, a block or a component of a product, as its dialog needs it. */
export type Piece = { slug: string; kind: ProPiece["kind"]; title: string; text: string; live: string; pictures: Pictures };

/* What is around the preview comes a moment after it starts to grow, and is gone before it has shrunk. Transitions, so it can turn around halfway. */
const AROUND = "transition-opacity delay-100 duration-(--motion-slow) ease-plain starting:opacity-0 group-data-[state=closed]/piece:opacity-0 group-data-[state=closed]/piece:delay-0 group-data-[state=closed]/piece:duration-(--motion-fast)";

type Props = {
  pieces: Piece[];
  /** The one to show. The dialog is closed without it. */
  piece?: Piece;
  /** The name of the product in its address. */
  product: string;
  /** The card of a piece on the page, which the dialog grows out of. */
  cardOf: (slug: string) => HTMLElement | null;
  onMove: (slug: string) => void;
  onClose: () => void;
};

/**
 * The preview of a piece as large as the window allows, on a plain background in place of the page.
 * It grows out of the card that was pressed, and goes back into it.
 */
export function ProductDialog({ piece: asked, onClose, ...props }: Props) {
  /* It still shows the last one while it closes. */
  const [last, setLast] = useState(asked);
  if (asked && asked !== last) setLast(asked);
  const piece = asked ?? last;

  return (
    <Dialog open={Boolean(asked)} onOpenChange={(open) => !open && onClose()}>
      {piece && <Content {...props} piece={piece} open={Boolean(asked)} onClose={onClose} />}
    </Dialog>
  );
}

function Content({ pieces, piece, open, product, cardOf, onMove, onClose }: Props & { piece: Piece; open: boolean }) {
  const whole = useRef<HTMLDivElement>(null);
  const { host, ...content } = usePortalHost(whole, {
    /* To the card of what was looked at last. */
    onCloseAutoFocus: (e) => {
      const card = cardOf(piece.slug);
      if (!card || (document.activeElement && document.activeElement !== document.body)) return;
      e.preventDefault();
      card.focus({ preventScroll: true });
    },
  });
  return (
    <DialogPortal>
      {/* Only to hold the page still. The plain background is in the dialog. */}
      <DialogOverlay className="animate-none! bg-transparent" />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        {...content}
        /* On the dialog itself, so the arrow keys go through the others from the start. */
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          whole.current?.focus();
        }}
        /* An animation that changes nothing keeps it here until the preview is back in its card. */
        style={{ "--closing": `${CLOSING}ms` } as React.CSSProperties}
        className="group/piece fixed inset-0 z-50 overflow-x-hidden overflow-y-auto overscroll-contain text-[length:var(--fs-ui)] text-ink outline-none data-[state=closed]:pointer-events-none data-[state=closed]:animate-out data-[state=closed]:duration-(--closing)"
      >
        <PortalHost value={host}>
          <Inside pieces={pieces} piece={piece} open={open} product={product} cardOf={cardOf} onMove={onMove} onClose={onClose} whole={whole} />
        </PortalHost>
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

function Inside({ pieces, piece, open, product, cardOf, onMove, onClose, whole }: Props & { piece: Piece; open: boolean; whole: React.RefObject<HTMLDivElement | null> }) {
  const same = useMemo(() => pieces.filter((one) => one.kind === piece.kind), [pieces, piece.kind]);
  const at = same.indexOf(piece);
  const before = same[at - 1];
  const after = same[at + 1];
  const part = piece.kind === "block" || piece.kind === "component";
  const [preview, still] = useMorph({ open, slug: piece.slug, cardOf });

  /* The next one starts at its top. */
  useEffect(() => {
    whole.current?.scrollTo(0, 0);
  }, [piece.slug, whole]);

  /* From the address, which changes at once. What shows comes a moment later, and quick presses would get lost. */
  const go = useCallback(
    (by: 1 | -1) => {
      const to = same[same.findIndex((one) => window.location.pathname.endsWith(`/${one.slug}`)) + by];
      if (to) onMove(to.slug);
    },
    [same, onMove],
  );

  useEffect(() => {
    const dialog = whole.current;
    if (!open || !dialog) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    dialog.addEventListener("keydown", onKeyDown);
    return () => dialog.removeEventListener("keydown", onKeyDown);
  }, [open, go, whole]);

  const step = (to: Piece | undefined, side: "Previous" | "Next") => (
    <Button variant="ghost" size="icon-md" aria-label={to ? `${side}: ${to.title}` : side} disabled={!to} onClick={() => go(side === "Next" ? 1 : -1)}>
      {side === "Next" ? <ChevronRightIcon /> : <ChevronLeftIcon />}
    </Button>
  );

  return (
    <>
      <div aria-hidden className="fixed inset-0 bg-page transition-opacity duration-(--motion-slow) ease-plain starting:opacity-0 group-data-[state=closed]/piece:opacity-0" />
      {/* A press beside the preview closes it, as beside any dialog. */}
      <div className="relative flex min-h-dvh flex-col" onClick={(e) => (e.target as Element).hasAttribute("data-beside") && onClose()}>
        <header className={cn("sticky top-0 z-10 bg-page", AROUND)}>
          <div className={cn(GUTTER, "flex h-16 items-center gap-2 max-sm:px-3")}>
            <DialogClose asChild>
              <Button variant="ghost" size="icon-md" aria-label="Back" title="Back" className="-ms-1">
                <ArrowLeftIcon />
              </Button>
            </DialogClose>
            <DialogTitle className="flex min-w-0 flex-1 items-center gap-2 font-medium">
              <span className="truncate">{piece.title}</span>
              <ProBadge small />
            </DialogTitle>
            <SaveButton key={piece.slug} icon title={piece.title} />
            <Button asChild size="md" className="max-sm:w-9 max-sm:px-0!">
              <PreviewLink slug={product} live={piece.live} title="View preview in a new tab">
                <EyeIcon />
                <span className="max-sm:sr-only">View preview</span>
              </PreviewLink>
            </Button>
          </div>
        </header>

        <div data-beside className={cn(GUTTER, "grid flex-1 place-items-center py-2 max-sm:px-3")}>
          {/* As large as fits between the two bars: a page is 16 by 10, and 1 by 2 on a phone. */}
          <div
            ref={preview}
            data-preview
            className={cn("w-full origin-top-left sm:max-w-[min(1280px,max(480px,calc((100dvh-160px)*1.6)))]", !part && piece.pictures.phone && "max-sm:max-w-[min(360px,max(220px,calc((100dvh-160px)*0.5)))]")}
          >
            <ProStage bare={still ? "runs" : "waits"} title={piece.title} part={part} at={piece.slug} views={same.map((one) => ({ id: one.slug, label: one.title, live: one.live, pictures: one.pictures }))} />
          </div>
        </div>

        <footer className={cn("sticky bottom-0 z-10 bg-page", AROUND)}>
          <div className={cn(GUTTER, "flex min-h-18 items-center justify-between gap-4 py-3 max-sm:px-3")}>
            <div className="text-[14px] leading-5 text-pretty text-ink-2 max-sm:ps-2">
              <DialogDescription className="inline text-[14px] leading-5">{piece.text}</DialogDescription>{" "}
              <Link href="/pricing" className="rounded-[4px] whitespace-nowrap text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-current focus-ring [html[data-member=pro]_&]:hidden">
                Unlock Pro
              </Link>
            </div>
            <div className="flex shrink-0 items-center">
              {step(before, "Previous")}
              <span className="min-w-14 text-center text-[13.5px] text-ink-2 tabular-nums">
                {at + 1} of {same.length}
              </span>
              {step(after, "Next")}
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
