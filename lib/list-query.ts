/*
 * The words a list page is filtered by. They are in its address, as ?q=, so a
 * link and the Back button keep them. The search writes them while someone types,
 * and components/site/library-list.tsx shows what they leave.
 */
export type ListPage = {
  kind: "screen" | "block";
  /** The name of the one group the page shows. */
  group?: string;
};

let page: ListPage | null = null;
const listeners = new Set<() => void>();
const say = () => listeners.forEach((listener) => listener());

/** The list page that is open. It says so itself, and takes it back when it goes. */
export function setListPage(next: ListPage) {
  page = next;
  say();
  return () => {
    if (page !== next) return;
    page = null;
    say();
  };
}
export const getListPage = () => page;
export function subscribeListPage(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const readListQuery = () => (page ? (new URLSearchParams(location.search).get("q") ?? "") : "");

export function writeListQuery(words: string) {
  const params = new URLSearchParams(location.search);
  const next = words.trim();
  if (!page || next === (params.get("q") ?? "")) return;
  if (next) params.set("q", next);
  else params.delete("q");
  const rest = params.toString();
  try {
    window.history.replaceState(null, "", `${location.pathname}${rest ? `?${rest}` : ""}${location.hash}`);
  } catch {
    /* Safari refuses when it was asked very often. The next letter tries again. */
  }
}
