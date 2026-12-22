"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { MenuIcon } from "@/components/icons/menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { NavIndex } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { FRAME } from "./frame";
import { ModePair } from "./look";
import { Search } from "./search";

type Page = { href: string; label: string; /** Another section that counts as this page. */ also?: string };

export const PAGES: Page[] = [
  { href: "/components", label: "Components" },
  { href: "/blocks", label: "Blocks" },
  { href: "/screens", label: "Screens" },
  { href: "/icons", label: "Icons" },
  { href: "/showcase", label: "Showcase" },
  { href: "/pro", label: "Pro" },
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs", also: "/design-system" },
];

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2 rounded-md text-[16px] font-semibold tracking-[-0.015em] outline-none focus-visible:ring-2 focus-visible:ring-brand">
      <span aria-hidden className="grid size-5 place-items-center rounded-[6px] bg-ink">
        <span className="size-2 rounded-[2px] bg-page" />
      </span>
      Plain
    </Link>
  );
}

const under = (path: string, href: string) => path === href || path.startsWith(`${href}/`);
const isOn = (path: string, page: Page) => under(path, page.href) || (page.also !== undefined && under(path, page.also));

/*
 * The raised pill behind the current link. It is one element, placed from
 * the link's own place inside the bar, so it slides when the page changes
 * and stays still for everything else: scrolling, a new mode, a menu opening.
 * Until it has been measured, the link carries the same look itself.
 */
function usePill(path: string) {
  const ref = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    /* Runs once on observe, and again when a font load or a resize moves the links. */
    const watch = new ResizeObserver(() => {
      const on = nav.querySelector<HTMLElement>('[aria-current="page"]');
      if (!on) return setPill(null);
      /* Measured against the bar itself, so page scroll never enters into it. */
      const a = on.getBoundingClientRect();
      setPill({ left: a.left - nav.getBoundingClientRect().left, width: a.width });
    });
    watch.observe(nav);
    return () => watch.disconnect();
  }, [path]);

  return [ref, pill] as const;
}

type NavProps = {
  index: NavIndex;
  /** Full width with a search field, for the docs and components pages. */
  wide?: boolean;
  /** Extra navigation for the phone menu, under the page links. */
  menu?: React.ReactNode;
};

function Bar({ path, index, wide = false, menu }: NavProps & { path: string }) {
  const [open, setOpen] = useState(false);
  const [links, pill] = usePill(path);
  return (
    <header className={cn("sticky top-0 z-40 bg-page/80 backdrop-blur-md", wide && "border-b border-line")}>
      {/* Three columns from lg up, so the links sit in the middle whatever is on either side. */}
      <div
        className={cn(
          "flex h-16 items-center gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
          wide ? "px-4 sm:px-6" : cn(FRAME, "px-5 sm:px-10 lg:px-14"),
        )}
      >
        <Logo />
        <nav ref={links} aria-label="Main" className="relative hidden items-center gap-0.5 rounded-pill bg-fill p-1 lg:flex">
          {pill && (
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-1 left-0 rounded-pill bg-nav-on shadow-nav transition-[translate,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ translate: `${pill.left}px 0`, width: pill.width }}
            />
          )}
          {PAGES.map((p) => {
            const on = isOn(path, p);
            return (
              <Link
                key={p.href}
                href={p.href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "relative rounded-pill px-2 py-1.5 text-[13.5px] xl:px-2.5 2xl:px-3 text-ink-2 transition-colors outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-brand",
                  on && "text-ink",
                  on && !pill && "bg-nav-on shadow-nav",
                )}
              >
                {p.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex min-w-0 items-center justify-end gap-2 lg:ml-0">
          <Search index={index} field={wide} />
          <ModePair />
          <Button asChild className={cn("hidden sm:inline-flex", !wide && "lg:hidden xl:inline-flex")}>
            <Link href="/docs/installation">Get started</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="secondary" size="icon" className="lg:hidden" aria-label="Menu">
                <MenuIcon />
              </Button>
            </SheetTrigger>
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
              {/* Any link in the menu closes it. */}
              <div
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("a")) setOpen(false);
                }}
              >
                <ul className="grid gap-0.5 p-3">
                  {PAGES.map((p) => {
                    const on = isOn(path, p);
                    return (
                      <li key={p.href}>
                        <Link
                          href={p.href}
                          aria-current={on ? "page" : undefined}
                          className={cn(
                            "flex h-10 items-center rounded-lg px-3 text-[15px] text-ink-2 outline-none hover:bg-hover hover:text-ink focus-visible:ring-2 focus-visible:ring-brand",
                            on && "bg-nav-on text-ink shadow-nav",
                          )}
                        >
                          {p.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                {menu && <div className="border-t border-line">{menu}</div>}
                <div className="border-t border-line p-4 sm:hidden">
                  <Button asChild size="lg" className="w-full">
                    <Link href="/docs/installation">Get started</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function Live(props: NavProps) {
  return <Bar {...props} path={usePathname()} />;
}

/*
 * The path is only known per request on pages with a [name] in the URL, so
 * the bar first renders with no link marked and fills that in when it can.
 */
export function Nav(props: NavProps) {
  return (
    <Suspense fallback={<Bar {...props} path="" />}>
      <Live {...props} />
    </Suspense>
  );
}
