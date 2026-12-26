"use client";

import { MonitorIcon } from "@/components/icons/monitor";
import { MoonIcon } from "@/components/icons/moon";
import { SunIcon } from "@/components/icons/sun";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { ModeChoice } from "@/lib/look";

import { useCloseOnLeave } from "./leave";
import { useLook } from "./look";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The button gets the focus back. */
  button: React.RefObject<HTMLButtonElement | null>;
  /** The id of the button, which names the menu. */
  labelledBy: string;
};

/**
 * What the sun or moon in the header opens. theme-button.tsx loads it when someone reaches for it.
 * It hangs from a span over the button, so the button itself stays where it is, with its focus, when this arrives.
 */
export function ThemeMenu({ open, onOpenChange, button, labelledBy }: Props) {
  const { choice, setMode } = useLook();
  useCloseOnLeave(open, onOpenChange);
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <span aria-hidden className="pointer-events-none absolute inset-0" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="min-w-40"
        aria-labelledby={labelledBy}
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          button.current?.focus();
        }}
      >
        <DropdownMenuRadioGroup value={choice} onValueChange={(value) => setMode(value as ModeChoice)}>
          <DropdownMenuRadioItem value="light">
            <SunIcon />
            Light
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">
            <MoonIcon />
            Dark
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">
            <MonitorIcon />
            System
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
