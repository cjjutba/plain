"use client";

import { useEffect, useSyncExternalStore } from "react";

import { MoonIcon } from "@/components/icons/moon";
import { SunIcon } from "@/components/icons/sun";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { DEFAULT_LOOK, getLook, setLook, subscribeLook, type Density, type Mode } from "@/lib/look";
import { cn } from "@/lib/utils";

/*
 * Every switch on the site reads and writes one store in lib/look.ts, so the
 * look carries across pages and survives reloads. The server renders the
 * defaults; the saved look takes over right after hydration, and the script
 * in layout.tsx has already put it on <html> by then.
 */
export function useLook() {
  const look = useSyncExternalStore(subscribeLook, getLook, () => DEFAULT_LOOK);
  return {
    ...look,
    setMode: (mode: Mode) => setLook({ mode }),
    setDensity: (density: Density) => setLook({ density }),
  };
}

export function Seg<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex w-fit rounded-[12px] bg-fill p-[3px]">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "inline-flex h-7 items-center gap-2 rounded-[9px] px-2.5 text-[13px] text-ink-2 outline-none focus-visible:ring-2 focus-visible:ring-brand",
            value === o.value && "bg-nav-on text-ink shadow-nav",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

const MODE_OPTIONS = [
  { value: "light", label: "Light mode", icon: <SunIcon /> },
  { value: "dark", label: "Dark mode", icon: <MoonIcon /> },
] as const;

/** Sun and moon side by side. The mode you are in is the raised one. With `value` it switches one preview and not the site. */
export function ModePair({ className, value, onChange }: { className?: string; value?: Mode; onChange?: (mode: Mode) => void }) {
  const look = useLook();
  const mode = value ?? look.mode;
  const setMode = onChange ?? look.setMode;
  return (
    <div role="radiogroup" aria-label="Colour mode" className={cn("inline-flex w-fit shrink-0 items-center gap-0.5 rounded-pill bg-fill p-[3px]", className)}>
      {MODE_OPTIONS.map((o) => (
        <Tooltip key={o.value}>
          <TooltipTrigger asChild>
            <button
              type="button"
              role="radio"
              aria-checked={mode === o.value}
              aria-label={o.label}
              onClick={() => setMode(o.value)}
              className={cn(
                "grid size-[26px] place-items-center rounded-pill text-ink-3 transition-colors outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-brand [&_svg]:size-[15px]",
                mode === o.value && "bg-nav-on text-ink shadow-nav",
              )}
            >
              {o.icon}
            </button>
          </TooltipTrigger>
          <TooltipContent shortcut={value ? undefined : "D"}>{o.label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

export function ModeSeg() {
  const { mode, setMode } = useLook();
  return <Seg label="Mode" value={mode} onChange={setMode} options={[{ value: "dark", label: "Dark" }, { value: "light", label: "Light" }]} />;
}

export function DensitySeg() {
  const { density, setDensity } = useLook();
  return (
    <Seg
      label="Density"
      value={density}
      onChange={setDensity}
      options={[{ value: "comfortable", label: "Comfortable" }, { value: "compact", label: "Compact" }]}
    />
  );
}

/** Keyboard: D flips the mode, unless you are typing. */
export function ModeHotkey() {
  const { mode, setMode } = useLook();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || t.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      if (e.key === "d" || e.key === "D") setMode(mode === "dark" ? "light" : "dark");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, setMode]);
  return null;
}
