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
/** What someone can pick. System follows the device. */
export type ModeChoice = Mode | "system";
/** `mode` is what shows now, and `choice` is what was picked. Only the choice is saved. */
export type Look = { mode: Mode; choice: ModeChoice; density: Density };

export const LOOK_KEY = "plain-look";
export const DEFAULT_LOOK: Look = { mode: "dark", choice: "dark", density: "comfortable" };

const MODES: Mode[] = ["light", "dark"];
const CHOICES: ModeChoice[] = [...MODES, "system"];
const DENSITIES: Density[] = ["comfortable", "compact"];

const DARK_DEVICE = "(prefers-color-scheme: dark)";

/** The mode a choice shows on this device. */
const shown = (choice: ModeChoice): Mode => (choice !== "system" ? choice : window.matchMedia(DARK_DEVICE).matches ? "dark" : "light");

/** Keeps only known values, so an old or hand-edited entry can't break the page. */
export function parseLook(raw: string | null): Look {
  let v: { mode?: unknown; density?: unknown } = {};
  try {
    v = JSON.parse(raw ?? "{}") ?? {};
  } catch {}
  const choice = CHOICES.includes(v.mode as ModeChoice) ? (v.mode as ModeChoice) : DEFAULT_LOOK.choice;
  return {
    mode: shown(choice),
    choice,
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
export const LOOK_SCRIPT = `(function(){try{var v=JSON.parse(localStorage.getItem(${JSON.stringify(LOOK_KEY)})||"{}")||{};var h=document.documentElement;var m=v.mode==="light"||(v.mode==="system"&&!matchMedia("${DARK_DEVICE}").matches)?"light":"dark";if(location.pathname.indexOf("/view/")===0){var q=new URLSearchParams(location.search).get("mode");if(q==="light"||q==="dark")m=q}h.classList.toggle("dark",m==="dark");h.style.colorScheme=m;if(v.density==="compact")h.setAttribute("data-density","compact")}catch(e){}})()`;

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

export function setLook({ mode: choice, density }: { mode?: ModeChoice; density?: Density }) {
  current = { ...getLook(), ...(choice && { choice, mode: shown(choice) }), ...(density && { density }) };
  if (choice) pinned = null;
  try {
    localStorage.setItem(LOOK_KEY, JSON.stringify({ mode: current.choice, density: current.density }));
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

/** Also follows changes made in another tab, and the device while the choice is System. */
export function subscribeLook(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== LOOK_KEY) return;
    current = pin(parseLook(e.newValue));
    applyLook(current);
    listener();
  };
  const device = window.matchMedia(DARK_DEVICE);
  const onDevice = () => {
    const look = getLook();
    if (look.choice !== "system" || pinned) return;
    current = { ...look, mode: shown("system") };
    applyLook(current);
    listener();
  };
  window.addEventListener("storage", onStorage);
  device.addEventListener("change", onDevice);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
    device.removeEventListener("change", onDevice);
  };
}
