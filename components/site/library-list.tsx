"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";

import { XIcon } from "@/components/icons/x";
import { Button } from "@/components/ui/button";
import { find } from "@/lib/find";
import type { LibraryCard } from "@/lib/latest";
import { isOnList } from "@/lib/list-match";
import { setListPage, writeListQuery, type ListPage } from "@/lib/list-query";
import { useLibrary } from "@/lib/use-library";
import { cn } from "@/lib/utils";

import { FilterRow } from "./filter-row";
import { GUTTER, PICTURES } from "./frame";
import { LibraryCardItem } from "./library-card";

type Tab = { id: string; label: string; href: string; pro: boolean };
type ListProps = ListPage & {
  /** Every card of the page, the newest first. */
  cards: LibraryCard[];
  /** The groups, each with a page of its own. */
  tabs: Tab[];
  /** The group whose page this is. Left out, it is the page with all of them. */
  at?: string;
};
type Asked = { query: string; show: "all" | "free" | "pro"; sort: "latest" | "name" };

const SHOW = [
  { id: "all", label: "All" },
  { id: "free", label: "Free" },
  { id: "pro", label: "Pro" },
] as const;
const SORT = [
  { id: "latest", label: "Latest" },
  { id: "name", label: "A to Z" },
] as const;

/** What the address asks for: ?show=free, ?sort=name and the words of the search in ?q=. */
const read = (params: { get(name: string): string | null }): Asked => ({
  query: (params.get("q") ?? "").trim(),
  show: SHOW.find(({ id }) => id === params.get("show"))?.id ?? "all",
  sort: SORT.find(({ id }) => id === params.get("sort"))?.id ?? "latest",
});

/** The pictures of a page with every screen or block, and the row that narrows and sorts them. All it knows is in the address, so a link and the Back button bring the same list. */
export function LibraryList(props: ListProps) {
  return (
    <Suspense fallback={<List {...props} query="" show="all" sort="latest" />}>
      <Live {...props} />
    </Suspense>
  );
}

function Live(props: ListProps) {
  return <List {...props} {...read(useSearchParams())} />;
}

function List({ kind, group, cards, tabs, at, query, show, sort }: ListProps & Asked) {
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
  const listed = all.filter((card) => show === "all" || card.pro === (show === "pro"));
  if (sort === "name") listed.sort((a, b) => a.title.localeCompare(b.title));

  function pick(key: "show" | "sort", value: string, first: string) {
    const url = new URL(window.location.href);
    if (value === first) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
    /* Not a step for the Back button. */
    window.history.replaceState(null, "", url);
    /* Someone far down the list would be somewhere else in the next one. */
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ behavior: "instant" });
  }

  const mixed = cards.some(({ pro }) => pro) && cards.some(({ pro }) => !pro);
  const noun = `${kind}s`;
  return (
    <div ref={top} className="mt-8 scroll-mt-16 sm:mt-12">
      <FilterRow
        stays
        show={{
          label: "Groups",
          picked: at ?? "all",
          choices: [{ id: "all", label: "All", href: `/${noun}` }, ...tabs.filter((tab) => tab.id === at || show === "all" || tab.pro === (show === "pro"))],
        }}
        /* Links, so one works before the page has started too. */
        also={mixed ? { label: "Price", picked: show, choices: SHOW.map((one) => ({ ...one, href: one.id === "all" ? `/${noun}` : `/${noun}?show=${one.id}` })), onPick: (id) => pick("show", id, "all") } : undefined}
        sort={{ label: "Sort", picked: sort, choices: SORT, onPick: (id) => pick("sort", id, "latest") }}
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
          <ul role="list" className={PICTURES}>
            {listed.map((card, n) => (
              <LibraryCardItem key={card.href} card={card} eager={!query && n < 3} tryIt />
            ))}
          </ul>
        ) : (
          <p className="flex min-h-40 items-start gap-3 text-[15.5px] text-ink-2">
            {!query || entries ? (
              all.length ? (
                `${all.length === 1 ? `One ${kind} fits` : `${all.length} ${noun} fit`}, but the filter leaves ${all.length === 1 ? "it" : "them"} out. Press All to see ${all.length === 1 ? "it" : "them"}.`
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
