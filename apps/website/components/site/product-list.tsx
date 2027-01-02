"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { WHOLE_PAGES } from "@/lib/ahead";
import type { Pictures } from "@/lib/pro";
import type { ProductLogo } from "@/lib/product-logos";
import { cn } from "@/lib/utils";

import { CollectionBar } from "./collection-bar";
import { FilmOf, PauseFilms, useFilmChoice } from "./film-of";
import { GALLERY, GUTTER } from "./frame";
import { LogoTile } from "./logo-tile";
import { NewBadge } from "./new-badge";
import { PagePicture } from "./page-picture";
import { ProBadge } from "./pro-badge";

const SORTS = [
  { id: "picks", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "screens", label: "Most screens" },
  { id: "name", label: "A to Z" },
] as const;
type Sort = (typeof SORTS)[number]["id"];

export type ListedProduct = {
  href: string;
  title: string;
  logo: ProductLogo;
  pictures: Pictures;
  /** The film of it (lib/films.ts). */
  film?: string;
  pro: boolean;
  screens: number;
  /** What it does, in a few words. */
  line: string;
  kinds: string[];
  added: string;
  /** It is new until then (lib/new.ts). */
  newUntil?: number;
};

const ORDERS: Record<Exclude<Sort, "picks">, (a: ListedProduct, b: ListedProduct) => number> = {
  newest: (a, b) => Date.parse(b.added) - Date.parse(a.added),
  screens: (a, b) => b.screens - a.screens,
  name: (a, b) => a.title.localeCompare(b.title),
};

type Asked = { kind: string; sort: Sort };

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
export function ProductList({ products, kinds }: { products: ListedProduct[]; kinds: readonly { id: string; label: string }[] }) {
  const [{ kind, sort }, setAsked] = useState<Asked>({ kind: "all", sort: "picks" });

  const videos = useFilmChoice();
  const films = products.some(({ film }) => film);

  function pick(change: Partial<Asked>) {
    const next = { kind, sort, ...change };
    setAsked(next);
    const url = new URL(window.location.href);
    for (const [key, value] of [["for", next.kind !== "all" && next.kind], ["sort", next.sort !== "picks" && next.sort]] as const) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    /* Not a step for the Back button. */
    window.history.replaceState(null, "", url);
  }

  const shown = products.filter((product) => kind === "all" || product.kinds.includes(kind));
  if (sort !== "picks") shown.sort(ORDERS[sort]);

  return (
    <>
      <Suspense>
        <FromAddress onRead={(kind, sort) => setAsked({ kind: kinds.find(({ id }) => id === kind)?.id ?? "all", sort: SORTS.find(({ id }) => id === sort)?.id ?? "picks" })} />
      </Suspense>
      <CollectionBar
        category={{ label: "Category", picked: kind, choices: [{ id: "all", label: "All categories" }, ...kinds], onPick: (kind) => pick({ kind }) }}
        filters={[{ label: "Sort", picked: sort, usual: "picks", choices: SORTS, onPick: (sort) => pick({ sort: sort as Sort }) }]}
        onPhone={films ? videos : undefined}
        end={films && <PauseFilms />}
      />
      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "app" : "apps"}
      </p>
      <div className={cn(GUTTER, "@container pt-4")}>
        <ul className={GALLERY}>
          {shown.map((product, n) => (
            <Card key={product.href} product={product} eager={n === 0} />
          ))}
        </ul>
      </div>
    </>
  );
}

/** The whole card is one link. The picture is most of it, and it does not move. */
function Card({ product: { href, title, logo, pictures, film, pro, line, screens, newUntil }, eager }: { product: ListedProduct; eager: boolean }) {
  return (
    <li className="min-w-0">
      <Link href={href} prefetch={WHOLE_PAGES ? false : undefined} className="group/card relative block rounded-xl focus-ring sm:rounded-card">
        <span data-item-box className="block rounded-xl sm:rounded-card">
          <PagePicture pictures={pictures} film={film} Film={FilmOf} sizes="(min-width: 1440px) 453px, (min-width: 1200px) 32vw, 46vw" eager={eager} className="group-active/card:opacity-85" />
        </span>
        <span className="mt-3 flex items-start gap-2.5">
          <LogoTile logo={logo} className="size-8 shrink-0 max-sm:size-6" />
          <span className="min-w-0 flex-1">
            <span className="flex min-w-0 flex-wrap items-center gap-x-2 text-[13.5px] max-sm:flex-col max-sm:items-start max-sm:gap-y-0.5 leading-5 font-medium sm:text-[15px]">
              <span data-title className="max-sm:line-clamp-2 sm:truncate">{title}</span>
              {pro && <ProBadge small />}
              <span className="ms-auto text-[12.5px] font-normal text-ink-2 tabular-nums max-md:hidden">{screens} screens</span>
            </span>
            <span className="mt-0.5 block truncate text-[13px] leading-5 text-ink-2 max-sm:hidden">{line}</span>
          </span>
        </span>
        <NewBadge onPicture until={newUntil} className="absolute end-2 top-2" />
      </Link>
    </li>
  );
}
