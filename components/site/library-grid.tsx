"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { blockCards, latestCards, savedCards, type LibraryCard } from "@/lib/latest";
import type { Pictures } from "@/lib/pro";
import { useLibrary } from "@/lib/use-library";
import { cn } from "@/lib/utils";

import type { Account } from "./account/api";
import { savedNow, useChosen } from "./account/saves";
import { accountOnce, useWho } from "./account/who";
import { PICTURES, PICTURE_SIZES } from "./frame";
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

/** How many more each press shows. */
const STEP = 12;

/** A screen with a look of its own has the picture of its mode, and anything else follows the site. */
const shownPictures = (pictures: Pictures, mode: LibraryCard["mode"]): Pictures => (mode && pictures[mode] ? { [mode]: pictures[mode], phone: pictures.phone } : pictures);

const WIDE = "aspect-[1/0.62]";

function CardPicture({ card: { kind, pictures, thumb, mode }, eager }: { card: LibraryCard; eager?: boolean }) {
  if (pictures && kind === "block") return <PartPicture pictures={pictures} alt="" eager={eager} sizes={PICTURE_SIZES} className={cn(WIDE, "rounded-card p-5")} imageClassName="max-h-full" />;
  if (pictures) return <PagePicture pictures={shownPictures(pictures, mode)} eager={eager} sizes={PICTURE_SIZES} className={cn(!pictures.phone && WIDE)} />;
  /* A part that someone saved, which has only the small picture of the search. */
  return <span className={cn(WIDE, "relative block overflow-hidden rounded-card bg-fill after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line")}>{thumb && <Thumb {...thumb} />}</span>;
}

function Card({ card, eager }: { card: LibraryCard; eager?: boolean }) {
  return (
    /* What has no picture at phone size takes the whole row on a phone. */
    <li className={cn("relative min-w-0", !card.pictures?.phone && "max-sm:col-span-2")}>
      <CardPicture card={card} eager={eager} />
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
}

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

/**
 * The pictures of the library home. The page carries the first ones, and the rest come from
 * /api/library with the first press. A visitor sees one row of it at the top of the home page.
 */
export function LibraryGrid({ first }: { first: LibraryCard[] }) {
  const [picked, setPicked] = useState<Tab>("latest");
  const [price, setPrice] = useState<Price>("all");
  const [count, setCount] = useState(first.length);
  const { entries, failed, want } = useLibrary();
  const member = useWho() !== "visitor";
  /* What someone saved goes away with them. */
  const tab = picked === "saved" && !member ? "latest" : picked;
  const saved = useSaved(tab === "saved");

  /* The first cards are here before the list is, and they stay while it loads. */
  const early = tab === "latest" && price === "all" && !entries;
  const cards = useMemo(() => {
    if (early) return first;
    if (!entries || (tab === "saved" && !saved)) return;
    const from = tab === "saved" ? savedCards(entries, saved!) : tab === "block" ? blockCards(entries) : latestCards(entries).filter((card) => tab === "latest" || card.kind === tab);
    return from.filter((card) => price === "all" || card.pro === (price === "pro"));
  }, [early, first, entries, tab, saved, price]);

  function pick(next: { tab?: Tab; price?: Price }) {
    want();
    setCount(first.length);
    if (next.tab) setPicked(next.tab);
    if (next.price) setPrice(next.price);
  }
  const lost = failed || (tab === "saved" && saved === null);
  /* Someone asked for more than the page came with. */
  const waiting = early && count > first.length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div role="group" aria-label="Show" className="-mx-1 flex max-w-full gap-5 overflow-x-auto px-1 [scrollbar-width:none]">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === tab}
              onPointerEnter={want}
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
              onPointerEnter={want}
              onClick={() => pick({ price: one })}
              className="h-8 rounded-pill px-3 text-[14px] text-ink-2 capitalize transition-colors hover:text-ink focus-ring aria-pressed:bg-fill aria-pressed:text-ink"
            >
              {one}
            </button>
          ))}
        </div>
      </div>

      {cards && cards.length > 0 ? (
        /* A visitor sees the first row, which the window cuts. */
        <ul role="list" className={cn(PICTURES, "mt-6 visitor:max-lg:[&>li:nth-child(n+3)]:hidden visitor:lg:max-3xl:[&>li:nth-child(n+4)]:hidden visitor:3xl:max-4xl:[&>li:nth-child(n+5)]:hidden visitor:4xl:[&>li:nth-child(n+7)]:hidden")}>
          {cards.slice(0, count).map((card, n) => (
            <Card key={card.href} card={card} eager={tab === "latest" && n < 3} />
          ))}
        </ul>
      ) : (
        <div className="mt-6 grid min-h-72 place-items-center rounded-card text-center text-[15px] text-ink-2" role="status">
          {lost ? (
            <div>
              <p>The library did not load.</p>
              <Button variant="secondary" className="mt-4" onClick={() => (failed ? want() : window.location.reload())}>
                Try again
              </Button>
            </div>
          ) : !cards ? (
            <Spinner label="Loading the library" />
          ) : tab === "saved" && price === "all" ? (
            "Nothing saved yet. Press Save on a page to keep it here."
          ) : (
            "Nothing here with this filter."
          )}
        </div>
      )}

      {cards && (early || cards.length > count) && (
        <div className="mt-12 grid justify-items-center gap-4 visitor:hidden">
          <Button
            size="lg"
            variant="secondary"
            onPointerEnter={want}
            onClick={() => {
              want();
              if (!waiting) setCount((now) => now + STEP);
            }}
          >
            {waiting && !failed && <Spinner label="Loading the library" />}
            {waiting && failed ? "Try again" : "Show more"}
          </Button>
          <p role="status" className="text-[15px] text-ink-2 empty:hidden">
            {waiting && failed && "The library did not load."}
          </p>
        </div>
      )}
    </div>
  );
}
