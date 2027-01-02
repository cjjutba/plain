"use client";

import { memo, useState } from "react";
import Link from "next/link";

import { Skeleton } from "@/components/ui/skeleton";
import type { LibraryCard } from "@/lib/latest";
import { itemOf } from "@/lib/list-item";
import type { Pictures } from "@/lib/pro";
import type { ProductLogo } from "@/lib/product-logos";
import { cn } from "@/lib/utils";

import { PICTURE_SIZES } from "./frame";
import { LogoTile } from "./logo-tile";
import { PagePicture, type PlaysFilm } from "./page-picture";
import { ProBadge } from "./pro-badge";
import { PartPicture } from "./pro-picture";
import { Thumb } from "./thumb";

const WIDE = "aspect-[1/0.62]";

/** A screen with a look of its own has the picture of its mode, and anything else follows the site. */
const shownPictures = (pictures: Pictures, mode: LibraryCard["mode"]): Pictures => (mode && pictures[mode] ? { [mode]: pictures[mode], phone: pictures.phone } : pictures);

function CardPicture({ card: { kind, pictures, thumb, mode, film }, eager, Film }: { card: LibraryCard; eager?: boolean; Film?: PlaysFilm }) {
  if (pictures && kind === "block") {
    return <PartPicture pictures={pictures} alt="" eager={eager} sizes={PICTURE_SIZES} className={cn(WIDE, "rounded-card p-3")} imageClassName="max-h-full">{film && Film && <Film name={film} />}</PartPicture>;
  }
  if (pictures) return <PagePicture film={film} Film={Film} pictures={shownPictures(pictures, mode)} eager={eager} sizes={PICTURE_SIZES} className={cn(!pictures.phone && WIDE)} />;
  /* A part that someone saved, which has only the small picture of the search. */
  return <span className={cn(WIDE, "relative block overflow-hidden rounded-card bg-fill after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line")}>{thumb && <Thumb {...thumb} />}</span>;
}

/** What it is called where it opens (item/item-cards.tsx). A part of a product has its product in it. A whole product has its own page. */
export const nameOf = (card: LibraryCard) => itemOf(card)?.name;

/** What moves in the box of a picture until the picture is there. */
const CARD_LOADING = <Skeleton className="absolute inset-0 rounded-xl bg-hover sm:rounded-card" />;

/** Cards that are on their way, as large as the ones that come. A block is wide on a phone too. */
export const cardPlaceholders = (blocks: boolean, count: number) => Array.from({ length: count }, (_, n) => (
  <li key={n} aria-hidden="true" className={cn(blocks && "max-sm:col-span-2")}>
    <div className={cn(WIDE, "relative rounded-xl bg-fill sm:rounded-card", !blocks && "max-sm:aspect-[1/2]")}>{CARD_LOADING}</div>
    <Skeleton className="mt-3 h-[21px] w-1/2" />
  </li>
));

/** The name under what a card shows. It is the link of the card, and covers the picture too. */
export function CardName({ href, title, logo, pro, meta, children }: { href: string; title: string; pro?: boolean; /** Of the product it is a part of. */ logo?: ProductLogo; /** A word at the other end, such as the product it is from. */ meta?: string; /** More for screen readers. */ children?: React.ReactNode }) {
  return (
    <p className="mt-3 flex justify-between gap-3 text-[14px]">
      <Link data-item-link href={href} prefetch={false} className="flex min-w-0 items-center gap-2 outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline">
        {logo && <LogoTile logo={logo} className="size-5 max-[359px]:hidden" />}
        <span className="wrap-anywhere max-sm:line-clamp-2 sm:truncate">{title}</span>
        {children}
        {pro && <ProBadge small />}
      </Link>
      {meta && <span className="min-w-0 truncate text-ink-2 max-sm:hidden">{meta}</span>}
    </p>
  );
}

/** A picture with its name under it. It is the card of the library home and of the pages with every screen or block. Kept as it is while more come after it, or a long list would draw every card again. */
export const LibraryCardItem = memo(function LibraryCardItem({ card, eager, late, Film, logo, meta }: { card: LibraryCard; eager?: boolean; /** Plays the film of the card (film-of.tsx). */ Film?: PlaysFilm; logo?: ProductLogo; meta?: string; /** It came after the page did, so its picture is still on its way. */ late?: boolean }) {
  const [waits, setWaits] = useState(late && !!(card.pictures ?? card.thumb));
  return (
    /* What has no picture at phone size takes the whole row on a phone. */
    <li data-item={nameOf(card)} className={cn("relative min-w-0", !card.pictures?.phone && "max-sm:col-span-2")}>
      <div data-item-box data-item-thing={card.kind === "block" ? undefined : ""} className="relative rounded-xl sm:rounded-card" onLoadCapture={() => setWaits(false)} onErrorCapture={() => setWaits(false)}>
        <CardPicture card={card} eager={eager} Film={Film} />
        {waits && CARD_LOADING}
      </div>
      <CardName href={card.href} title={card.title} logo={logo} pro={card.pro} meta={meta} />
    </li>
  );
});
