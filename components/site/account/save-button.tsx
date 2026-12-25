"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { BookmarkIcon } from "@/components/icons/bookmark";
import { Button } from "@/components/ui/button";

import { keep, useChosen } from "./saves";
import { accountOnce, join, useAccounts, useWho } from "./who";

/** Keeps a page for later. The button changes at once, and only a save that failed has a message. A visitor joins first, and then it is saved. */
export function SaveButton({ title }: { title: string }) {
  const name = usePathname().slice(1);
  const on = useAccounts();
  const who = useWho();
  const chosen = useChosen().get(name);
  const [had, setHad] = useState(false);
  /* What the last press asked for, for a screen reader. */
  const [asked, setAsked] = useState<boolean>();
  useEffect(() => {
    if (who === "visitor") return;
    let over = false;
    void accountOnce().then((account) => !over && setHad(!!account?.saved.includes(name)));
    return () => {
      over = true;
    };
  }, [who, name]);
  if (!on) return null;

  const saved = who !== "visitor" && (chosen ?? had);

  function press(e: React.MouseEvent<HTMLElement>) {
    e.currentTarget.focus();
    if (who === "visitor") return join({ title: `Save ${title}`, text: "Join free, and it waits in your account.", wish: { save: name, next: `/${name}` } });
    setAsked(!saved);
    keep(name, title, !saved);
  }
  return (
    <>
      <Button variant="secondary" aria-pressed={saved} onClick={press}>
        <BookmarkIcon variant={saved ? "solid" : "outline"} className={saved ? "text-brand" : undefined} />
        {saved ? "Saved" : "Save"}
      </Button>
      <span role="status" className="sr-only">
        {asked === saved && (saved ? `${title} saved` : `${title} removed`)}
      </span>
    </>
  );
}
