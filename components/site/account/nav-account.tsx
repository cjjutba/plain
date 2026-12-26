"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";

import { useCallOff, useOnDemand } from "@/components/site/on-demand";
import { Button } from "@/components/ui/button";
import { ACCOUNTS_ON } from "@/lib/accounts";
import { cn } from "@/lib/utils";

import { faceNow, HeaderFace, isFresh, keepFace, keepImage, useFace } from "./face";
import { showWho, type Who } from "./member";
import { accountOnce, join, onJoin, useWho, whoNow, type Join } from "./who";

const loadMenu = () => import("./me-menu").then((m) => m.MeMenu);
const loadWindow = () => import("./join-window").then((m) => m.JoinWindow);

/** Safari does not focus a button that is pressed, and closing gives the focus back to it. */
const focusOn = (e: React.MouseEvent<HTMLElement>) => e.currentTarget.focus();

function Me({ who }: { who: Who }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [Menu, want] = useOnDemand(loadMenu, close);
  useCallOff(open && !Menu, close);
  const face = useFace();
  const member = who !== "visitor";
  useEffect(() => {
    if (who === "visitor" || who === "in") return;
    /* The answer brings the face. Only a browser that hasn't got it yet, or has an old one, has to ask. */
    if (face && isFresh(face)) void keepImage();
    else void accountOnce();
  }, [face, who]);
  const button = (
    <Button
      variant="secondary"
      size="icon"
      className="relative overflow-hidden visitor:hidden"
      aria-label="Your account"
      onPointerEnter={want}
      onFocus={want}
      {...(!Menu && {
        "aria-haspopup": "menu",
        "aria-expanded": open,
        /* As the menu does. Its button takes the place of this one, so a press that waits for the click can be lost in between. */
        onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
          if (e.button !== 0 || e.ctrlKey) return;
          want();
          setOpen(true);
        },
        onClick: (e: React.MouseEvent<HTMLElement>) => {
          focusOn(e);
          want();
          setOpen(true);
        },
      })}
    >
      <HeaderFace face={face} />
    </Button>
  );
  /* The menu goes with the person, so the next one never sees the name in it. */
  return Menu && member ? (
    <Menu pro={who === "pro"} open={open} onOpenChange={setOpen}>
      {button}
    </Menu>
  ) : (
    button
  );
}

/** The window to join. Any part of the page can ask for it with join() from who.ts. */
function Joining() {
  const [what, setWhat] = useState<Join | null>(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [Window, want] = useOnDemand(loadWindow, close);
  useCallOff(open && !Window, close);
  useEffect(
    () =>
      onJoin((asked) => {
        want();
        setWhat(asked);
        setOpen(true);
      }),
    [want],
  );
  return Window && what ? <Window open={open} onOpenChange={setOpen} what={what} /> : null;
}

/**
 * The end of the header: `children` for a visitor while accounts are off, then Join free, Unlock Pro, or only the menu.
 * A page is a file for everyone, so it has all of them. What MEMBER_SCRIPT put on <html> shows the right ones
 * from the first paint, and nobody who is signed in sees Join free first.
 */
export function NavAccount({ className, children }: { className?: string; children: React.ReactNode }) {
  const who = useWho();
  const face = useFace();
  useLayoutEffect(() => {
    /* The first `who` and `face` are always a visitor's, because the page is a file. So this asks again. */
    if (whoNow() === "visitor" && faceNow()) keepFace(null);
    showWho(faceNow());
  }, [who, face]);
  return (
    <>
      {ACCOUNTS_ON ? (
        <>
          <Button
            className="member:hidden"
            onClick={(e) => {
              focusOn(e);
              join({ wish: { next: window.location.pathname + window.location.search } });
            }}
          >
            Join free
          </Button>
          <Button asChild className={cn("not-free:hidden", className)}>
            <Link href="/pricing">Unlock Pro</Link>
          </Button>
        </>
      ) : (
        <div className="contents member:hidden">{children}</div>
      )}
      <Me who={who} />
      <Joining />
    </>
  );
}
