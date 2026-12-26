"use client";

import { SlidersIcon } from "@/components/icons/sliders";
import { cn } from "@/lib/utils";

import { PILL } from "./filter-row";
import { useMenuButton } from "./menu-button";

export type FilterGroup = {
  label: string;
  choices: readonly { id: string; label: string }[];
  picked: string;
  /** The one that is on until someone picks another. */
  usual: string;
  /** Gets the id of one of the choices. */
  onPick: (id: string) => void;
};

const loadMenu = () => import("./filter-button-menu").then((m) => m.FilterButtonMenu);

/**
 * What a phone has at the end of the row, in place of the choices there: one button that opens all of them.
 * It says what is on when that is not the usual one. The menu loads when someone reaches for it, so
 * the home page doesn't carry it.
 */
export function FilterButton({ groups }: { groups: FilterGroup[] }) {
  const { Menu, button, props, menu } = useMenuButton(loadMenu);
  const on = groups.flatMap(({ choices, picked, usual }) => (picked === usual ? [] : choices.filter((one) => one.id === picked))).map(({ label }) => label);
  return (
    <div className="relative">
      <button
        ref={button}
        type="button"
        aria-label={on.length ? `Filter: ${on.join(", ")}` : "Filter"}
        className={cn(PILL, "min-w-9 justify-center gap-1.5 border border-line text-ink hover:bg-fill aria-expanded:bg-fill", on.length ? "bg-fill" : "px-0")}
        {...props}
      >
        <SlidersIcon play="none" className="size-4" />
        {/* There is room for one, and on the smallest phones for none. The button is filled then, and the menu shows the rest. */}
        {on.length > 0 && <span className="max-[359px]:hidden">{on[0]}</span>}
      </button>
      {Menu && <Menu groups={groups} {...menu} />}
    </div>
  );
}
