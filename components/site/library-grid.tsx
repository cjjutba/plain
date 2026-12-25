"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { latestCards, type LibraryCard, type LibraryKind } from "@/lib/latest";
import type { Pictures } from "@/lib/pro";
import { useLibrary } from "@/lib/use-library";
import { cn } from "@/lib/utils";

import type { Account } from "./account/api";
import { savedNow, useChosen } from "./account/saves";
import { accountOnce, useWho } from "./account/who";
import { PagePicture } from "./page-picture";
import { ProBadge } from "./pro-badge";

type Tab = "latest" | LibraryKind | "saved";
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
const shownPictures = ({ pictures, mode }: LibraryCard): Pictures => (mode && pictures[mode] ? { [mode]: pictures[mode], phone: pictures.phone } : pictures);

function Card({ card, eager }: { card: LibraryCard; eager?: boolean }) {
  const pictures = shownPictures(card);
  return (
    /* A block has no picture at phone size, so on a phone it takes the whole row. */
    <li className={cn("relative min-w-0", !pictures.phone && "max-sm:col-span-2")}>
      <PagePicture pictures={pictures} eager={eager} sizes="(min-width: 1024px) 352px, 50vw" className={cn(!pictures.phone && "aspect-[1/0.62]")} />
      <p className="mt-3 flex items-center gap-2 text-[14px]">
        {/* The link covers the picture too. */}
        <Link href={card.href} prefetch={false} className="min-w-0 truncate outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline">
          {card.title}
        </Link>
        {card.pro && <ProBadge className="shrink-0" />}
      </p>
    </li>
  );
}

/** What someone saved, once the account answered. */
function useSaved(on: boolean) {
  const [account, setAccount] = useState<Account | null>();
  useEffect(() => {
    if (!on) return;
    let over = false;
    void accountOnce().then((answer) => !over && setAccount(answer ?? null));
    return () => {
      over = true;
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
  const [tab, setTab] = useState<Tab>("latest");
  const [price, setPrice] = useState<Price>("all");
  const [count, setCount] = useState(first.length);
  const { entries, failed, want } = useLibrary();
  const member = useWho() !== "visitor";
  const saved = useSaved(member && tab === "saved");

  const all = useMemo(() => entries && latestCards(entries), [entries]);
  const untouched = tab === "latest" && price === "all" && count <= first.length;
  const cards = useMemo(() => {
    if (untouched) return first;
    if (!all) return;
    if (tab === "saved" && !saved) return;
    const from = tab === "saved" ? saved!.flatMap((name) => all.find((card) => card.href === `/${name}`) ?? []) : tab === "latest" ? all : all.filter((card) => card.kind === tab);
    return from.filter((card) => price === "all" || card.pro === (price === "pro"));
  }, [untouched, first, all, tab, saved, price]);

  function pick(next: { tab?: Tab; price?: Price }) {
    want();
    setCount(first.length);
    if (next.tab) setTab(next.tab);
    if (next.price) setPrice(next.price);
  }
  const lost = failed || saved === null;
  const more = untouched || (cards && cards.length > count);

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
        <ul role="list" className="mt-6 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-3 visitor:max-lg:[&>li:nth-child(n+3)]:hidden visitor:lg:[&>li:nth-child(n+4)]:hidden">
          {cards.slice(0, count).map((card, n) => (
            <Card key={card.href} card={card} eager={untouched && n < 3} />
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

      {more && !lost && (
        <div className="mt-12 flex justify-center visitor:hidden">
          <Button
            size="lg"
            variant="secondary"
            onPointerEnter={want}
            onClick={() => {
              want();
              setCount((now) => now + STEP);
            }}
          >
            Show more
          </Button>
        </div>
      )}
    </div>
  );
}
