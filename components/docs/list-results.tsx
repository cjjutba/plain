"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";

import { XIcon } from "@/components/icons/x";
import { Button } from "@/components/ui/button";
import { find } from "@/lib/find";
import { isOnList, isShown } from "@/lib/list-match";
import { setListPage, writeListQuery, type ListPage } from "@/lib/list-query";
import { useLibrary } from "@/lib/use-library";
import { cn } from "@/lib/utils";

import { FrameCard } from "./frame-card";
import { GRID } from "./overview-classes";
import { ProCard } from "./pro-card";

/**
 * The part of a list page the search can filter. While the address has ?q=, it
 * shows a card for each match in place of what the page starts with.
 */
export function ListResults({ children, ...list }: ListPage & { children: React.ReactNode }) {
  return (
    <Suspense fallback={children}>
      <Results {...list}>{children}</Results>
    </Suspense>
  );
}

function Results({ kind, group, children }: ListPage & { children: React.ReactNode }) {
  const params = useSearchParams();
  const query = (params.get("q") ?? "").trim();
  const show = params.get("show");
  const { entries, failed, want } = useLibrary();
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
  const all = useMemo(() => {
    if (!entries || !query) return [];
    return find(entries, query).hits.map((hit) => hit.entry).filter((entry) => isOnList({ kind, group }, entry));
  }, [entries, query, kind, group]);

  if (!query) return children;
  const found = all.filter((entry) => isShown(entry, show));
  const noun = found.length === 1 ? kind : `${kind}s`;
  return (
    <section aria-label={`Matches for ${query}`} className="mt-9 max-lg:mt-6">
      <div className="flex min-h-9 flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-ink-2">
        <button
          type="button"
          onClick={() => writeListQuery("")}
          aria-label={`Clear “${query}” and show every ${kind}`}
          className="inline-flex h-9 max-w-full items-center gap-2 rounded-pill bg-fill pr-3 pl-4 text-ink transition-colors hover:bg-hover focus-ring"
        >
          <span className="truncate">{query}</span>
          <XIcon className="size-3.5 shrink-0 text-ink-2" />
        </button>
        {entries && (
          <p>
            <span className="tabular-nums">{found.length}</span> {noun}
          </p>
        )}
      </div>
      {found.length > 0 ? (
        <div className={cn("mt-4", GRID)}>
          {found.map((entry) => (
            <div key={entry.href} className="grid">
              {entry.pro ? (
                <ProCard href={entry.href} title={entry.title} description={entry.text} pictures={entry.pictures ?? {}} mode={entry.mode} part={kind === "block"} />
              ) : (
                <FrameCard href={entry.href} title={entry.title} description={entry.text} pictures={entry.pictures ?? {}} mode={entry.mode} />
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-6 flex items-center gap-3 text-[15.5px] text-ink-2">
          {entries ? (
            all.length ? (
              `${all.length === 1 ? `One ${kind} fits` : `${all.length} ${kind}s fit`}, but the filter leaves ${all.length === 1 ? "it" : "them"} out. Press All to see ${all.length === 1 ? "it" : "them"}.`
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
  );
}
