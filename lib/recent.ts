/*
 * What someone opened and searched for last, for the search. It stays in this browser:
 * nothing is sent anywhere. A page is kept as its address, so one that is gone is just
 * not shown. Words are kept behind a question mark.
 */
const KEY = "plain-recent";
const MOST = 12;
const NONE: string[] = [];

/* The page of one thing. The overviews and the groups are not things. */
const ONE = /^\/(?:products|screens|blocks|components|icons)\/[\w-]+(?:\/[\w-]+)?$/;

/* Words that led somewhere. */
const WORDS = /^\?\S.{0,39}$/;
const isKept = (one: unknown) => typeof one === "string" && (ONE.test(one) || WORDS.test(one));

let current: string[] | undefined;
const listeners = new Set<() => void>();

function read(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter(isKept).slice(0, MOST) : [];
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

/** Addresses and words, the last one first. */
export const getRecent = () => (current ??= read());
export const getServerRecent = () => NONE;
export const clearRecent = () => write([]);

/** The address of a page, or words with a question mark before them. */
export function addRecent(one: string) {
  if (!isKept(one)) return;
  /* Read again, because another tab may have added some. */
  const list = read();
  if (list[0] !== one) write([one, ...list.filter((other) => other !== one)].slice(0, MOST));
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
