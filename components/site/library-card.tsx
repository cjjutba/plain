"use client";

import { memo, useState } from "react";
import Link from "next/link";

import { Skeleton } from "@/components/ui/skeleton";
import type { LibraryCard } from "@/lib/latest";
import type { Pictures } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { PICTURE_SIZES } from "./frame";
import { PagePicture } from "./page-picture";
import { ProBadge } from "./pro-badge";
import { PartPicture } from "./pro-picture";
import { Thumb } from "./thumb";
import { TryLink } from "./try-link";

const WIDE = "aspect-[1/0.62]";

/** A screen with a look of its own has the picture of its mode, and anything else follows the site. */
const shownPictures = (pictures: Pictures, mode: LibraryCard["mode"]): Pictures => (mode && pictures[mode] ? { [mode]: pictures[mode], phone: pictures.phone } : pictures);

function CardPicture({ card: { kind, pictures, thumb, mode }, eager }: { card: LibraryCard; eager?: boolean }) {
  if (pictures && kind === "block") return <PartPicture pictures={pictures} alt="" eager={eager} sizes={PICTURE_SIZES} className={cn(WIDE, "rounded-card p-5")} imageClassName="max-h-full" />;
  if (pictures) return <PagePicture pictures={shownPictures(pictures, mode)} eager={eager} sizes={PICTURE_SIZES} className={cn(!pictures.phone && WIDE)} />;
  /* A part that someone saved, which has only the small picture of the search. */
  return <span className={cn(WIDE, "relative block overflow-hidden rounded-card bg-fill after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line")}>{thumb && <Thumb {...thumb} />}</span>;
}

/** What moves in the box of a picture until the picture is there. */
const CARD_LOADING = <Skeleton className="absolute inset-0 rounded-[14px] bg-hover sm:rounded-card" />;

/** Cards that are on their way, as large as the ones that come. A block is wide on a phone too. */
export const cardPlaceholders = (blocks: boolean, count: number) => Array.from({ length: count }, (_, n) => (
  <li key={n} aria-hidden="true" className={cn(blocks && "max-sm:col-span-2")}>
    <div className={cn(WIDE, "relative rounded-[14px] bg-fill sm:rounded-card", !blocks && "max-sm:aspect-[1/2]")}>{CARD_LOADING}</div>
    <Skeleton className="mt-3 h-[21px] w-1/2" />
  </li>
));

/** A picture with its name under it. It is the card of the library home and of the pages with every screen or block. Kept as it is while more come after it, or a long list would draw every card again. */
export const LibraryCardItem = memo(function LibraryCardItem({ card, eager, late, tryIt }: { card: LibraryCard; eager?: boolean; /** It came after the page did, so its picture is still on its way. */ late?: boolean; /** A free screen has a button that opens it live. */ tryIt?: boolean }) {
  const [waits, setWaits] = useState(late && !!(card.pictures ?? card.thumb));
  return (
    /* What has no picture at phone size takes the whole row on a phone. */
    <li className={cn("relative min-w-0", !card.pictures?.phone && "max-sm:col-span-2")}>
      <div className="relative" onLoadCapture={() => setWaits(false)} onErrorCapture={() => setWaits(false)}>
        <CardPicture card={card} eager={eager} />
        {waits && CARD_LOADING}
        {tryIt && card.kind === "screen" && !card.pro && <TryLink name={card.href.split("/").pop()!} title={card.title} className="max-sm:right-2 max-sm:bottom-2" />}
      </div>
      <p className="mt-3 flex text-[14px]">
        {/* The link covers the picture too. */}
        <Link href={card.href} prefetch={false} className="flex min-w-0 items-center gap-2 outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline">
          <span className="truncate">{card.title}</span>
          {card.pro && <ProBadge small />}
        </Link>
      </p>
    </li>
  );
});
