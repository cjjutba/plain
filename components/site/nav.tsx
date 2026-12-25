"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { MenuIcon } from "@/components/icons/menu";
import { Button } from "@/components/ui/button";
import { ACCOUNTS_ON } from "@/lib/accounts";
import { addRecent } from "@/lib/recent";
import { cn } from "@/lib/utils";

import { NavAccount } from "./account/nav-account";
import { FRAME } from "./frame";
import { LibraryMenu, type LibraryPage } from "./library-menu";
import { Logo } from "./logo";
import { ModePair } from "./look";
import { useCallOff, useOnDemand } from "./on-demand";
import { Search } from "./search";

type Page = { href: string; label: string; /** Another section that counts as this page. */ also?: string };

const PAGES: Page[] = [
  { href: "/pro", label: "Pro" },
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs", also: "/design-system" },
];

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
      const on = nav.querySelector<HTMLElement>("[data-pill]");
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

const LINK = "relative rounded-pill px-3 py-1.5 text-[13.5px] text-ink-2 transition-colors hover:text-ink focus-ring";

type NavProps = {
  /** What Plain has, from library-pages.tsx. */
  library: LibraryPage[];
  /** Full width with a search field, for the docs and components pages. */
  wide?: boolean;
  /** The pages of the section you are in, for the phone menu. The library above them then takes two columns. */
  menu?: React.ReactNode;
};

/* The phone menu comes when someone reaches for it. A wide screen never needs it. */
const loadMenu = () => import("./phone-menu").then((m) => m.PhoneMenu);

function Bar({ path, library: kinds, wide = false, menu }: NavProps & { path: string }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [Menu, want] = useOnDemand(loadMenu, close);
  useCallOff(open && !Menu, close);
  const [links, pill] = usePill(path);
  const library = kinds.map((p) => ({ ...p, on: under(path, p.href) }));
  const look = (on: boolean) => cn(LINK, on && "text-ink", on && !pill && "bg-raised shadow-raised");
  /* The search shows what was opened last. */
  useEffect(() => addRecent(path), [path]);
  return (
    <header data-site-bar className={cn("sticky top-0 z-40 bg-page/80 backdrop-blur-md", wide && "border-b border-line")}>
      {/* Three columns from lg up, so the links sit in the middle whatever is on either side. */}
      <div
        className={cn(
          "flex h-16 items-center gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
          wide ? "px-5 sm:px-8 lg:px-6" : cn(FRAME, "px-5 sm:px-10 lg:px-14"),
        )}
      >
        <Logo />
        <nav ref={links} aria-label="Main" className="relative hidden items-center gap-0.5 rounded-pill bg-fill p-1 lg:flex">
          {pill && (
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-1 left-0 rounded-pill bg-raised shadow-raised transition-[translate,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ translate: `${pill.left}px 0`, width: pill.width }}
            />
          )}
          <LibraryMenu path={path} pages={library} className={look(library.some((p) => p.on))} />
          {PAGES.map((p) => {
            const on = isOn(path, p);
            return (
              <Link
                key={p.href}
                href={p.href}
                data-pill={on || undefined}
                aria-current={on ? "page" : undefined}
                className={look(on)}
              >
                {p.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex min-w-0 items-center justify-end gap-2 lg:ml-0">
          <Search field={wide} />
          {/* "Join free" needs the room on a small phone. The menu has the switch then. */}
          <ModePair className={cn(ACCOUNTS_ON && "max-[400px]:hidden")} />
          <NavAccount className={cn("max-sm:hidden", wide ? "lg:max-2xl:hidden" : "lg:max-xl:hidden")}>
            <Button asChild className={cn("hidden sm:inline-flex", !wide && "lg:hidden xl:inline-flex")}>
              <Link href="/docs/installation">Get started</Link>
            </Button>
          </NavAccount>
          <Button
            variant="secondary"
            size="icon"
            className="lg:hidden"
            aria-label="Menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            onPointerEnter={want}
            onFocus={want}
            onClick={(e) => {
              /* Safari does not focus a button that is pressed, and closing the menu gives the focus back to it. */
              e.currentTarget.focus();
              want();
              setOpen(true);
            }}
          >
            <MenuIcon />
          </Button>
          {Menu && (
            <Menu open={open} onOpenChange={setOpen} library={library} pages={PAGES.map((p) => ({ ...p, on: isOn(path, p) }))}>
              {menu}
            </Menu>
          )}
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
