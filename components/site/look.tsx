"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { MoonIcon } from "@/components/icons/moon";
import { SunIcon } from "@/components/icons/sun";
import { DEFAULT_LOOK, getLook, setLook, subscribeLook, type Density, type Mode, type ModeChoice } from "@/lib/look";
import { cn } from "@/lib/utils";

import { useOnDemand } from "./on-demand";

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
    setMode: (mode: ModeChoice) => setLook({ mode }),
    setDensity: (density: Density) => setLook({ density }),
  };
}

/**
 * The mode for an app that runs in a frame and starts again when its mode changes. With System the
 * device can change by itself, and that must not throw away what someone is doing. So while the
 * app is `running` only a new choice changes it.
 */
export function useFrameMode(running: boolean): Mode {
  const { mode, choice } = useLook();
  const [held, setHeld] = useState({ mode, choice });
  if (choice !== held.choice || (!running && mode !== held.mode)) setHeld({ mode, choice });
  return held.mode;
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
            "inline-flex h-7 items-center gap-2 rounded-[9px] px-2.5 text-[13px] text-ink-2 focus-ring",
            value === o.value && "bg-raised text-ink shadow-raised",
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

const loadTip = () => import("./mode-tip").then((m) => m.ModeTip);

/** Sun and moon side by side. The mode you are in is the raised one. With `value` it switches one preview and not the site. */
export function ModePair({ className, value, onChange }: { className?: string; value?: Mode; onChange?: (mode: Mode) => void }) {
  const look = useLook();
  const mode = value ?? look.mode;
  const setMode = onChange ?? look.setMode;
  const [Tip, want] = useOnDemand(loadTip);
  const [tip, setTip] = useState<Mode | null>(null);
  /* A radio group is one Tab stop, and the arrow keys pick. With two, every arrow picks the other. */
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!/^Arrow(Up|Down|Left|Right)$/.test(e.key)) return;
    e.preventDefault();
    const other = mode === "dark" ? "light" : "dark";
    setMode(other);
    e.currentTarget.querySelector<HTMLElement>(`[value="${other}"]`)?.focus();
  };
  /* rounded-full and not rounded-pill, or cn() keeps both when a className has other corners, and the track no longer fits its button. */
  return (
    <div onPointerEnter={want} onFocus={want} onKeyDown={onKeyDown} role="radiogroup" aria-label="Colour mode" className={cn("inline-flex w-fit shrink-0 items-center gap-0.5 rounded-full bg-fill p-[3px]", className)}>
      {MODE_OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          value={o.value}
          tabIndex={mode === o.value ? 0 : -1}
          aria-checked={mode === o.value}
          aria-label={o.label}
          aria-keyshortcuts={value ? undefined : "D"}
          onFocus={(e) => e.currentTarget.matches(":focus-visible") && setTip(o.value)}
          onBlur={() => setTip(null)}
          onClick={() => {
            setMode(o.value);
            setTip(null);
          }}
          className={cn(
            "relative grid size-[26px] place-items-center rounded-full text-ink-3 transition-colors hover:text-ink focus-ring [&_svg]:size-[15px]",
            mode === o.value && "bg-raised text-ink shadow-raised",
          )}
        >
          {o.icon}
          {Tip && <Tip label={o.label} shortcut={value ? undefined : "D"} open={tip === o.value} onOpenChange={(open) => setTip(open ? o.value : null)} />}
        </button>
      ))}
    </div>
  );
}

export function ModeSeg() {
  const { mode, setMode } = useLook();
  return <Seg label="Mode" value={mode} onChange={setMode} options={[{ value: "dark", label: "Dark" }, { value: "light", label: "Light" }]} />;
}

/** The three choices of the header's theme menu, for where that button has no room. */
export function ThemeSeg() {
  const { choice, setMode } = useLook();
  return <Seg label="Theme" value={choice} onChange={setMode} options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }, { value: "system", label: "System" }]} />;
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

/* Places where a letter already does something: it types, or it jumps to an item. */
const TAKES_LETTERS =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="menu"], [role="menubar"], [role="listbox"], [role="combobox"], [role="tree"], [role="textbox"]';

/** Keyboard: D flips the mode, unless the key is meant for something else. With `value` it flips one preview and not the site. */
export function ModeHotkey({ value, onChange }: { value?: Mode; onChange?: (mode: Mode) => void } = {}) {
  const look = useLook();
  const mode = value ?? look.mode;
  const setMode = onChange ?? look.setMode;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof Element && e.target.closest(TAKES_LETTERS)) return;
      if (e.key === "d" || e.key === "D") setMode(mode === "dark" ? "light" : "dark");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, setMode]);
  return null;
}
