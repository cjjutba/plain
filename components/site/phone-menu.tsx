"use client";

import Link from "next/link";
import { Dialog } from "radix-ui";

import { XIcon } from "@/components/icons/x";
import { Button } from "@/components/ui/button";
import { ACCOUNTS_ON } from "@/lib/accounts";
import { cn } from "@/lib/utils";

import { useCloseOnLeave } from "./leave";
import { PlainMark } from "@/components/blocks/plain-mark";
import { ThemeSeg } from "./look";
import { BAR, type LibraryPage, type NavPage } from "./main-nav";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Where the button that opens it is, from the top and from the right of the page. The menu grows out of it. */
  from: { top: number; right: number };
  /** The button gets the focus back. */
  button: React.RefObject<HTMLButtonElement | null>;
  library: (LibraryPage & NavPage)[];
  pages: NavPage[];
  /** The pages of the section you are in. The library above them is then a short list without drawings. */
  children?: React.ReactNode;
};

/** The space between the edge of the menu and its close button, which lies on the button that opened it. */
const GAP = 6;

/** The menu on a small screen. nav.tsx loads it when it is needed. */
export function PhoneMenu({ open, onOpenChange, from, button, library, pages, children }: Props) {
  useCloseOnLeave(open, onOpenChange);
  const top = from.top - GAP;
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay ease-plain data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-(--motion-slow) data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-(--motion-slow)" />
        <Dialog.Content
          aria-describedby={undefined}
          className={cn(BAR, "phone-menu fixed z-50 overflow-y-auto overscroll-contain rounded-3xl text-ink outline-none max-sm:left-2 sm:w-[400px]")}
          style={{ top, right: from.right - GAP, maxHeight: `calc(100dvh - ${top + 8}px)` }}
          /* Focus the panel, not whichever link happens to mount first, so the menu opens at the top. */
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            (e.currentTarget as HTMLElement).focus();
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            button.current?.focus();
          }}
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          {/* Any link in the menu closes it, and so does a button that opens something else. */}
          <div
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a, [data-closes-menu]")) onOpenChange(false);
            }}
          >
            <div className="flex h-[46px] items-center pt-px pl-4">
              <Link href="/" className="flex items-center gap-2 rounded-md text-[16px] font-semibold tracking-[-0.015em] focus-ring">
                <PlainMark className="size-[22px]" />
                Plain
              </Link>
            </div>
            <ul aria-label="Library" data-phone className={cn("grid gap-0.5 p-2", children && "grid-cols-2")}>
              {library.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    aria-current={p.on ? "page" : undefined}
                    className={cn(
                      "group/tile flex items-center rounded-2xl text-[15px] transition-colors hover:bg-hover focus-ring-inset",
                      children ? "h-10 gap-2 px-3" : "h-16 gap-4 pr-4 pl-2.5",
                      p.on && "bg-fill",
                    )}
                  >
                    {!children && p.art}
                    <span className="font-medium text-ink">{p.label}</span> {p.badge}{" "}
                    <span className={cn("text-[13px] text-ink-2 tabular-nums", !children && "ms-auto text-[14px]")}>{p.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className={cn("grid grid-cols-3 gap-0.5 px-2 pb-2", !children && "mx-2 border-t border-line px-0 pt-2")}>
              {pages.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    aria-current={p.on ? "page" : undefined}
                    className={cn("flex h-11 items-center justify-center rounded-2xl text-[15px] text-ink-2 transition-colors hover:bg-hover hover:text-ink focus-ring-inset", p.on && "bg-fill text-ink")}
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
            {children && <div className="border-t border-line">{children}</div>}
            {ACCOUNTS_ON && (
              <div className="flex items-center justify-between border-t border-line px-5 py-4 text-[15px] text-ink-2 min-[360px]:hidden">
                Theme
                <ThemeSeg />
              </div>
            )}
            <div className="p-2 pt-0 sm:hidden">
              <Button asChild size="lg" className="h-12 w-full">
                <Link href="/docs/installation">Get started</Link>
              </Button>
            </div>
          </div>
          <Dialog.Close asChild>
            <Button variant="ghost" size="icon" className="absolute size-9" style={{ top: GAP - 1, right: GAP - 1 }} aria-label="Close">
              <XIcon />
            </Button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
