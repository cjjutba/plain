"use client";

import { useEffect, useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { BRANDS, DEFAULT_LOOK, getLook, setLook, subscribeLook, type Brand, type Density, type Mode } from "@/lib/look";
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
    setBrand: (brand: Brand) => setLook({ brand }),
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
  options: { value: T; label: string; dot?: string }[];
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
          {o.dot && <span className="size-2.5 rounded-full" style={{ background: o.dot }} />}
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function ModeToggle() {
  const { mode, setMode } = useLook();
  const next = mode === "dark" ? "light" : "dark";
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Switch to ${next} mode`} onClick={() => setMode(next)}>
          {mode === "dark" ? <SunIcon /> : <MoonIcon />}
        </Button>
      </TooltipTrigger>
      <TooltipContent shortcut="D">{mode === "dark" ? "Light mode" : "Dark mode"}</TooltipContent>
    </Tooltip>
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

/** Accent picker as colour dots. "None" is the ink dot. */
export function AccentDots({ className }: { className?: string }) {
  const { brand, setBrand } = useLook();
  return (
    <div role="radiogroup" aria-label="Accent" className={cn("inline-flex w-fit items-center gap-0.5 rounded-[12px] bg-fill p-[3px]", className)}>
      {BRANDS.map((b) => {
        const on = brand === b.value;
        return (
          <Tooltip key={b.value}>
            <TooltipTrigger asChild>
              <button
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={b.label === "None" ? "No accent" : b.label}
                onClick={() => setBrand(b.value)}
                className={cn(
                  "grid size-7 place-items-center rounded-[9px] outline-none focus-visible:ring-2 focus-visible:ring-brand",
                  on && "bg-nav-on shadow-nav",
                )}
              >
                <span className={cn("size-3 rounded-full transition-transform", on && "scale-110")} style={{ background: b.dot }} />
              </button>
            </TooltipTrigger>
            <TooltipContent>{b.label === "None" ? "No accent" : b.label}</TooltipContent>
          </Tooltip>
        );
      })}
    </div>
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
