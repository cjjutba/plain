/*
 * What someone opened last, for the search. It stays in this browser: nothing is
 * sent anywhere. Only addresses are kept, so a page that is gone is just not shown.
 */
const KEY = "plain-recent";
const MOST = 12;
const NONE: string[] = [];

/* The page of one thing. The overviews and the groups are not things. */
const ONE = /^\/(?:products|screens|blocks|components|icons)\/[\w-]+(?:\/[\w-]+)?$/;

let current: string[] | undefined;
const listeners = new Set<() => void>();

function read(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter((one) => typeof one === "string" && ONE.test(one)).slice(0, MOST) : [];
  } catch {
    return [];
  }
}

function write(next: string[]) {
  current = next;
  try {
    if (next.length) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
  } catch {}
  listeners.forEach((listener) => listener());
}

/** The addresses, the last one first. */
export const getRecent = () => (current ??= read());
export const getServerRecent = () => NONE;
export const clearRecent = () => write([]);

export function addRecent(path: string) {
  if (!ONE.test(path)) return;
  /* Read again, because another tab may have added some. */
  const list = read();
  if (list[0] !== path) write([path, ...list.filter((one) => one !== path)].slice(0, MOST));
}

export function subscribeRecent(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    current = undefined;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}
