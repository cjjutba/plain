"use client";

import { useRef } from "react";

import { DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

import type { FilterGroup } from "./filter-button";
import { useCloseOnLeave } from "./leave";
import type { LateMenuProps } from "./menu-button";

/** What the FilterButton opens: each group with its name over it. */
export function FilterButtonMenu({ groups, open, onOpenChange, button, labelledBy }: LateMenuProps & { groups: FilterGroup[] }) {
  useCloseOnLeave(open, onOpenChange);
  /* A press on something else closes the menu too, and the focus belongs there then. */
  const elsewhere = useRef(false);
  return (
    <DropdownMenu modal={false} open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <span aria-hidden className="pointer-events-none absolute inset-0" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        /* The button is only on a phone, and a phone can be turned. */
        className="min-w-44 sm:hidden"
        aria-labelledby={labelledBy}
        onInteractOutside={() => (elsewhere.current = true)}
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          if (!elsewhere.current) button.current?.focus({ preventScroll: true });
          elsewhere.current = false;
        }}
      >
        {groups.map(({ label, choices, picked, onPick }) => (
          <DropdownMenuRadioGroup key={label} aria-labelledby={`${labelledBy}-${label}`} value={picked} onValueChange={onPick}>
            <DropdownMenuLabel id={`${labelledBy}-${label}`}>{label}</DropdownMenuLabel>
            {choices.map(({ id, label }) => (
              <DropdownMenuRadioItem key={id} value={id}>
                {label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
