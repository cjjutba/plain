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
import { useBarAway } from "./bar-away";
import { GUTTER } from "./frame";
import { Logo } from "./logo";
import { BAR, MainNav, type LibraryPage } from "./main-nav";
import { useCallOff, useOnDemand } from "./on-demand";
import { Search } from "./search";
import { ThemeButton } from "./theme-button";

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
  /** Full width with a line under it, for the docs and components pages. */
  wide?: boolean;
  /** The pages of the section you are in, for the phone menu. The library above them is then a short list. */
  menu?: React.ReactNode;
};

/* The phone menu comes when someone reaches for it. A wide screen never needs it. */
const loadMenu = () => import("./phone-menu").then((m) => m.PhoneMenu);

function Bar({ path, library: kinds, wide = false, menu }: NavProps & { path: string }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [Menu, want] = useOnDemand(loadMenu, close);
  useCallOff(open && !Menu, close);
  const library = kinds.map((p) => ({ ...p, on: under(path, p.href) }));
  const pages = PAGES.map((p) => ({ ...p, on: isOn(path, p) }));
  const button = useRef<HTMLButtonElement>(null);
  const [from, setFrom] = useState({ top: 0, right: 0 });
  /* Where the window has no room for both, what is beside the open bar fades until it closes. */
  const side = useRef<HTMLDivElement>(null);
  const [covered, setCovered] = useState(false);
  const onCover = useCallback((right: number | null) => setCovered(right !== null && side.current!.getBoundingClientRect().left < right + 12), []);
  const bar = useRef<HTMLElement>(null);
  useBarAway(bar);
  /* The search shows what was opened last. */
  useEffect(() => addRecent(path), [path]);
  return (
    <>
      <div className={wide ? "h-[calc(4rem+1px)]" : "h-16"} />
      {/* The bar sticks inside this box and leaves with its end, see bar-away.ts. The box is as tall as the page, and so the bar stays, while something in the bar is open or has the keyboard, and beside the sidebar: the two are one frame. */}
      <div className={cn("pointer-events-none absolute inset-x-0 top-0 z-40 h-(--bar-end,100%) max-h-full has-focus-visible:h-full has-aria-expanded:h-full", wide && "lg:h-full")}>
        <header data-site-bar ref={bar} className={cn("pointer-events-auto sticky top-0 bg-page/90 backdrop-blur-md", wide && "border-b border-line")}>
          {/* Three columns from lg up, so the links sit in the middle whatever is on either side. */}
          <div
            className={cn(
              "flex h-16 items-center gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
              GUTTER,
            )}
          >
            <Logo />
            <MainNav path={path} library={library} pages={pages} onCover={onCover} />
            <div
              ref={side}
              className={cn(
                "ml-auto flex min-w-0 items-center justify-end gap-2 transition-opacity duration-(--motion-slow) ease-plain [--control:36px] lg:ml-0 lg:justify-self-end",
                covered && "pointer-events-none opacity-0 has-focus-visible:opacity-100",
              )}
            >
              <Search />
              {/* "Join free" needs the room on a small phone. The menu has the themes then. */}
              <ThemeButton className={cn(ACCOUNTS_ON && "max-[359px]:hidden")} />
              <NavAccount className="max-sm:hidden lg:max-xl:hidden">
                <Button asChild className="hidden sm:inline-flex lg:hidden xl:inline-flex">
                  <Link href="/docs/installation">Get started</Link>
                </Button>
              </NavAccount>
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
