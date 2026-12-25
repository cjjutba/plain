import { keepFace, keepImage } from "./face";
import { arriving } from "./member";

/** What the account server answers. It never throws: a failure has `error`, with words to show. */
export type Answer<T> = { ok: true; status: number; data: T } | { ok: false; status: number; error: string };

export async function call<T = unknown>(path: string, method = "GET", body?: unknown): Promise<Answer<T>> {
  try {
    /* What someone changed still arrives when they leave the page right after. */
    const response = await fetch(`/api/${path}`, { method, keepalive: method !== "GET", headers: body === undefined ? undefined : { "Content-Type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
    const data = await response.json().catch(() => undefined);
    if (response.ok && data) return { ok: true, status: response.status, data };
    return { ok: false, status: response.status, error: typeof data?.error === "string" ? data.error : "That didn't work. Try again in a minute." };
  } catch {
    return { ok: false, status: 0, error: "We can't reach Plain. Check your connection and try again." };
  }
}

export type Account = { email: string; /** Both come from Google. */ name?: string; picture?: string; news: boolean; pro: boolean; bought: boolean; saved: string[] };
type Renewal = { state: "on" | "off" | "failed" | "ended"; until: string };
export type Purchase = {
  email: string;
  pro: boolean;
  key?: string;
  plan?: "once" | "yearly";
  since?: string;
  renewal?: Renewal;
  /** The yearly plan someone had before they paid once, while it still runs. */
  yearly?: Renewal;
  receipts: { id: string; date: string; amount: number; currency: string; refunded: boolean }[];
};

const dates = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const dateOf = (text: string) => dates.format(new Date(text));
export const moneyOf = (cents: number, currency: string) => new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100);

/*
 * What someone wanted before they signed in. The link in the email can open in another
 * tab, so it waits in the browser and not in the address.
 */
export type Plan = "once" | "yearly";
export type Wish = { next?: string; news?: boolean; save?: string; buy?: Plan };
const WISH = "plain-joining";

export function keepWish(wish: Wish) {
  try {
    localStorage.setItem(WISH, JSON.stringify({ ...wish, at: Date.now() }));
  } catch {
    /* Private windows can refuse. Then someone only lands on their account. */
  }
}

export function readWish(): Wish {
  try {
    const { at, ...wish } = JSON.parse(localStorage.getItem(WISH) ?? "{}");
    return Date.now() - at < 3_600_000 ? wish : {};
  } catch {
    return {};
  }
}
function takeWish(): Wish {
  const wish = readWish();
  try {
    localStorage.removeItem(WISH);
  } catch {}
  return wish;
}

/** The checkout opens for a form of ours, so this sends one. */
function goPay(plan: Plan) {
  const form = Object.assign(document.createElement("form"), { method: "post", action: "/api/buy", hidden: true });
  for (const [name, value] of [["plan", plan], ["needs", "account"]]) form.append(Object.assign(document.createElement("input"), { type: "hidden", name, value }));
  document.body.append(form);
  form.submit();
}

/** A page of ours, never another site. */
export function ownPage(path: string | null | undefined, origin = window.location.origin) {
  if (!path?.startsWith("/")) return undefined;
  /* It starts with a slash, so only a strange host such as "//:" can fail here. */
  if (!URL.canParse(path, origin)) return undefined;
  const url = new URL(path, origin);
  return url.origin === origin && !/^\/(signin|api)(\/|$)/.test(url.pathname) ? url.pathname + url.search + url.hash : undefined;
}

/** Signed in: does what was wanted, and opens the page someone came from. */
export async function arrive() {
  arriving(true);
  const { next, news, save, buy } = takeWish();
  await Promise.all([news && call("account/news", "PUT", { on: true }), save && call(`account/saved/${save}`, "PUT")]);
  /* The answer also leaves the cookie the header reads. */
  const account = await call<Account>("account");
  if (account.ok) {
    keepFace(account.data);
    /* The page after this one opens with the picture, when it comes in time. */
    await Promise.race([keepImage(), new Promise((over) => setTimeout(over, 800))]);
  }
  if (account.status === 401) arriving(false);
  /* Someone who has Pro already sees it, and doesn't pay twice. */
  if (buy) return account.ok && account.data.pro ? window.location.replace("/account") : goPay(buy);
  const to = ownPage(next) ?? "/account";
  /* Joining in a window: the page someone is on already only has to load again. */
  if (new URL(to, window.location.href).href === window.location.href) window.location.reload();
  else window.location.replace(to);
}
