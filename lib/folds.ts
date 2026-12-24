/*
 * The groups someone folded in the sidebar of the docs. They live in
 * localStorage, so they stay folded from page to page and after a reload.
 * A group is named by its section and its id: "components/forms".
 *
 * FOLD_SCRIPT runs in <head> before the first paint. The page arrives with every
 * group open, so without it a folded one would show and then snap shut.
 */
export const FOLD_KEY = "plain-sidebar";
const STYLE_ID = "plain-folds";
const NAME = /^[\w/-]+$/;
const NONE: readonly string[] = [];

/** Keeps only names, so an old or hand-edited entry can't break the page. */
export function parseFolds(raw: string | null): readonly string[] {
  try {
    const saved: unknown = JSON.parse(raw ?? "[]");
    return Array.isArray(saved) ? saved.filter((one): one is string => typeof one === "string" && NAME.test(one)) : NONE;
  } catch {
    return NONE;
  }
}

/* The same check as above, inlined for <head>. The group you are in stays open. */
export const FOLD_SCRIPT = `(function(){try{var v=JSON.parse(localStorage.getItem(${JSON.stringify(FOLD_KEY)})||"[]");if(!Array.isArray(v))return;var c=v.filter(function(n){return typeof n==="string"&&${NAME}.test(n)}).map(function(n){return '[data-fold="'+n+'"]:not([data-here]) [data-slot=collapsible-content]{display:none}'}).join("");if(!c)return;var s=document.createElement("style");s.id=${JSON.stringify(STYLE_ID)};s.textContent=c;document.head.appendChild(s)}catch(e){}})()`;

/** Once the sidebar runs it folds by itself, and the style from FOLD_SCRIPT would keep a group shut for good. */
export const dropFoldStyle = () => document.getElementById(STYLE_ID)?.remove();

let current: readonly string[] | null = null;
const listeners = new Set<() => void>();

export function getFolds() {
  if (!current) {
    try {
      current = parseFolds(localStorage.getItem(FOLD_KEY));
    } catch {
      current = NONE;
    }
  }
  return current;
}
export const getServerFolds = () => NONE;

export function setFolded(name: string, folded: boolean) {
  const rest = getFolds().filter((one) => one !== name);
  current = folded ? [...rest, name] : rest;
  try {
    localStorage.setItem(FOLD_KEY, JSON.stringify(current));
  } catch {}
  listeners.forEach((listener) => listener());
}

/** Also follows changes made in another tab. */
export function subscribeFolds(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== FOLD_KEY) return;
    current = parseFolds(e.newValue);
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}
