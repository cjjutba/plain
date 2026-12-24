/*
 * The site's look: light or dark, and the density. It lives in
 * localStorage so it survives page changes, reloads and browser restarts, and
 * on <html> so Radix portals (menus, dialogs) pick it up too.
 *
 * LOOK_SCRIPT runs in <head> before the first paint, so a saved light mode
 * never flashes dark first.
 */
import { PRO_URL } from "./site";

export type Mode = "light" | "dark";
export type Density = "comfortable" | "compact";
export type Look = { mode: Mode; density: Density };

/* On staging, Plain Pro runs on the same address and saves its own look under "plain-look". Two names keep a preview from changing the site. */
export const LOOK_KEY = PRO_URL?.startsWith("/") ? "plain-site-look" : "plain-look";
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

/*
 * A preview can be opened in one mode, whatever the site is in:
 * /view/<name>?mode=light. A screen with a look of its own opens in the
 * mode lib/screens.ts gives it. It holds until someone picks a mode inside
 * that window.
 */
let pinned: Mode | null = null;

function readPin(): Mode | null {
  if (!location.pathname.startsWith("/view/")) return null;
  const mode = new URLSearchParams(location.search).get("mode");
  return MODES.includes(mode as Mode) ? (mode as Mode) : null;
}

const pin = (look: Look): Look => (pinned ? { ...look, mode: pinned } : look);

/* The same check, pin and apply as above, inlined for <head>. Keep the two in step. */
export const LOOK_SCRIPT = `(function(){try{var v=JSON.parse(localStorage.getItem(${JSON.stringify(LOOK_KEY)})||"{}")||{};var h=document.documentElement;var m=v.mode==="light"?"light":"dark";if(location.pathname.indexOf("/view/")===0){var q=new URLSearchParams(location.search).get("mode");if(q==="light"||q==="dark")m=q}h.classList.toggle("dark",m==="dark");h.style.colorScheme=m;if(v.density==="compact")h.setAttribute("data-density","compact")}catch(e){}})()`;

let current: Look | null = null;
const listeners = new Set<() => void>();

export function getLook(): Look {
  if (!current) {
    pinned = readPin();
    try {
      current = pin(parseLook(localStorage.getItem(LOOK_KEY)));
    } catch {
      current = pin(DEFAULT_LOOK);
    }
  }
  return current;
}

export function setLook(patch: Partial<Look>) {
  current = { ...getLook(), ...patch };
  if (patch.mode) pinned = null;
  try {
    localStorage.setItem(LOOK_KEY, JSON.stringify(current));
  } catch {}
  applyLook(current);
  listeners.forEach((l) => l());
}

/** The mode of this preview alone. It is not saved, and it holds until someone picks one inside it. */
export function pinMode(mode: Mode) {
  current = { ...getLook(), mode };
  pinned = mode;
  applyLook(current);
  listeners.forEach((l) => l());
}

/** Also follows changes made in another tab. */
export function subscribeLook(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== LOOK_KEY) return;
    current = pin(parseLook(e.newValue));
    applyLook(current);
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}
