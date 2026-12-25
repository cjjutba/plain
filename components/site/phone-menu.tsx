"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ACCOUNTS_ON } from "@/lib/accounts";
import { cn } from "@/lib/utils";

import { ModePair } from "./look";

type Page = { href: string; label: string; count?: number; badge?: React.ReactNode; /** The page you are on. */ on: boolean };

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** What Plain has, with how many of each. */
  library: Page[];
  pages: Page[];
  /** The pages of the section you are in. The library above them then takes two columns. */
  children?: React.ReactNode;
};

function Pages({ pages, className, ...props }: { pages: Page[]; className?: string; "aria-labelledby"?: string }) {
  return (
    <ul className={cn("grid gap-0.5", className)} {...props}>
      {pages.map((p) => (
        <li key={p.href}>
          <Link
            href={p.href}
            aria-current={p.on ? "page" : undefined}
            className={cn(
              "flex h-10 items-center gap-2 rounded-lg px-3 text-[15px] text-ink-2 hover:bg-hover hover:text-ink focus-ring",
              p.on && "bg-raised text-ink shadow-raised",
            )}
          >
            {p.label} {p.count !== undefined && <span className="text-[13px] text-ink-3 tabular-nums">{p.count}</span>}
            {p.badge}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The menu on a small screen. nav.tsx loads it when it is needed. */
export function PhoneMenu({ open, onOpenChange, library, pages, children }: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        className="gap-0 overflow-y-auto p-0 outline-none"
        /* Focus the panel, not whichever link happens to mount first, so the menu opens at the top. */
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (e.currentTarget as HTMLElement).focus();
        }}
      >
        <SheetHeader className="border-b border-line px-5 py-[18px]">
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription className="sr-only">Pages on this site.</SheetDescription>
        </SheetHeader>
        {/* Any link in the menu closes it, and so does a button that opens something else. */}
        <div
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a, [data-closes-menu]")) onOpenChange(false);
          }}
        >
          <div className="p-3">
            <h3 id="menu-library" className="px-3 pt-1 pb-1.5 text-[13px] text-ink-3">
              Library
            </h3>
            <Pages pages={library} aria-labelledby="menu-library" className={cn(children && "grid-cols-2")} />
          </div>
          <Pages pages={pages} className={cn("border-t border-line p-3", children && "grid-cols-3")} />
          {children}
          {ACCOUNTS_ON && (
            <div className="flex items-center justify-between border-t border-line px-5 py-4 text-[15px] text-ink-2 min-[401px]:hidden">
              Look
              <ModePair />
            </div>
          )}
          <div className="border-t border-line p-4 sm:hidden">
            <Button asChild size="lg" className="w-full">
              <Link href="/docs/installation">Get started</Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
