"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { BookmarkIcon } from "@/components/icons/bookmark";
import { KeyIcon } from "@/components/icons/key";
import { LogOutIcon } from "@/components/icons/log-out";
import { SettingsIcon } from "@/components/icons/settings";
import { ProBadge } from "@/components/site/pro-badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

import { accountOnce, signOut } from "./who";

/** What the round button in the header opens. nav-account.tsx loads it when someone reaches for it. */
export function MeMenu({ pro, open, onOpenChange, children }: { pro: boolean; open: boolean; onOpenChange: (open: boolean) => void; children: React.ReactNode }) {
  const [email, setEmail] = useState("");
  const router = useRouter();
  useEffect(() => {
    void accountOnce().then((account) => account && setEmail(account.email));
  }, []);
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="flex min-h-7 items-center gap-2">
          <span className="truncate text-ink">{email}</span>
          {pro && <ProBadge className="ml-auto" />}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {pro && (
          <DropdownMenuItem asChild>
            <Link href="/account#pro">
              <KeyIcon />
              License key
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem asChild>
          <Link href="/account#saved">
            <BookmarkIcon />
            Saved
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account#settings">
            <SettingsIcon />
            Settings
          </Link>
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
