"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { Button } from "@/components/ui/button";
import { savedCards, type LibraryCard } from "@/lib/latest";
import { itemOf } from "@/lib/list-item";
import { useCards } from "@/lib/use-cards";
import { useLibrary } from "@/lib/use-library";
import { useHeld } from "@/lib/use-list-params";
import { cn } from "@/lib/utils";

import type { Account } from "./account/api";
import { savedNow, useChosen } from "./account/saves";
import { accountOnce, join, useWho } from "./account/who";
import { FilmOf, PauseFilms, useFilmChoice } from "./film-of";
import { FilterButton, type FilterGroup } from "./filter-button";
import type { FilterMenu } from "./filter-menu";
import { FilterRow, PILL } from "./filter-row";
import { GUTTER, PICTURES } from "./frame";
import type { ItemCards } from "./item/item-cards";
import { useKeptPlace } from "./keep-place";
import { LibraryCardItem, cardPlaceholders } from "./library-card";
import { ListNote } from "./list-note";
import { MoreOnScroll, upTo } from "./more-on-scroll";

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
  { id: "all", label: "All access" },
  { id: "free", label: "Free" },
  { id: "pro", label: "Pro" },
] as const;
type Price = (typeof PRICES)[number]["id"];

/** How many more come at a time. */
const STEP = 12;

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
  return useMemo(() => account && savedNow(account.saved, chosen), [account, chosen]);
}

/* What someone looks at. It is kept outside the page, so that going back to it finds the same place. */
let kept: { tab: Tab; price: Price; count?: number } = { tab: "latest", price: "all" };

/**
 * The pictures of the library home. The page carries the first ones, and the rest come in small
 * files when someone scrolls (lib/cards.ts).
 */
export function LibraryGrid({ first, total, opens = 0, Menu, Cards, sample, home: at = "/library" }: { /** The address this list stands at. */ home?: string; first: LibraryCard[]; /** How many Latest has. */ total: number; /** How many of those open in place. */ opens?: number; /** What opens them. The window on the landing page has none. */ Cards?: typeof ItemCards; /** The menu for Free and Pro. The window on the landing page has none, and shows only its button. */ Menu?: typeof FilterMenu<string>; /** For the window on the landing page: what is saved there. Only the choices can be used then, and nothing is kept. */ sample?: LibraryCard[] }) {
  const [view, show] = useState<typeof kept>(() => (sample ? { tab: "latest", price: "all" } : kept));
  const { tab: picked, price, count = first.length } = view;
  useEffect(() => {
    if (!sample) kept = view;
  }, [view, sample]);
  useKeptPlace(view, show, !!sample);
  const member = useWho() !== "visitor" || !!sample;
  /* What someone saved goes away with them. */
  const tab = picked === "saved" && !member ? "latest" : picked;
  const list = useCards(`${tab === "saved" ? "latest" : tab}-${price}`);
  /* Anything can be saved, so that needs the list of everything. */
  const library = useLibrary();
  const saved = useSaved(tab === "saved" && !sample);
  const now = useMemo(() => (sample ?? (library.entries && saved ? savedCards(library.entries, saved) : undefined))?.filter((card) => price === "all" || card.pro === (price === "pro")), [library.entries, saved, price, sample]);
  const held = useHeld(now, at);
  const mine = sample ? now : held;

  /* The first cards are here before a file is, and they stay while it loads. */
  const home = tab === "latest" && price === "all";
  const came = tab === "saved" ? mine : list.files > 0 ? list.cards : home ? first : undefined;
  const all = tab === "saved" ? (mine?.length ?? 0) : list.files > 0 ? list.total : total;
  const cards = came?.slice(0, count);
  const lost = tab === "saved" ? !sample && (library.failed || saved === null) : list.failed;

  const mark = useRef<HTMLDivElement>(null);
  function pick(next: { tab?: Tab; price?: Price }) {
    const to = { tab, price, ...next };
    if (to.tab === "saved" && !member) return join({ title: "Join to save", wish: { next: "/account#saved" } });
    if (to.tab === tab && to.price === price) return;
    show(to);
    /* The row stays in sight, and another list starts at its top. */
    if (!sample && mark.current!.getBoundingClientRect().top < 0) mark.current!.scrollIntoView({ behavior: "instant" });
  }
  /* A list that was just opened has nothing yet. */
  const { want } = tab === "saved" ? library : list;
  const empty = !came && !lost;
  useEffect(() => {
    if (empty) want();
  }, [empty, want]);

  const items = useMemo(() => (Cards ? (came ?? []).flatMap((card) => itemOf(card) ?? []) : []), [Cards, came]);
  const shown = cards && cards.length > 0 ? (
    <ul key={sample && `cards ${tab} ${price}`} role="list" className={PICTURES}>
      {cards.map((card, n) => (
        <LibraryCardItem key={card.href} card={card} eager={home && n < 2} Film={sample ? undefined : FilmOf} late={!home || n >= first.length} />
      ))}
    </ul>
  ) : empty ? (
    <ul role="list" className={PICTURES}>
      {cardPlaceholders(tab === "block", STEP)}
    </ul>
  ) : (
    <ListNote role="status">
      {lost ? (
        <>
          The library did not load.
          <Button size="sm" variant="secondary" onClick={() => (saved === null && tab === "saved" ? window.location.reload() : want())}>
            Try again
          </Button>
        </>
      ) : tab === "saved" && price === "all" ? (
        "Nothing saved yet. Press Save on a page to keep it here."
      ) : (
        <>
          Nothing here with this filter.
          <Button size="sm" variant="secondary" onClick={() => pick({ price: "all" })}>
            Show all
          </Button>
        </>
      )}
    </ListNote>
  );

  const access: FilterGroup = { label: "Access", choices: PRICES, picked: price, usual: "all", onPick: (id) => pick({ price: id as Price }) };
  const videos = useFilmChoice();
  const films = !sample && !!cards?.some(({ film }) => film);
  return (
    <div className="[overflow-anchor:none]">
      <div ref={mark} className="scroll-mt-[-4rem]" />
      <FilterRow
        stays={!sample}
        show={{ label: "Show", choices: TABS, picked: tab, onPick: (id) => pick({ tab: id }) }}
        after={
          Menu ? (
            <Menu {...access} align="end" />
          ) : (
            <span aria-hidden className={cn(PILL, "pointer-events-none gap-1.5 pe-2.5 text-ink sm:pe-2.5")}>
              {PRICES.find(({ id }) => id === price)!.label} <ChevronDownIcon play="none" className="size-3.5 text-ink-2" />
            </span>
          )
        }
        phone={<FilterButton groups={films ? [access, ...videos] : [access]} />}
        end={films && <PauseFilms />}
      />

      <div inert={sample ? true : undefined} className={sample ? "pt-6" : cn(GUTTER, "pt-4")}>
      {Cards ? (
        <Cards items={items} home={at} busy={empty} total={tab === "saved" ? undefined : list.files > 0 ? list.opens : opens} onMore={want} onReach={(name) => show({ tab, price, count: upTo(came!.findIndex((card) => itemOf(card)?.name === name), STEP) })}>
          {shown}
        </Cards>
      ) : (
        shown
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
          grid={PICTURES}
          /* As many as the widest row has. */
          skeletons={cardPlaceholders(tab === "block", 4)}
          className="mt-6"
        />
      )}
      </div>
      {empty && (
        <p role="status" className="sr-only">
          Loading the library
        </p>
      )}
    </div>
  );
}
