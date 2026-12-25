"use client";

import { useState } from "react";
import Link from "next/link";

import { CheckIcon } from "@/components/icons/check";
import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

import { PILL } from "./filter-row";
import { useCloseOnLeave } from "./leave";
import { ProBadge } from "./pro-badge";

type Choice<T extends string> = { id: T; label: string; /** It has a page of its own, so it is a link. */ href?: string; /** All of it comes with Pro. */ pro?: boolean };

/** One choice from a list, as a pill in the row above the pictures. It goes in the `before` or the `after` of FilterRow. */
export function FilterMenu<T extends string>({ label, choices, picked, onPick, align }: { /** What it chooses, for screen readers. */ label: string; choices: readonly Choice<T>[]; picked: T; onPick?: (id: T) => void; align?: "start" | "end" }) {
  const [open, setOpen] = useState(false);
  useCloseOnLeave(open, setOpen);
  const now = choices.find(({ id }) => id === picked)?.label;
  return (
    <DropdownMenu modal={false} open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger aria-label={`${label}: ${now}`} className={cn(PILL, "group/menu gap-1 border border-line pe-2 sm:gap-1.5 sm:pe-2.5 text-ink hover:bg-fill data-[state=open]:bg-fill")}>
        {now}
        <ChevronDownIcon play="none" className="size-3.5 text-ink-2 transition-transform duration-200 group-data-[state=open]/menu:rotate-180 motion-reduce:transition-none" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="min-w-44">
        <DropdownMenuRadioGroup value={picked} onValueChange={(id) => onPick?.(id as T)}>
          {choices.map(({ id, label, href, pro }) =>
            href ? (
              <DropdownMenuItem key={id} asChild>
                <Link href={href} aria-current={id === picked ? "page" : undefined}>
                  {label}
                  {pro && <ProBadge small />}
                  {id === picked && <CheckIcon play="none" className="ms-auto text-ink!" />}
                </Link>
              </DropdownMenuItem>
            ) : (
              <DropdownMenuRadioItem key={id} value={id}>
                {label}
                {pro && <ProBadge small />}
              </DropdownMenuRadioItem>
            ),
          )}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
