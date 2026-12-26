"use client";

import { MoonIcon } from "@/components/icons/moon";
import { SunIcon } from "@/components/icons/sun";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { BAR } from "./main-nav";
import { useMenuButton } from "./menu-button";

const loadMenu = () => import("./theme-menu").then((m) => m.ThemeMenu);

/** The sun or the moon in the header, for the mode that shows now. It opens Light, Dark and System. */
export function ThemeButton({ className }: { className?: string }) {
  const { Menu, button, props, menu } = useMenuButton(loadMenu);
  return (
    <div className={cn("relative", className)}>
      <Button ref={button} variant="ghost" size="icon" className={BAR} aria-label="Theme" {...props}>
        {/* Both are in the page, and the class on <html> picks one. So the right one is there from the first paint. */}
        <SunIcon className="dark:hidden" />
        <MoonIcon className="hidden dark:block" />
      </Button>
      {Menu && <Menu {...menu} />}
    </div>
  );
}
