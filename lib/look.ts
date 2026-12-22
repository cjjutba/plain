/*
 * The site's look: light or dark, and the density. It lives in
 * localStorage so it survives page changes, reloads and browser restarts, and
 * on <html> so Radix portals (menus, dialogs) pick it up too.
 *
 * LOOK_SCRIPT runs in <head> before the first paint, so a saved light mode
 * never flashes dark first.
 */
export type Mode = "light" | "dark";
export type Density = "comfortable" | "compact";
export type Look = { mode: Mode; density: Density };

export const LOOK_KEY = "plain-look";
export const DEFAULT_LOOK: Look = { mode: "dark", density: "comfortable" };

const MODES: Mode[] = ["light", "dark"];
const DENSITIES: Density[] = ["comfortable", "compact"];

/** Keeps only known values, so an old or hand-edited entry can't break the page. */
export function parseLook(raw: string | null): Look {
  let v: Partial<Record<keyof Look, unknown>> = {};
  try {
    v = JSON.parse(raw ?? "{}") ?? {};
  } catch {}
  return {
    mode: MODES.includes(v.mode as Mode) ? (v.mode as Mode) : DEFAULT_LOOK.mode,
    density: DENSITIES.includes(v.density as Density) ? (v.density as Density) : DEFAULT_LOOK.density,
  };
}

export function applyLook(look: Look) {
  const html = document.documentElement;
  html.classList.toggle("dark", look.mode === "dark");
  html.style.colorScheme = look.mode;
  html.setAttribute("data-density", look.density);
}

/* The same check and apply as above, inlined for <head>. Keep the two in step. */
export const LOOK_SCRIPT = `(function(){try{var v=JSON.parse(localStorage.getItem(${JSON.stringify(LOOK_KEY)})||"{}")||{};var h=document.documentElement;var m=v.mode==="light"?"light":"dark";h.classList.toggle("dark",m==="dark");h.style.colorScheme=m;if(v.density==="compact")h.setAttribute("data-density","compact")}catch(e){}})()`;

let current: Look | null = null;
const listeners = new Set<() => void>();

export function getLook(): Look {
  if (!current) {
    try {
      current = parseLook(localStorage.getItem(LOOK_KEY));
    } catch {
      current = DEFAULT_LOOK;
    }
  }
  return current;
}

export function setLook(patch: Partial<Look>) {
  current = { ...getLook(), ...patch };
  try {
    localStorage.setItem(LOOK_KEY, JSON.stringify(current));
  } catch {}
  applyLook(current);
  listeners.forEach((l) => l());
}

/** Also follows changes made in another tab. */
export function subscribeLook(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== LOOK_KEY) return;
    current = parseLook(e.newValue);
    applyLook(current);
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}
