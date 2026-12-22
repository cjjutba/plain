"use client";

import { useState } from "react";
import { motion } from "motion/react";

import { PreviewCard } from "@/components/docs/preview-card";
import type { NavIndex } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const MAX = 6;

/** Live components behind category chips. Six at a time, the rest are on /components. */
export function Shelf({ groups, featured }: { groups: NavIndex["groups"]; featured: string[] }) {
  const [tab, setTab] = useState("featured");
  const all = groups.flatMap((g) => g.items);
  const chips = [
    { id: "featured", label: "Featured", count: all.length },
    ...groups.map((g) => ({ id: g.id as string, label: g.label, count: g.items.length })),
  ];
  const shown =
    tab === "featured" ? featured.flatMap((n) => all.find((i) => i.name === n) ?? []) : (groups.find((g) => g.id === tab)?.items ?? []).slice(0, MAX);

  return (
    <div>
      <div role="group" aria-label="Category" className="flex flex-wrap gap-1.5">
        {chips.map((c) => {
          const on = tab === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setTab(c.id)}
              className={cn(
                "inline-flex h-8 items-center gap-2 rounded-pill bg-fill px-3.5 text-[13.5px] text-ink-2 transition-colors outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page",
                on && "bg-ink text-page hover:text-page",
              )}
            >
              {c.label}
              <span className={cn("font-mono text-[11.5px] tabular-nums", on ? "text-page/60" : "text-ink-3")}>{c.count}</span>
            </button>
          );
        })}
      </div>
      <motion.div
        key={tab}
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.05 } } }}
        className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {shown.map((c) => (
          <motion.div
            key={c.name}
            className="min-w-0"
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } } }}
          >
            <PreviewCard name={c.name} title={c.title} description={c.description} className="h-full" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
