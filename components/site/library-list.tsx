"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

import { XIcon } from "@/components/icons/x";
import { Button } from "@/components/ui/button";
import { find } from "@/lib/find";
import type { LibraryCard } from "@/lib/latest";
import { isOnList } from "@/lib/list-match";
import { setListPage, writeListQuery, type ListPage } from "@/lib/list-query";
import { useLibrary } from "@/lib/use-library";
import { cn } from "@/lib/utils";

import { FilterButton } from "./filter-button";
import { FilterMenu } from "./filter-menu";
import { FilterRow } from "./filter-row";
import { GUTTER, PICTURES } from "./frame";
import { LibraryCardItem, cardPlaceholders } from "./library-card";
import { MoreOnScroll } from "./more-on-scroll";

type Show = "all" | "free" | "pro";
type ListProps = ListPage & {
  /** Every card of the page, the newest first. */
  cards: LibraryCard[];
  /** The groups, each with a page of its own. */
  groups: { id: string; label: string; href: string; pro: boolean }[];
  /** The group whose page this is. Left out, it is the page with all of them. */
  at?: string;
  /** The addresses in the New tab, for each choice of Free and Pro. The page of a group has no such tab: all of a group came at once. */
  fresh?: Record<Show, string[]>;
};
type Asked = { query: string; tab: "all" | "new"; show: Show; sort: "latest" | "name" };

const SHOW = [
  { id: "free", label: "Free" },
  { id: "pro", label: "Pro" },
] as const;
const TABS = [
  { id: "all", label: "All" },
  { id: "new", label: "New" },
] as const;
const SORT = [
  { id: "latest", label: "Latest" },
  { id: "name", label: "A to Z" },
] as const;

/** How many it shows at first, and how many more come at a time. It is whole rows, whatever fits in one. */
const STEP = 24;

/* The list that grew last, and how far. It is kept outside the page, so that going back to it finds the same place. */
let kept = { what: "", count: STEP };

/** What the address asks for: ?tab=new, ?show=free, ?sort=name and the words of the search in ?q=. */
const read = (params: { get(name: string): string | null }): Asked => ({
  query: (params.get("q") ?? "").trim(),
  tab: params.get("tab") === "new" ? "new" : "all",
  show: SHOW.find(({ id }) => id === params.get("show"))?.id ?? "all",
  sort: SORT.find(({ id }) => id === params.get("sort"))?.id ?? "latest",
});

/** The pictures of a page with every screen or block, and the row that narrows and sorts them. All it knows is in the address, so a link and the Back button bring the same list. */
export function LibraryList(props: ListProps) {
  return (
    <Suspense fallback={<List {...props} query="" tab="all" show="all" sort="latest" />}>
      <Live {...props} />
    </Suspense>
  );
}

function Live(props: ListProps) {
  return <List {...props} {...read(useSearchParams())} />;
}

function List({ kind, group, cards, groups, at, fresh, query, tab, show, sort }: ListProps & Asked) {
  const { entries, failed, want } = useLibrary();
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => setListPage({ kind, group }), [kind, group]);
  /* Back comes to the same words, and keeps the place it had. */
  const shown = useRef(query);
  useEffect(() => {
    if (query) want();
    if (shown.current === query) return;
    shown.current = query;
    /* The matches start at the top, wherever the page was. */
    if (query) window.scrollTo({ top: 0, behavior: "instant" });
  }, [query, want]);

  const all = useMemo((): LibraryCard[] => {
    if (!query) return cards;
    return entries ? find(entries, query).hits.flatMap(({ entry }) => (isOnList({ kind, group }, entry) ? [entry] : [])) : [];
  }, [cards, entries, query, kind, group]);
  const onNew = fresh && tab === "new" && !query;
  /* The words of the search look through all of it, as the search itself says. */
  const isNew = onNew ? fresh[show] : undefined;
  const listed = all.filter((card) => (show === "all" || card.pro === (show === "pro")) && (!isNew || isNew.includes(card.href)));
  if (isNew) listed.sort((a, b) => isNew.indexOf(a.href) - isNew.indexOf(b.href));
  if (sort === "name") listed.sort((a, b) => a.title.localeCompare(b.title));

  function pick(asked: Partial<Record<"tab" | "show" | "sort" | "q", string>>) {
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(asked)) {
      if (!value || value === "all" || value === "latest") url.searchParams.delete(key);
      else url.searchParams.set(key, value);
    }
    /* Not a step for the Back button. */
    window.history.replaceState(null, "", url);
    /* Someone far down the list would be somewhere else in the next one. */
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ behavior: "instant" });
  }

  /* Another list starts at its top again. */
  const what = `${kind} ${at} ${query} ${isNew ? "new" : "all"} ${show} ${sort}`;
  const [grown, setGrown] = useState(kept);
  const count = grown.what === what ? grown.count : STEP;
  useEffect(() => {
    kept = grown;
  }, [grown]);

  const mixed = cards.some(({ pro }) => pro) && cards.some(({ pro }) => !pro);
  const noun = `${kind}s`;
  return (
    /* The same cards come in another order, and the browser would follow one of them away from the top. */
    <div ref={top} className="mt-8 scroll-mt-[-3.5rem] [overflow-anchor:none] sm:mt-12">
      <FilterRow
        stays
        before={
          <FilterMenu
            label={kind === "screen" ? "Kind of screen" : "Product"}
            picked={at ?? "all"}
            choices={[{ id: "all", label: `All ${noun}`, href: `/${noun}` }, ...groups.filter((one) => one.id === at || show === "all" || one.pro === (show === "pro"))]}
          />
        }
        show={fresh && { label: "Show", picked: onNew ? "new" : "all", choices: TABS.map((one) => ({ ...one, href: one.id === "all" ? `/${noun}` : `/${noun}?tab=new` })), onPick: (tab) => pick({ tab, ...(tab === "new" && { q: "" }) }) }}
        /* Links, so one works before the page has started too. A second press shows both again. */
        also={mixed ? { label: "Price", picked: show, choices: SHOW.map((one) => ({ ...one, href: one.id === show ? `/${noun}` : `/${noun}?show=${one.id}` })), onPick: (id) => pick({ show: id === show ? "all" : id }) } : undefined}
        after={<FilterMenu label="Sort" align="end" picked={sort} choices={SORT} onPick={(sort) => pick({ sort })} />}
        phone={
          <FilterButton
            groups={[
              ...(mixed ? [{ label: "Price", picked: show, usual: "all", choices: [{ id: "all", label: "All" }, ...SHOW], onPick: (show: string) => pick({ show }) }] : []),
              { label: "Sort", picked: sort, usual: "latest", choices: SORT, onPick: (sort) => pick({ sort }) },
            ]}
          />
        }
      />
      <section aria-label={query ? `Matches for ${query}` : `Every ${kind}`} className={cn(GUTTER, "pt-4")}>
        <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-ink-2", query && "mb-5 min-h-9")}>
          {query && (
            <button
              type="button"
              onClick={() => writeListQuery("")}
              aria-label={`Clear “${query}” and show every ${kind}`}
              className="inline-flex h-9 max-w-full items-center gap-2 rounded-pill bg-fill pr-3 pl-4 text-ink transition-colors hover:bg-hover focus-ring"
            >
              <span className="truncate">{query}</span>
              <XIcon className="size-3.5 shrink-0 text-ink-2" />
            </button>
          )}
          <p role="status" className={cn("tabular-nums", !query && "sr-only")}>
            {(!query || entries) && `${listed.length} ${listed.length === 1 ? kind : noun}`}
          </p>
        </div>
        {listed.length > 0 ? (
          <>
            <ul role="list" className={PICTURES}>
              {listed.slice(0, count).map((card, n) => (
                <LibraryCardItem key={card.href} card={card} eager={!query && n < 3} tryIt />
              ))}
            </ul>
            {listed.length > STEP && (
              <MoreOnScroll
                key={what}
                shown={Math.min(count, listed.length)}
                total={listed.length}
                /* They came with the page. */
                ready
                onWant={() => {}}
                onMore={() => setGrown({ what, count: count + STEP })}
                grid={PICTURES}
                /* As many as the widest row has. */
                skeletons={cardPlaceholders(kind === "block", 4)}
                className="mt-7 sm:mt-9"
              />
            )}
          </>
        ) : (
          <p className="flex min-h-40 items-start gap-3 text-[15.5px] text-ink-2">
            {!query || entries ? (
              all.length ? (
                <>
                  {all.length === 1 ? `One ${kind} fits, but the filter leaves it out.` : `${all.length} ${noun} fit, but the filter leaves them out.`}
                  <Button size="sm" variant="secondary" onClick={() => pick({ show: "all" })}>
                    Show {all.length === 1 ? "it" : "them"}
                  </Button>
                </>
              ) : (
                `No ${kind} here fits. Try a word for what it does.`
              )
            ) : failed ? (
              <>
                The list did not load.
                <Button size="sm" variant="secondary" onClick={want}>
                  Try again
                </Button>
              </>
            ) : (
              "Searching"
            )}
          </p>
        )}
      </section>
    </div>
  );
}
