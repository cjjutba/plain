import { WHO_COOKIE } from "@/lib/accounts";

/*
 * Who is here, for the header and the home page. MEMBER_SCRIPT in lib/member-script.ts puts it on
 * <html> before the first paint, and this puts it there again after each change.
 */

/** "in" is for the moment after signing in, before the account server has said whether they have Pro. */
export type Who = "visitor" | "in" | "free" | "pro";

/** What the round button in the header shows: the picture from Google, or else the first letters. */
export type Face = { letters: string; /** Its address. */ picture?: string; /** The picture itself, so the next page needs no connection for it. */ image?: string; /** When the account last answered. */ at?: number };

declare global {
  interface Window {
    /** MEMBER_SCRIPT. Without a face it takes the one the browser kept. */
    plainMember?: (arriving: boolean, face?: Face | null) => void;
  }
}

/** Google sends people here, signed in, before the cookie below says so. */
let arrived = typeof window !== "undefined" && window.location.pathname === "/signin" && new URLSearchParams(window.location.search).has("done");

/*
 * The account server leaves a cookie that says only this, so the header needs no question
 * to be right. It opens nothing: what belongs to someone is asked for with another cookie.
 */
export const whoNow = (): Who => (WHO_COOKIE.exec(document.cookie)?.[1] as Who) ?? (arrived ? "in" : "visitor");

const EVENT = "plain:who";
export const tellWho = () => window.dispatchEvent(new Event(EVENT));

/** From the moment someone signed in, until the server said who they are. */
export function arriving(on: boolean) {
  arrived = on;
  tellWho();
}

export function onWho(changed: () => void) {
  /* Someone can sign in or out in another tab, or come back to a page the browser kept. */
  const all = [EVENT, "focus", "storage", "pageshow"];
  all.forEach((one) => window.addEventListener(one, changed));
  return () => all.forEach((one) => window.removeEventListener(one, changed));
}

export const showWho = (face: Face | null) => window.plainMember?.(arrived, face);
