"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

import { FRAME } from "./frame";
import { ModeToggle } from "./look";

export const PAGES = [
  { href: "/components", label: "Components" },
  { href: "/tokens", label: "Tokens" },
  { href: "/docs", label: "Docs" },
  { href: "/pricing", label: "Pricing" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-[16px] font-semibold tracking-[-0.015em]">
      <span aria-hidden className="grid size-5 place-items-center rounded-[6px] bg-ink">
        <span className="size-2 rounded-[2px] bg-page" />
      </span>
      Plain
    </Link>
  );
}

export function Nav() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/80 backdrop-blur-md">
      <div className={cn(FRAME, "flex h-16 items-center gap-4 px-5 sm:px-10 lg:px-14")}>
        <div className="flex flex-1">
          <Logo />
        </div>
        <nav aria-label="Main" className="hidden items-center gap-0.5 rounded-pill bg-fill p-1 md:flex">
          {PAGES.map((p) => {
            const on = path === p.href || path.startsWith(`${p.href}/`);
            return (
              <Link
                key={p.href}
                href={p.href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "rounded-pill px-3.5 py-1.5 text-[13.5px] text-ink-2 transition-colors outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-brand",
                  on && "bg-nav-on font-medium text-ink shadow-nav",
                )}
              >
                {p.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex flex-1 items-center justify-end gap-1.5">
          <ModeToggle />
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/docs">Get started</Link>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="md:hidden" aria-label="Menu">
                <MenuIcon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {PAGES.map((p) => (
                <DropdownMenuItem key={p.href} asChild>
                  <Link href={p.href}>{p.label}</Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/gallery">Gallery</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
