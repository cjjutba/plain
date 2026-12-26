"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { ProStage } from "@/components/docs/pro-stage";
import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { SaveButton } from "@/components/site/account/save-button";
import { ProBadge } from "@/components/site/pro-badge";
import { ProInstall } from "@/components/site/pro-install";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Pictures, ProPiece } from "@/lib/pro";

/** A flow, a screen, a block or a component of a product, as its dialog needs it. */
export type Piece = { slug: string; kind: ProPiece["kind"]; title: string; text: string; live: string; /** Its picture shows the page at that address. */ exact: boolean; pictures: Pictures; /** The parts of a flow, or the flows that use a part. */ goesWith: string[]; /** What installs it. A flow installs as its parts. */ item?: string };

const NAMES = { flow: "Flow", screen: "Screen", block: "Block", component: "Component" };

export function ProductDialog({
  pieces,
  piece: asked,
  icon,
  product,
  getIt,
  onMove,
  onClose,
}: {
  pieces: Piece[];
  /** The one to show. The dialog is closed without it. */
  piece?: Piece;
  icon: React.ReactNode;
  product: string;
  /** How someone gets it, in a line. */
  getIt: React.ReactNode;
  onMove: (slug: string) => void;
  onClose: () => void;
}) {
  /* It still shows the last one while it closes. */
  const [last, setLast] = useState(asked);
  if (asked && asked !== last) setLast(asked);
  const piece = asked ?? last;

  /* The next one starts at its top. */
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    body.current?.scrollTo(0, 0);
  }, [piece?.slug]);
  if (!piece) return null;

  const same = pieces.filter((one) => one.kind === piece.kind);
  const at = same.indexOf(piece);
  const before = same[at - 1];
  const after = same[at + 1];
  const others = piece.goesWith.flatMap((slug) => pieces.find((one) => one.slug === slug) ?? []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || (e.target as Element).closest("[role=radiogroup], [role=group]")) return;
    const to = e.key === "ArrowLeft" ? before : e.key === "ArrowRight" ? after : undefined;
    if (to) onMove(to.slug);
  };
  const step = (to: Piece | undefined, side: "Previous" | "Next") => (
    <Button variant="outline" size="icon" aria-label={to ? `${side}: ${to.title}` : side} disabled={!to} onClick={() => to && onMove(to.slug)}>
      {side === "Next" ? <ArrowRightIcon /> : <ArrowLeftIcon />}
    </Button>
  );

  return (
    <Dialog open={Boolean(asked)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        ref={body}
        onKeyDown={onKeyDown}
        /* On the dialog itself, so the arrow keys go through the others from the start. */
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          body.current?.focus();
        }}
        /* As wide as a picture that fits in the window with the words, so it reaches both sides. */
        className="gap-4 p-4 max-sm:max-h-dvh max-sm:max-w-full max-sm:rounded-none sm:max-w-[min(1120px,calc(100%-2rem),max(560px,calc((100dvh-270px)*1.6)))] sm:p-5"
      >
        <div className="flex items-center gap-3 pr-10">
          {icon}
          <div className="min-w-0 flex-1">
            <DialogTitle className="flex items-center gap-2">
              <span className="truncate">{piece.title}</span>
              <ProBadge />
            </DialogTitle>
            <p className="truncate text-[13.5px] text-ink-2">
              <span className="max-sm:hidden">{product} · </span>
              {NAMES[piece.kind]}{" "}
              <span className="tabular-nums">
                {at + 1} of {same.length}
              </span>
            </p>
          </div>
          <div className="flex gap-1.5">
            {step(before, "Previous")}
            {step(after, "Next")}
          </div>
        </div>

        <ProStage title={piece.title} part={piece.kind === "block" || piece.kind === "component"} at={piece.slug} views={same.map((one) => ({ id: one.slug, label: one.title, live: one.live, exact: one.exact, pictures: one.pictures }))} />

        <div className="flex flex-wrap items-start gap-x-8 gap-y-4 px-1 pb-1">
          <div className="min-w-0 flex-1 basis-[320px]">
            <DialogDescription className="text-[15px]">{piece.text}</DialogDescription>
            <div className="mt-1 text-[13.5px] text-ink-2 pro:hidden">{getIt}</div>
          </div>
          <div className="flex shrink-0 gap-2">
            <SaveButton key={piece.slug} title={piece.title} />
            <Button asChild className="pro:hidden">
              <Link href="/pricing">
                Unlock Pro
                <ArrowRightIcon />
              </Link>
            </Button>
          </div>
          <ProInstall names={piece.item ? [piece.item] : others.flatMap(({ item }) => item ?? [])} className="w-full" />
          {others.length > 0 && (
            <section className="w-full">
              <h3 className="text-[13.5px] font-medium">{piece.kind === "flow" ? "Made of" : "Where it is used"}</h3>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {others.map((one) => (
                  <li key={one.slug}>
                    <button type="button" onClick={() => onMove(one.slug)} className="flex h-8 items-center gap-2 rounded-pill bg-fill px-3.5 text-[13.5px] transition-colors hover:bg-hover focus-ring">
                      {one.title}
                      <ProBadge small />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
