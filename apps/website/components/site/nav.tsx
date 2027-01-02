"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { MenuIcon } from "@/components/icons/menu";
import { Button } from "@/components/ui/button";
import { ACCOUNTS_ON } from "@/lib/accounts";
import type { NavIndex } from "@/lib/pages";
import { addRecent } from "@/lib/recent";
import { IS_PREVIEW } from "@/lib/site";
import { cn } from "@/lib/utils";

import { NavAccount } from "./account/nav-account";
import { useBarAway } from "./bar-away";
import { GUTTER } from "./frame";
import { Logo } from "./logo";
import { BAR, MainNav, type LibraryPage } from "./main-nav";
import { useCallOff, useOnDemand } from "./on-demand";
import { Search } from "./search";
import { ThemeButton } from "./theme-button";
import { useHome } from "./use-home";

type Page = { href: string; label: string; /** Another section that counts as this page. */ also?: string };

const PAGES: Page[] = [
  { href: "/pro", label: "Pro" },
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs", also: "/design-system" },
];

const under = (path: string, href: string) => path === href || path.startsWith(`${href}/`);
const isOn = (path: string, page: Page) => under(path, page.href) || (page.also !== undefined && under(path, page.also));

type NavProps = {
  /** What Plain has, from library-pages.tsx. */
  library: LibraryPage[];
  /**
   * The bar at the top of the panel of the docs, with what the breadcrumb can name. On a wide window it has
   * where you are and a search field, and no links: the sidebar has the way to the website.
   */
  docs?: NavIndex;
  /** The pages of the section you are in, for the phone menu. The library above them is then a short list. */
  menu?: React.ReactNode;
  /** The way to the code, from github-link.tsx. */
  github?: React.ReactNode;
};

/* The phone menu comes when someone reaches for it. A wide screen never needs it. */
const loadMenu = () => import("./phone-menu").then((m) => m.PhoneMenu);

function Bar({ path, library: kinds, docs, menu, github }: NavProps & { path: string }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [Menu, want] = useOnDemand(loadMenu, close);
  useCallOff(open && !Menu, close);
  const library = kinds.map((p) => ({ ...p, on: under(path, p.href) }));
  const pages = PAGES.map((p) => ({ ...p, on: isOn(path, p) }));
  const button = useRef<HTMLButtonElement>(null);
  const [from, setFrom] = useState({ top: 0, right: 0 });
  const bar = useRef<HTMLElement>(null);
  useBarAway(bar);
  const scrolled = useScrolled();
  const home = useHome();
  /* The search shows what was opened last. */
  useEffect(() => addRecent(path), [path]);
  return (
    <>
      {IS_PREVIEW && (
        /* On a wide window the docs have the menu of the sidebar at the bottom left, so the sign goes to the other side there. */
        <p className={cn("pointer-events-none fixed bottom-3 left-3 z-42 rounded-pill border border-line bg-surface px-2.5 py-1 text-[12px] font-medium text-warn-ink shadow-card print:hidden", docs && "lg:right-4 lg:bottom-4 lg:left-auto")}>Staging</p>
      )}
      <div data-site-bar-room className="h-16 visitor:h-(--bar)" />
      {/* The bar sticks inside this box and leaves with its end, see bar-away.ts. The box is as tall as the page, and so the bar stays, while something in the bar is open or has the keyboard, and beside the sidebar: the two are one frame. */}
      <div className={cn("pointer-events-none absolute inset-x-0 top-0 z-40 h-(--bar-end,100%) max-h-full has-focus-visible:h-full has-aria-expanded:h-full", docs && "lg:h-full")}>
        <header data-site-bar ref={bar} data-scrolled={scrolled || undefined} className={cn("pointer-events-auto sticky top-0 visitor:top-(--offer,0px) bg-page/90 backdrop-blur-md", !docs && "ld-bar", docs && "lg:top-2")}>
          {/* Three columns from lg up, so what is in the middle stays there whatever is on either side. */}
          <div
            className={cn(
              "flex h-16 items-center gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
              docs ? "w-full px-5 sm:px-8 lg:px-4" : cn(GUTTER, "visitor:h-(--bar) visitor:max-w-[1248px] visitor:px-4 visitor:sm:px-8"),
            )}
          >
            {docs ? (
              <div className="min-w-0">
                <div className="lg:hidden">
                  <Logo href={home} />
                </div>
                <Crumbs index={docs} path={path} />
              </div>
            ) : (
              <>
                {/* Over the dark that an open menu lays on the page. */}
                <span className="relative z-10 flex w-fit items-center gap-3.5">
                  <Logo href={home} />
                  {github}
                </span>
                <MainNav path={path} library={library} pages={pages} />
              </>
            )}
            {docs && (
              <div className="ml-auto [--control:36px] lg:ml-0">
                <Search scope="docs" field />
              </div>
            )}
            <div className={cn("relative z-10 flex min-w-0 items-center justify-end gap-2 [--control:36px] lg:ml-0 lg:justify-self-end", !docs && "visitor:[--control:38px]", !docs && "ml-auto")}>
              {/* The landing page has a search in it, and Pro and Pricing have the same bar. The keys still open this one there. */}
              {!docs && <Search className="visitor:hidden" />}
              {/* "Join free" needs the room on a small phone. The menu has the themes then. */}
              <ThemeButton className={cn(ACCOUNTS_ON && "max-[359px]:hidden")} />
              <NavAccount className={cn("max-sm:hidden", !docs && "lg:max-xl:hidden")}>
                <Button asChild className={cn("hidden sm:inline-flex lg:hidden", !docs && "xl:inline-flex")}>
                  <Link href="/docs/installation" data-beam-from="">
                    Get started
                  </Link>
                </Button>
              </NavAccount>
              {!docs && (
                <Button asChild variant="secondary" className="ld-pro max-xl:hidden member:hidden">
                  <Link href="/pricing">
                    Unlock Pro <ArrowRightIcon />
                  </Link>
                </Button>
              )}
              <Button
                ref={button}
                variant="ghost"
                size="icon"
                className={cn(BAR, "lg:hidden")}
                aria-label="Menu"
                aria-haspopup="dialog"
                aria-expanded={open}
                onPointerEnter={want}
                onFocus={want}
                onClick={(e) => {
                  /* Safari does not focus a button that is pressed, and closing the menu gives the focus back to it. */
                  e.currentTarget.focus();
                  const box = e.currentTarget.getBoundingClientRect();
                  setFrom({ top: box.top, right: document.documentElement.clientWidth - box.right });
                  want();
                  setOpen(true);
                }}
              >
                <MenuIcon />
              </Button>
              {Menu && (
                <Menu open={open} onOpenChange={setOpen} from={from} button={button} library={library} pages={pages}>
                  {menu}
                </Menu>
              )}
            </div>
          </div>
        </header>
      </div>
    </>
  );
}

/** True once the page is a little way down. The bar of the landing page gets its shape then. */
function useScrolled() {
  const [down, setDown] = useState(false);
  useEffect(() => {
    const read = () => setDown(scrollY > 24);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);
  return down;
}

/** Where you are in the docs: the part, then the page. */
function Crumbs({ index, path }: { index: NavIndex; path: string }) {
  const [part, list] = path.startsWith("/design-system") ? ["Design system", index.design] : ["Docs", index.docs];
  const page = list.find((one) => one.href === path);
  if (!page) return null;
  return (
    <nav aria-label="Breadcrumb" className="hidden text-[13.5px] lg:block">
      <ol className="flex min-w-0 items-center gap-2">
        <li className="shrink-0">
          <Link href={list[0].href} className="rounded-sm text-ink-2 transition-colors hover:text-ink focus-ring">
            {part}
          </Link>
        </li>
        <li aria-hidden="true" className="text-ink-3">
          /
        </li>
        <li aria-current="page" className="truncate text-ink">
          {page.title}
        </li>
      </ol>
    </nav>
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
