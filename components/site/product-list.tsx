"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { FilterRow } from "./filter-row";
import { Showcase, type ShowcaseItem } from "./showcase";

const SORTS = [
  { id: "picks", label: "Our picks" },
  { id: "screens", label: "Most screens" },
  { id: "name", label: "A to Z" },
] as const;
type Sort = (typeof SORTS)[number]["id"];

export type ListedProduct = ShowcaseItem & { screens: number; kinds: string[] };

/** Follows ?for= and ?sort= in the address, so a link and the Back button bring the same list. */
function FromAddress({ onRead }: { onRead: (kind: string | null, sort: string | null) => void }) {
  const params = useSearchParams();
  const kind = params.get("for");
  const sort = params.get("sort");
  // eslint-disable-next-line react-hooks/exhaustive-deps -- `onRead` is new each time, and only the address matters
  useEffect(() => onRead(kind, sort), [kind, sort]);
  return null;
}

/** The products with the row that narrows and sorts them. They come in our own order. */
export function ProductList({ products, kinds, children }: { products: ListedProduct[]; kinds: readonly { id: string; label: string }[]; children: React.ReactNode }) {
  const [kind, setKind] = useState("all");
  const [sort, setSort] = useState<Sort>("picks");

  function pick(key: "for" | "sort", value: string, first: string) {
    const url = new URL(window.location.href);
    if (value === first) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
    /* Not a step for the Back button. */
    window.history.replaceState(null, "", url);
  }

  const shown = products.filter((product) => kind === "all" || product.kinds.includes(kind));
  if (sort === "screens") shown.sort((a, b) => b.screens - a.screens);
  if (sort === "name") shown.sort((a, b) => a.title.localeCompare(b.title));

  return (
    <>
      <Suspense>
        <FromAddress
          onRead={(asked, order) => {
            setKind(kinds.find(({ id }) => id === asked)?.id ?? "all");
            setSort(SORTS.find(({ id }) => id === order)?.id ?? "picks");
          }}
        />
      </Suspense>
      <FilterRow
        show={{
          label: "Show",
          choices: [{ id: "all", label: "All" }, ...kinds],
          picked: kind,
          onPick: (id) => {
            setKind(id);
            pick("for", id, "all");
          },
        }}
        also={{
          label: "Sort",
          choices: SORTS,
          picked: sort,
          onPick: (id) => {
            setSort(id);
            pick("sort", id, "picks");
          },
        }}
      />
      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "app" : "apps"}
      </p>
      <div className="mt-5 sm:mt-6">
        <Showcase products={sort === "screens" ? shown.map((product) => ({ ...product, note: `${product.screens} screens` })) : shown}>{children}</Showcase>
      </div>
    </>
  );
}
