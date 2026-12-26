"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { FilterButton } from "./filter-button";
import { FilterMenu } from "./filter-menu";
import { FilterRow } from "./filter-row";
import { useOpenedAt } from "./new-badge";
import { Showcase, type ShowcaseItem } from "./showcase";

const TABS = [
  { id: "all", label: "All" },
  { id: "new", label: "New" },
] as const;
type Tab = (typeof TABS)[number]["id"];

const SORTS = [
  { id: "picks", label: "Our picks" },
  { id: "newest", label: "Newest" },
  { id: "screens", label: "Most screens" },
  { id: "name", label: "A to Z" },
] as const;
type Sort = (typeof SORTS)[number]["id"];

/** The order a tab has until someone picks one. */
const FIRST: Record<Tab, Sort> = { all: "picks", new: "newest" };

export type ListedProduct = ShowcaseItem & { screens: number; kinds: string[]; added: string; /** It is new until then (lib/new.ts). */ newUntil?: number };

const newest = (a: ListedProduct, b: ListedProduct) => Date.parse(b.added) - Date.parse(a.added);
const ORDERS: Record<Exclude<Sort, "picks">, (a: ListedProduct, b: ListedProduct) => number> = {
  newest,
  screens: (a, b) => b.screens - a.screens,
  name: (a, b) => a.title.localeCompare(b.title),
};

type Asked = { kind: string; tab: Tab; /** Null is the order of the tab. */ sort: Sort | null };

/** Follows ?for=, ?show= and ?sort= in the address, so a link and the Back button bring the same list. */
function FromAddress({ onRead }: { onRead: (kind: string | null, tab: string | null, sort: string | null) => void }) {
  const params = useSearchParams();
  const kind = params.get("for");
  const tab = params.get("show");
  const sort = params.get("sort");
  // eslint-disable-next-line react-hooks/exhaustive-deps -- `onRead` is new each time, and only the address matters
  useEffect(() => onRead(kind, tab, sort), [kind, tab, sort]);
  return null;
}

/** The products with the row that narrows and sorts them. They come in our own order. */
export function ProductList({ products, kinds }: { products: ListedProduct[]; kinds: readonly { id: string; label: string }[] }) {
  const [asked, setAsked] = useState<Asked>({ kind: "all", tab: "all", sort: null });
  const now = useOpenedAt();
  const isNew = ({ newUntil }: ListedProduct) => newUntil !== undefined && now < newUntil;
  const ofKind = (kind: string) => products.filter((product) => kind === "all" || product.kinds.includes(kind));
  /* Without a new one of this kind there is no New tab, and a link to it brings all of them. */
  const tabOf = ({ kind, tab }: Asked): Tab => (ofKind(kind).some(isNew) ? tab : "all");
  const { kind } = asked;
  const tab = tabOf(asked);
  const tabs = tabOf({ ...asked, tab: "new" }) === "new" ? TABS : undefined;
  const sorts = products.some(isNew) ? SORTS : SORTS.filter(({ id }) => id !== "newest");
  const sort = sorts.find(({ id }) => id === asked.sort)?.id ?? FIRST[tab];

  function pick(change: Partial<Asked>) {
    const next = { ...asked, ...change };
    next.tab = tabOf(next);
    if (next.sort === FIRST[next.tab]) next.sort = null;
    setAsked(next);
    const url = new URL(window.location.href);
    for (const [key, value] of [["for", next.kind !== "all" && next.kind], ["show", next.tab !== "all" && next.tab], ["sort", next.sort]] as const) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    /* Not a step for the Back button. */
    window.history.replaceState(null, "", url);
  }

  const shown = ofKind(kind).filter((product) => tab === "all" || isNew(product));
  if (sort !== "picks") shown.sort(ORDERS[sort]);

  return (
    <>
      <Suspense>
        <FromAddress
          onRead={(kind, tab, sort) =>
            setAsked({
              kind: kinds.find(({ id }) => id === kind)?.id ?? "all",
              tab: TABS.find(({ id }) => id === tab)?.id ?? "all",
              sort: SORTS.find(({ id }) => id === sort)?.id ?? null,
            })
          }
        />
      </Suspense>
      <FilterRow
        before={<FilterMenu label="Kind of app" choices={[{ id: "all", label: "All kinds" }, ...kinds]} picked={kind} onPick={(kind) => pick({ kind })} />}
        show={tabs && { label: "Show", newUntil: Math.max(...ofKind(kind).map(({ newUntil = 0 }) => newUntil)), choices: tabs, picked: tab, onPick: (tab: Tab) => pick({ tab }) }}
        after={<FilterMenu label="Sort" align="end" choices={sorts} picked={sort} onPick={(sort) => pick({ sort })} />}
        phone={<FilterButton groups={[{ label: "Sort", choices: sorts, picked: sort, usual: FIRST[tab], onPick: (sort) => pick({ sort: sort as Sort }) }]} />}
      />
      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "app" : "apps"}
      </p>
      <div className="mt-5 sm:mt-6">
        <Showcase eager marksNew products={sort === "screens" ? shown.map((product) => ({ ...product, note: `${product.screens} screens` })) : shown} />
      </div>
    </>
  );
}
