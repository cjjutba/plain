"use client";

import { useCallback, useId, useRef, useState } from "react";

import { MoonIcon } from "@/components/icons/moon";
import { SunIcon } from "@/components/icons/sun";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { BAR } from "./main-nav";
import { useCallOff, useOnDemand } from "./on-demand";

const loadMenu = () => import("./theme-menu").then((m) => m.ThemeMenu);

/** The sun or the moon in the header, for the mode that shows now. It opens Light, Dark and System. */
export function ThemeButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [Menu, want] = useOnDemand(loadMenu, close);
  useCallOff(open && !Menu, close);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const show = () => {
    /* Safari does not focus a button that is pressed, and closing the menu gives the focus back to it. */
    button.current?.focus();
    want();
    setOpen(true);
  };
  return (
    <div className={cn("relative", className)}>
      <Button
        ref={button}
        id={id}
        variant="ghost"
        size="icon"
        className={BAR}
        aria-label="Theme"
        aria-haspopup="menu"
        aria-expanded={open}
        onPointerEnter={want}
        onFocus={want}
        onClick={show}
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown") return;
          e.preventDefault();
          show();
        }}
      >
        {/* Both are in the page, and the class on <html> picks one. So the right one is there from the first paint. */}
        <SunIcon className="dark:hidden" />
        <MoonIcon className="hidden dark:block" />
      </Button>
      {Menu && <Menu open={open} onOpenChange={setOpen} button={button} labelledBy={id} />}
    </div>
  );
}
