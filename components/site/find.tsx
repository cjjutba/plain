"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { FrameCard } from "@/components/docs/frame-card";
import { ProCard } from "@/components/docs/pro-card";
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { ProBadge } from "@/components/site/pro-badge";
import { Button } from "@/components/ui/button";
import { SearchField } from "@/components/ui/search-field";
import { find } from "@/lib/find";
import type { Entry, Kind } from "@/lib/library";
import { useLibrary } from "@/lib/use-library";
import { cn } from "@/lib/utils";

const KINDS: { id: Kind; label: string }[] = [
  { id: "product", label: "Products" },
  { id: "set", label: "Sets of screens" },
  { id: "flow", label: "Flows" },
  { id: "screen", label: "Screens" },
  { id: "block", label: "Blocks" },
  { id: "component", label: "Components" },
];
const IDEAS = ["onboarding", "sign in", "checkout", "chat", "team", "calendar"];
/** Cards at a time. A free one is a live window, so a long list would run too many. */
const PAGE = 12;

function Result({ entry }: { entry: Entry }) {
  const from = [entry.from, entry.kind === "flow" && "Flow"].filter(Boolean).join(", ");
  if (entry.pictures) return <ProCard href={entry.href} title={entry.title} description={entry.text} from={from} pictures={entry.pictures} mode={entry.mode} part={entry.kind === "block" || entry.kind === "component"} />;
  if (entry.frame) return <FrameCard href={entry.href} name={entry.frame.name} title={entry.title} label={from} description={entry.text} width={entry.frame.width} mode={entry.mode} />;
  return (
    <Link href={entry.href} className="group flex items-center gap-3 self-start rounded-card border border-line bg-surface px-4 py-3.5 shadow-card transition-colors hover:border-line-strong hover:bg-hover focus-ring">
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline gap-2 text-[14.5px] font-medium">
          {entry.title}
          {entry.pro ? <ProBadge /> : <span className="text-[12.5px] font-normal text-ink-2">{from}</span>}
        </span>
        <span className="mt-0.5 block truncate text-[13px] text-ink-2">{entry.text}</span>
      </span>
      <ArrowUpRightIcon className="size-4 shrink-0 text-ink-3 group-hover:text-ink" />
    </Link>
  );
}

/**
 * A search over every product and every piece of one, with a picture of each.
 * With nothing typed it shows `children`. What is typed is in the address, so
 * a search can be linked and the Back button keeps it.
 */
export function Find({ children }: { children: React.ReactNode }) {
  const { entries, failed, want } = useLibrary();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [kind, setKind] = useState<Kind | "all">("all");
  const [shown, setShown] = useState(PAGE);
  const late = useDeferredValue(query);
  const field = useRef<HTMLInputElement>(null);
  const cards = useRef<HTMLDivElement>(null);

  const change = (next: string) => {
    setQuery(next);
    setShown(PAGE);
    setKind("all");
  };

  /* Someone came here with a link that has words in it, or went back to one. */
  const asked = params.get("q") ?? "";
  const [seen, setSeen] = useState(asked);
  const [wrote, setWrote] = useState<string>();
  if (seen !== asked) {
    setSeen(asked);
    /* What the field wrote there itself comes back a moment later, when someone may have typed on. */
    if (asked !== wrote && asked !== query.trim()) change(asked);
    if (asked !== wrote) setWrote(undefined);
  }
  useEffect(() => {
    const words = query.trim();
    if (words === (new URLSearchParams(location.search).get("q") ?? "")) return;
    const timer = window.setTimeout(() => {
      setWrote(words);
      window.history.replaceState(null, "", words ? `?q=${encodeURIComponent(words)}` : location.pathname);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  /* The list comes with the first word, or with the words in the address. */
  const typed = query.trim() !== "";
  useEffect(() => {
    if (typed) want();
  }, [typed, want]);

  const found = useMemo(() => find(entries ?? [], late), [entries, late]);
  const list = kind === "all" ? found : found.filter((entry) => entry.kind === kind);
  const searching = late.trim() !== "";

  return (
    <div>
      <div className="px-5 sm:px-10 lg:px-14">
        <search>
          <SearchField ref={field} onFocus={want} value={query} onValueChange={change} placeholder="Search for a flow, a screen or a part" aria-label="Search products" className="h-12 max-w-[560px] rounded-full px-4 text-[15px]" />
        </search>
        <div className="mt-3 flex min-h-8 flex-wrap items-center gap-1.5">
          {searching ? (
            found.length > 0 && (
              <div role="group" aria-label="Show" className="flex flex-wrap gap-1.5">
              {[{ id: "all" as const, label: "All" }, ...KINDS].map((one) => {
                const count = one.id === "all" ? found.length : found.filter((entry) => entry.kind === one.id).length;
                if (!count && one.id !== "all") return null;
                return (
                  <button
                    key={one.id}
                    type="button"
                    aria-pressed={kind === one.id}
                    onClick={() => {
                      setKind(one.id);
                      setShown(PAGE);
                    }}
                    className={cn("inline-flex h-8 items-center gap-2 rounded-pill bg-fill px-3.5 text-[13.5px] text-ink-2 transition-colors hover:text-ink focus-ring", kind === one.id && "bg-ink text-page hover:text-page")}
                  >
                    {one.label}
                    <span className="font-mono text-[11.5px] tabular-nums">{count}</span>
                  </button>
                );
              })}
              </div>
            )
          ) : (
            <>
              <span className="mr-1 text-[13.5px] text-ink-2">Try</span>
              {IDEAS.map((idea) => (
                <button
                  key={idea}
                  type="button"
                  onClick={() => {
                    change(idea);
                    field.current?.focus();
                  }}
                  className="h-8 rounded-pill bg-fill px-3.5 text-[13.5px] text-ink-2 transition-colors hover:text-ink focus-ring"
                >
                  {idea}
                </button>
              ))}
            </>
          )}
        </div>
        <p role="status" className="sr-only">
          {searching && entries && `${list.length} ${list.length === 1 ? "result" : "results"}`}
        </p>
      </div>

      {searching ? (
        <section aria-label="Results" className="px-5 pt-8 pb-20 sm:px-10 lg:px-14">
          {list.length ? (
            <>
              <div ref={cards} className="grid gap-4 md:grid-cols-2">
                {list.slice(0, shown).map((entry) => (
                  <Result key={entry.href} entry={entry} />
                ))}
              </div>
              {list.length > shown && (
                <div className="mt-8 flex justify-center">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => {
                      flushSync(() => setShown(shown + PAGE));
                      /* The button can go away, so the keys go on from the first new card. */
                      const card = cards.current?.children[shown];
                      (card?.matches("a") ? (card as HTMLElement) : card?.querySelector<HTMLElement>("a"))?.focus();
                    }}
                  >
                    Show {Math.min(PAGE, list.length - shown)} more
                  </Button>
                </div>
              )}
            </>
          ) : failed ? (
            <div role="alert" className="flex flex-wrap items-center gap-3 text-[15.5px] text-ink-2">
              The list did not load.
              <Button
                variant="outline"
                onClick={() => {
                  want();
                  field.current?.focus();
                }}
              >
                Try again
              </Button>
            </div>
          ) : !entries ? (
            <p className="text-[15.5px] text-ink-2">Searching</p>
          ) : (
            <p className="text-[15.5px] text-ink-2">Nothing here is called that. Try a word for what it does, such as billing or sign up.</p>
          )}
        </section>
      ) : (
        children
      )}
    </div>
  );
}
