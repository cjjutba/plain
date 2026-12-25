"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

import { useCallOff, useOnDemand } from "@/components/site/on-demand";
import { Button } from "@/components/ui/button";
import { ACCOUNTS_ON } from "@/lib/accounts";

import { FacePicture, useFace } from "./face";
import { accountOnce, join, onJoin, useWho, type Join } from "./who";

const loadMenu = () => import("./me-menu").then((m) => m.MeMenu);
const loadWindow = () => import("./join-window").then((m) => m.JoinWindow);

/** Safari does not focus a button that is pressed, and closing gives the focus back to it. */
const focusOn = (e: React.MouseEvent<HTMLElement>) => e.currentTarget.focus();

function Me({ pro }: { pro: boolean }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [Menu, want] = useOnDemand(loadMenu, close);
  useCallOff(open && !Menu, close);
  const face = useFace();
  useEffect(() => {
    /* The answer brings the face. Only a browser that hasn't got it yet has to ask. */
    if (!face) void accountOnce();
  }, [face]);
  const button = (
    <Button
      variant="secondary"
      size="icon"
      className="relative overflow-hidden"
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
      <FacePicture face={face} className="absolute -inset-px text-[12px]" />
    </Button>
  );
  return Menu ? (
    <Menu pro={pro} open={open} onOpenChange={setOpen}>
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

/** The end of the header: `children` for a visitor while accounts are off, then Join free, Get Pro, or only the menu. */
export function NavAccount({ className, children }: { className?: string; children: React.ReactNode }) {
  const who = useWho();
  if (who === "visitor" && !ACCOUNTS_ON) return children;
  return (
    <>
      {who === "visitor" && (
        <Button
          onClick={(e) => {
            focusOn(e);
            join({ wish: { next: window.location.pathname + window.location.search } });
          }}
        >
          Join free
        </Button>
      )}
      {who === "free" && ACCOUNTS_ON && (
        <Button asChild className={className}>
          <Link href="/pricing">Get Pro</Link>
        </Button>
      )}
      {who !== "visitor" && <Me pro={who === "pro"} />}
      <Joining />
    </>
  );
}
