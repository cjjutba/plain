"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { BookmarkIcon } from "@/components/icons/bookmark";
import { KeyIcon } from "@/components/icons/key";
import { LogOutIcon } from "@/components/icons/log-out";
import { SettingsIcon } from "@/components/icons/settings";
import { ProBadge } from "@/components/site/pro-badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

import type { Account } from "./api";
import { faceOf, FacePicture } from "./face";
import { accountOnce, signOut } from "./who";

/*
 * Next moves to a tab of the page someone is on without telling the page (no hashchange), so
 * there this says it. The browser can't follow the link alone: Next would not know the
 * address, and Back from the next page would show the wrong one.
 */
function TabLink({ tab, onClick, ...props }: { tab: "pro" | "saved" | "settings" } & Omit<React.ComponentProps<"a">, "href">) {
  const href = `/account#${tab}`;
  const here = usePathname() === "/account";
  return (
    <Link
      {...props}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (!here || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        window.history.pushState(null, "", href);
        window.dispatchEvent(new Event("hashchange"));
      }}
    />
  );
}

/** What the round button in the header opens. nav-account.tsx loads it when someone reaches for it. */
export function MeMenu({ pro, open, onOpenChange, children }: { pro: boolean; open: boolean; onOpenChange: (open: boolean) => void; children: React.ReactNode }) {
  const [me, setMe] = useState<Account>();
  const router = useRouter();
  useEffect(() => {
    void accountOnce().then((account) => account && setMe(account));
  }, []);
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="flex min-h-12 items-center gap-2.5">
          {me && <FacePicture face={faceOf(me)} className="size-9 text-[13px]" />}
          <span className="grid min-w-0">
            {me?.name && <span className="truncate text-[14px] font-medium text-ink">{me.name}</span>}
            <span className={cn("truncate", !me?.name && "text-ink")}>{me?.email}</span>
          </span>
          {pro && <ProBadge className="ml-auto" />}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {pro && (
          <DropdownMenuItem asChild>
            <TabLink tab="pro">
              <KeyIcon />
              License key
            </TabLink>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem asChild>
          <TabLink tab="saved">
            <BookmarkIcon />
            Saved
          </TabLink>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <TabLink tab="settings">
            <SettingsIcon />
            Settings
          </TabLink>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={async () => {
            if ((await signOut()) && window.location.pathname === "/account") router.push("/");
          }}
        >
          <LogOutIcon />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
