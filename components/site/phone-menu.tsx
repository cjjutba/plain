"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ACCOUNTS_ON } from "@/lib/accounts";
import { cn } from "@/lib/utils";

import { useCloseOnLeave } from "./leave";
import { ModePair } from "./look";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pages: { href: string; label: string; /** The page you are on. */ on: boolean }[];
  /** The pages of the section you are in. The page links above them then take two columns. */
  children?: React.ReactNode;
};

/** The menu on a small screen. nav.tsx loads it when it is needed. */
export function PhoneMenu({ open, onOpenChange, pages, children }: Props) {
  useCloseOnLeave(open, onOpenChange);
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
          <ul className={cn("grid gap-0.5 p-3", children && "grid-cols-2")}>
            {pages.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  aria-current={p.on ? "page" : undefined}
                  className={cn(
                    "flex h-10 items-center rounded-lg px-3 text-[15px] text-ink-2 hover:bg-hover hover:text-ink focus-ring",
                    p.on && "bg-raised text-ink shadow-raised",
                  )}
                >
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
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
