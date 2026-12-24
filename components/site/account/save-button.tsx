"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { BookmarkIcon } from "@/components/icons/bookmark";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

import { call } from "./api";
import { accountOnce, join, useAccounts, useWho } from "./who";

/** Keeps a page for later. A visitor joins first, and then it is saved. */
export function SaveButton({ title }: { title: string }) {
  const name = usePathname().slice(1);
  const on = useAccounts();
  const who = useWho();
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (who === "visitor") return;
    let over = false;
    void accountOnce().then((account) => !over && setSaved(!!account?.saved.includes(name)));
    return () => {
      over = true;
    };
  }, [who, name]);
  if (!on) return null;

  async function press(e: React.MouseEvent<HTMLElement>) {
    e.currentTarget.focus();
    if (who === "visitor") return join({ title: `Save ${title}`, text: "Join free, and it waits in your account.", wish: { save: name, next: `/${name}` } });
    const next = !saved;
    setSaved(next);
    const [answer, account] = await Promise.all([call(`account/saved/${name}`, next ? "PUT" : "DELETE"), accountOnce()]);
    if (!answer.ok) {
      setSaved(!next);
      return toast.error(answer.error, { id: "saved" });
    }
    if (account) account.saved = next ? [name, ...account.saved] : account.saved.filter((one) => one !== name);
    toast(next ? `${title} saved` : `${title} removed`, { id: "saved" });
  }
  const shown = who !== "visitor" && saved;
  return (
    <Button variant="secondary" aria-pressed={shown} onClick={press}>
      <BookmarkIcon variant={shown ? "solid" : "outline"} className={shown ? "text-brand" : undefined} />
      {shown ? "Saved" : "Save"}
    </Button>
  );
}
