"use client";

import { memo, useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { savedCards, type LibraryCard } from "@/lib/latest";
import type { Pictures } from "@/lib/pro";
import { useCards } from "@/lib/use-cards";
import { useLibrary } from "@/lib/use-library";
import { cn } from "@/lib/utils";

import type { Account } from "./account/api";
import { savedNow, useChosen } from "./account/saves";
import { accountOnce, useWho } from "./account/who";
import { MoreOnScroll } from "./more-on-scroll";
import { PagePicture } from "./page-picture";
import { ProBadge } from "./pro-badge";
import { PartPicture } from "./pro-picture";
import { Thumb } from "./thumb";

type Tab = "latest" | "product" | "screen" | "block" | "saved";
const TABS: { id: Tab; label: string }[] = [
  { id: "latest", label: "Latest" },
  { id: "product", label: "Products" },
  { id: "screen", label: "Screens" },
  { id: "block", label: "Blocks" },
  { id: "saved", label: "Saved" },
];
const PRICES = ["all", "free", "pro"] as const;
type Price = (typeof PRICES)[number];

/** How many more come at a time. */
const STEP = 12;

/** A screen with a look of its own has the picture of its mode, and anything else follows the site. */
const shownPictures = (pictures: Pictures, mode: LibraryCard["mode"]): Pictures => (mode && pictures[mode] ? { [mode]: pictures[mode], phone: pictures.phone } : pictures);

const WIDE = "aspect-[1/0.62]";
/* A visitor sees the first row, which the window cuts. */
const GRID = "mt-6 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-3 visitor:max-lg:[&>li:nth-child(n+3)]:hidden visitor:lg:[&>li:nth-child(n+4)]:hidden";
const SIZES = "(min-width: 1024px) 352px, 50vw";

function CardPicture({ card: { kind, pictures, thumb, mode }, eager }: { card: LibraryCard; eager?: boolean }) {
  if (pictures && kind === "block") return <PartPicture pictures={pictures} alt="" eager={eager} sizes={SIZES} className={cn(WIDE, "rounded-card p-5")} imageClassName="max-h-full" />;
  if (pictures) return <PagePicture pictures={shownPictures(pictures, mode)} eager={eager} sizes={SIZES} className={cn(!pictures.phone && WIDE)} />;
  /* A part that someone saved, which has only the small picture of the search. */
  return <span className={cn(WIDE, "relative block overflow-hidden rounded-card bg-fill after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line")}>{thumb && <Thumb {...thumb} />}</span>;
}

/** What moves in the box of a picture until the picture is there. */
const loading = <Skeleton className="absolute inset-0 rounded-[14px] bg-hover sm:rounded-card" />;

/** Cards that are on their way, as large as the ones that come. A block is wide on a phone too. */
const placeholders = (blocks: boolean) => Array.from({ length: STEP }, (_, n) => (
  <li key={n} aria-hidden="true" className={cn(blocks && "max-sm:col-span-2")}>
    <div className={cn(WIDE, "relative rounded-[14px] bg-fill sm:rounded-card", !blocks && "max-sm:aspect-[1/2]")}>{loading}</div>
    <Skeleton className="mt-3 h-[21px] w-1/2" />
  </li>
));

/* Kept as it is while more come after it, or a long list would draw every card again. */
const Card = memo(function Card({ card, eager, late }: { card: LibraryCard; eager?: boolean; /** It came after the page did, so its picture is still on its way. */ late?: boolean }) {
  const [waits, setWaits] = useState(late && !!(card.pictures ?? card.thumb));
  return (
    /* What has no picture at phone size takes the whole row on a phone. */
    <li className={cn("relative min-w-0", !card.pictures?.phone && "max-sm:col-span-2")}>
      <div className="relative" onLoadCapture={() => setWaits(false)} onErrorCapture={() => setWaits(false)}>
        <CardPicture card={card} eager={eager} />
        {waits && loading}
      </div>
      <p className="mt-3 flex text-[14px]">
        {/* The link covers the picture too. */}
        <Link href={card.href} prefetch={false} className="flex min-w-0 items-center gap-2 outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline">
          <span className="truncate">{card.title}</span>
          {/* Over the picture's link and still a part of it, so it has its hint and opens the card. */}
          {card.pro && <ProBadge small className="relative z-1" />}
        </Link>
      </p>
    </li>
  );
});

/** What someone saved, once the account answered. Null when it did not. */
function useSaved(on: boolean) {
  const [account, setAccount] = useState<Account | null>();
  useEffect(() => {
    if (!on) return;
    let over = false;
    void accountOnce().then((answer) => !over && setAccount(answer ?? null));
    return () => {
      over = true;
      /* The next one to look can be someone else. */
      setAccount(undefined);
    };
  }, [on]);
  const chosen = useChosen();
  return account && savedNow(account.saved, chosen);
}

/* What someone looks at. It is kept outside the page, so that going back to it finds the same place. */
let kept: { tab: Tab; price: Price; count?: number } = { tab: "latest", price: "all" };

/**
 * The pictures of the library home. The page carries the first ones, and the rest come in small
 * files when someone scrolls (lib/cards.ts). A visitor sees one row of it at the top of the home page.
 */
export function LibraryGrid({ first, total }: { first: LibraryCard[]; /** How many Latest has. */ total: number }) {
  const [view, show] = useState(kept);
  const { tab: picked, price, count = first.length } = view;
  useEffect(() => {
    kept = view;
  }, [view]);
  const member = useWho() !== "visitor";
  /* What someone saved goes away with them. */
  const tab = picked === "saved" && !member ? "latest" : picked;
  const list = useCards(`${tab === "saved" ? "latest" : tab}-${price}`);
  /* Anything can be saved, so that needs the list of everything. */
  const library = useLibrary();
  const saved = useSaved(tab === "saved");
  const mine = useMemo(() => (library.entries && saved ? savedCards(library.entries, saved).filter((card) => price === "all" || card.pro === (price === "pro")) : undefined), [library.entries, saved, price]);

  /* The first cards are here before a file is, and they stay while it loads. */
  const home = tab === "latest" && price === "all";
  const came = tab === "saved" ? mine : list.files > 0 ? list.cards : home ? first : undefined;
  const all = tab === "saved" ? (mine?.length ?? 0) : list.files > 0 ? list.total : total;
  const cards = came?.slice(0, count);
  const lost = tab === "saved" ? library.failed || saved === null : list.failed;

  function pick(next: { tab?: Tab; price?: Price }) {
    show({ tab, price, ...next });
  }
  /* A list that was just opened has nothing yet. */
  const { want } = tab === "saved" ? library : list;
  const empty = !came && !lost;
  useEffect(() => {
    if (empty) want();
  }, [empty, want]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div role="group" aria-label="Show" className="-mx-1 flex max-w-full gap-5 overflow-x-auto px-1 [scrollbar-width:none]">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === tab}
              onClick={() => pick({ tab: id })}
              className={cn("shrink-0 border-b-[1.5px] border-transparent py-1.5 text-[15px] font-medium text-ink-2 transition-colors hover:text-ink focus-ring-inset aria-pressed:border-ink aria-pressed:text-ink", id === "saved" && "visitor:hidden")}
            >
              {label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Price" className="flex gap-0.5">
          {PRICES.map((one) => (
            <button
              key={one}
              type="button"
              aria-pressed={one === price}
              onClick={() => pick({ price: one })}
              className="h-8 rounded-pill px-3 text-[14px] text-ink-2 capitalize transition-colors hover:text-ink focus-ring aria-pressed:bg-fill aria-pressed:text-ink"
            >
              {one}
            </button>
          ))}
        </div>
      </div>

      {cards && cards.length > 0 ? (
        <ul role="list" className={GRID}>
          {cards.map((card, n) => (
            <Card key={card.href} card={card} eager={home && n < 3} late={!home || n >= first.length} />
          ))}
        </ul>
      ) : empty ? (
        <ul role="list" className={GRID}>
          {placeholders(tab === "block")}
        </ul>
      ) : (
        <div className="mt-6 grid min-h-72 place-items-center rounded-card text-center text-[15px] text-ink-2" role="status">
          {lost ? (
            <div>
              <p>The library did not load.</p>
              <Button variant="secondary" className="mt-4" onClick={() => (saved === null && tab === "saved" ? window.location.reload() : want())}>
                Try again
              </Button>
            </div>
          ) : tab === "saved" && price === "all" ? (
            "Nothing saved yet. Press Save on a page to keep it here."
          ) : (
            "Nothing here with this filter."
          )}
        </div>
      )}

      {cards && cards.length > 0 && all > first.length && (
        <MoreOnScroll
          key={`${tab} ${price}`}
          shown={cards.length}
          total={all}
          /* A whole step, or the rest of the list. */
          ready={came!.length >= Math.min(cards.length + STEP, all)}
          failed={lost}
          onWant={want}
          onMore={() => show({ tab, price, count: cards.length + STEP })}
          grid={GRID}
          /* As many as the widest row has. */
          skeletons={placeholders(tab === "block").slice(0, 6)}
          className="visitor:hidden"
        />
      )}
      {empty && (
        <p role="status" className="sr-only">
          Loading the library
        </p>
      )}
    </div>
  );
}
