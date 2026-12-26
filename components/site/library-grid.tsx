"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { savedCards, type LibraryCard } from "@/lib/latest";
import { useCards } from "@/lib/use-cards";
import { useLibrary } from "@/lib/use-library";
import { cn } from "@/lib/utils";

import type { Account } from "./account/api";
import { savedNow, useChosen } from "./account/saves";
import { accountOnce, useWho } from "./account/who";
import { FilterButton } from "./filter-button";
import { FilterRow } from "./filter-row";
import { PICTURES } from "./frame";
import { LibraryCardItem, cardPlaceholders } from "./library-card";
import { MoreOnScroll } from "./more-on-scroll";

/* On a phone the words sit as close as it takes for the start of the last one to show, so the row looks like it goes on. */
const CLOSE = "max-sm:px-[clamp(8px,calc((100vw-306px)/9),12px)]";
type Tab = "latest" | "product" | "screen" | "block" | "saved";
const TABS: { id: Tab; label: string; className: string }[] = [
  { id: "latest", label: "Latest", className: CLOSE },
  { id: "product", label: "Products", className: CLOSE },
  { id: "screen", label: "Screens", className: CLOSE },
  { id: "block", label: "Blocks", className: CLOSE },
  { id: "saved", label: "Saved", className: CLOSE },
];
const PRICES = [
  { id: "all", label: "All" },
  { id: "free", label: "Free" },
  { id: "pro", label: "Pro" },
] as const;
type Price = (typeof PRICES)[number]["id"];

/** How many more come at a time. */
const STEP = 12;
/** With fewer than this left to show, the next file is asked for. On a slow connection it waits behind the pictures, so it needs a start. */
const LEFT = 3 * STEP;

const GRID = cn(PICTURES, "mt-6");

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
 * files when someone scrolls (lib/cards.ts).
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
  /* A whole step, or the rest of the list. */
  const ready = !!cards && came!.length >= Math.min(cards.length + STEP, all);
  const lost = tab === "saved" ? library.failed || saved === null : list.failed;

  function pick(next: { tab?: Tab; price?: Price }) {
    const to = { tab, price, ...next };
    if (to.tab !== tab || to.price !== price) show(to);
  }
  /* A list that was just opened has nothing yet. */
  const { want } = tab === "saved" ? library : list;
  const empty = !came && !lost;
  useEffect(() => {
    if (empty) want();
  }, [empty, want]);

  return (
    <div>
      <FilterRow
        show={{ label: "Show", choices: TABS, picked: tab, onPick: (id) => pick({ tab: id }) }}
        also={{ label: "Price", choices: PRICES, picked: price, onPick: (id) => pick({ price: id }) }}
        phone={<FilterButton groups={[{ label: "Price", choices: PRICES, picked: price, usual: "all", onPick: (id) => pick({ price: id as Price }) }]} />}
      />

      {cards && cards.length > 0 ? (
        <ul role="list" className={GRID}>
          {cards.map((card, n) => (
            <LibraryCardItem key={card.href} card={card} late={!home || n >= first.length} />
          ))}
        </ul>
      ) : empty ? (
        <ul role="list" className={GRID}>
          {cardPlaceholders(tab === "block", STEP)}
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
          ready={ready}
          /* A file that is lost ahead of time matters only at the end of what came. */
          failed={lost && !ready}
          onWant={() => came!.length < cards.length + LEFT && want()}
          onMore={() => show({ tab, price, count: cards.length + STEP })}
          grid={GRID}
          /* As many as the widest row has. */
          skeletons={cardPlaceholders(tab === "block", 4)}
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
