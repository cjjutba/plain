/*
 * Sends what lib/note.ts counts to PostHog, in the EU. It is our own and not their library, because that one is 60 KB
 * or more, keeps an id in the browser and collects what we don't want. Here only what is written out is sent.
 *
 * Nothing is kept in the browser. PostHog turns the visitor's address, browser and the day into a number that
 * changes every night ("Cookieless server hash mode" in the settings of the project, which has to be on). So the steps of one day
 * belong together, and nobody is followed to the next.
 */
import { MEASURE_KEY, type Notes } from "./note";
import { KIT_VERSION, PRO_URL, SITE_URL } from "./site";

const SEND_TO = "https://eu.i.posthog.com/i/v0/e/";
/* A page that goes wrong again and again must not use up the month. */
const MOST = 200;
/* Going through a long list leaves room for what matters more, such as the checkout and errors. */
const MOST_LOOKS = 150;
const LOOKS = new Set(["$pageview", "item opened"]);
const MOST_ERRORS = 5;

/** False on every copy but the one at SITE_URL, in tests, in the frames of previews, and for someone who said no in any way. */
export function wanted() {
  const { webdriver, doNotTrack, globalPrivacyControl } = navigator as Navigator & { globalPrivacyControl?: boolean };
  return location.origin === new URL(SITE_URL).origin && window.top === window && !webdriver && !globalPrivacyControl && doNotTrack !== "1";
}

const browserOf = (agent: string) =>
  /Edg\//.test(agent) ? "Microsoft Edge" : /OPR\//.test(agent) ? "Opera" : /Firefox\/|FxiOS\//.test(agent) ? "Firefox" : /Chrome\/|CriOS\//.test(agent) ? "Chrome" : /Safari\//.test(agent) ? "Safari" : "Other";

let sent = 0;
function post(event: string, properties: Record<string, unknown>, at = location.pathname) {
  if (!MEASURE_KEY || !wanted() || sent >= (LOOKS.has(event) ? MOST_LOOKS : MOST)) return;
  sent++;
  const agent = navigator.userAgent;
  const path = pathOf(at);
  const body = JSON.stringify({
    api_key: MEASURE_KEY,
    event,
    timestamp: new Date().toISOString(),
    properties: {
      distinct_id: "$posthog_cookieless",
      $cookieless_mode: true,
      $process_person_profile: false,
      $raw_user_agent: agent,
      $host: location.host,
      /* Never what is after ? or #, where a checkout, a code or typed words can be. */
      $pathname: path,
      $current_url: location.origin + path,
      $browser: browserOf(agent),
      $device_type: innerWidth < 640 ? "Mobile" : innerWidth < 1024 ? "Tablet" : "Desktop",
      $lib: "web",
      /* So a chart can show what was before a release next to what came after it. */
      release: KIT_VERSION,
      ...properties,
    },
  });
  /* It is still sent when the page closes. As plain text it needs no question ahead, and the answer doesn't matter. */
  try {
    fetch(SEND_TO, { method: "POST", mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer", keepalive: true, body }).catch(() => {});
  } catch {}
}

/* What has a number or a sign in it could be an email, a key or a phone number. The privacy page says that the words are sent. */
const PLAIN_WORDS = /^[\p{L} ]{2,40}$/u;

export function send<Name extends keyof Notes>(name: Name, what: Notes[Name]) {
  if ("words" in what) {
    const words = what.words.trim().toLowerCase();
    return PLAIN_WORDS.test(words) ? post(name, { words }) : undefined;
  }
  /* What to save can come out of an address (?save=), so it is held to the same rule as a page. */
  post(name, "item" in what ? { ...what, item: pathOf(`/${what.item}`).slice(1) } : what);
}

let first = true;
const CAMPAIGN = ["utm_source", "utm_medium", "utm_campaign"];
/** A page that opened, by its path and what was after ? then, which can be a moment ago. */
export function sendPage(path = location.pathname, search = location.search) {
  const from: Record<string, string> = {};
  if (first) {
    /* Only which site it was, never the page there. */
    const origin = URL.canParse(document.referrer) ? new URL(document.referrer) : undefined;
    const outside = origin && origin.host !== location.host ? origin : undefined;
    from.$referrer = outside?.origin ?? "$direct";
    from.$referring_domain = outside?.host ?? "$direct";
    const query = new URLSearchParams(search);
    for (const name of CAMPAIGN) if (/^[\w.-]{1,60}$/.test(query.get(name) ?? "")) from[name] = query.get(name)!;
  }
  first = false;
  post("$pageview", from, path);
}

/** The items a copied text installs, as a command alone or inside a longer text such as the prompt for an agent. Nothing for any other text, and the text itself is never sent. */
export function installIn(text: string): Notes["install copied"] | undefined {
  const [whole, items] = /(?:npx|pnpm dlx|yarn dlx|bunx --bun|bunx) shadcn@latest add (@plain-(?:ui|pro)\/[a-z0-9-]+(?: @plain-(?:ui|pro)\/[a-z0-9-]+)*)/.exec(text) ?? [];
  return whole && items ? { items: items.slice(0, 200), pro: items.includes("@plain-pro/"), as: whole === text.trim() ? "command" : "text" } : undefined;
}

/** The demo a link opens, by the same name wherever it opens: at an address of its own, at the shared one of all demos, or under /try. */
export function demoOf({ hostname, pathname, search }: { hostname: string; pathname: string; search: string }) {
  const short = (name?: string) => (name && /^[a-z0-9-]{1,60}$/.test(name) ? name.replace(/-app$/, "") : undefined);
  if (hostname === location.hostname) return short(/^\/try\/([^/]+)$/.exec(pathname)?.[1]);
  const shared = PRO_URL && URL.canParse(PRO_URL) ? new URL(PRO_URL).hostname : "";
  /* A product starts at /preview?to=/<its name in the code>/..., and anything else ends with its own name. */
  if (shared && hostname === shared) return short(new URLSearchParams(search).get("to")?.split("/")[1] || pathname.split("/").at(-1));
  /* demos.plainui.dev and booking.plainui.dev are beside each other. */
  const beside = shared.slice(shared.indexOf("."));
  return beside.length > 1 && hostname.endsWith(beside) && hostname !== new URL(SITE_URL).hostname ? short(hostname.slice(0, -beside.length)) : undefined;
}

/** Our own pages are small letters, numbers and dashes. An address that is not could be anything someone typed. */
export const pathOf = (path: string) => (/^\/[a-z0-9/-]{0,150}$/.test(path) && !/(?=[a-f-]*\d)[a-f0-9-]{20,}/.test(path) ? path : "/other");

/**
 * Takes out of an error what could belong to a person. Browsers quote the data they stumbled over, so text in quotes goes, but for
 * the name of a property. So does every word with a number or an @, and what is after a ?. React's "#418" stays.
 */
export const clean = (text: string) =>
  text
    /* First, because the rest is slow on a very long text. */
    .slice(0, 600)
    .replace(/"[^"]*("|$)/g, "[text]")
    .replace(/(^|[\s(:,])(['`])(?![\w$]{1,40}\2)[^'`]*(\2|$)/g, "$1[text]")
    .replace(/\S+/g, (word) => (/^#\d{1,3}\W?$/.test(word) ? word : /[\d@%]/.test(word) ? "[value]" : word.replace(/\?.*/, "")))
    .slice(0, 300);

/* Chrome writes "at name (address:line:column)", the others "name@address:line:column". */
const FRAME = /^\s*(?:at (?:(.*?) \()?|(.*?)@)((?:https?|[\w-]+-extension):\/\/.*?):(\d+):(\d+)\)?$/;
function framesOf(stack: string) {
  return stack.slice(0, 20_000).split("\n").flatMap((line) => {
    if (line.length > 500) return [];
    const [, one, two, address, lineno, colno] = FRAME.exec(line) ?? [];
    return address ? [{ address, name: one || two || "?", lineno: Number(lineno), colno: Number(colno) }] : [];
  });
}

/* The browser says these by itself, or stopped something that was no longer wanted. */
const NOISE = /^(?:ResizeObserver loop|Script error\.?$)/;
const seen = new Set<string>();
/* What a browser stops by itself is an error of another kind, but has the same parts. */
const isError = (error: unknown): error is Error => typeof error === "object" && error !== null && "name" in error && "message" in error && typeof error.name === "string" && typeof error.message === "string";

export function sendError(error: unknown, handled = false) {
  try {
    const real = isError(error) ? error : undefined;
    const type = clean(real?.name || "Error");
    /* A thrown thing that is no error could be anything, so it is not read. */
    const value = real ? clean(real.message) : typeof error === "string" ? clean(error) : "Something that is not an error was thrown";
    if (type === "AbortError" || NOISE.test(value)) return;
    const frames = framesOf(real?.stack ?? "");
    /* An extension of the visitor's browser broke, not the site. */
    if (frames.length && !frames.some(({ address }) => address.startsWith(location.origin))) return;
    const same = `${type}: ${value}`;
    if (seen.has(same) || seen.size >= MOST_ERRORS) return;
    seen.add(same);
    post("$exception", {
      $exception_level: "error",
      /* The names in our files change with every build, so the words keep one error together. */
      $exception_fingerprint: same,
      $exception_list: [
        {
          type,
          value,
          mechanism: { handled, synthetic: !real },
          ...(frames.length && {
            stacktrace: {
              type: "raw",
              /* PostHog reads it from the outside in: the line that threw is last. */
              frames: frames.slice(0, 30).reverse().map(({ address, name, lineno, colno }) => ({
                platform: "custom",
                lang: "javascript",
                function: name.slice(0, 80),
                filename: address.startsWith(location.origin) ? address.slice(location.origin.length).split(/[?#]/)[0] : "[another site]",
                lineno,
                colno,
                resolved: true,
                in_app: address.startsWith(location.origin),
              })),
            },
          }),
        },
      ],
    });
  } catch {
    /* Reporting an error must never be one. */
  }
}

/** What a press on a link to the prices came from: beside a thing of the library, the sale, the rest of a page, or the bar and the menus around it. */
const pricesFrom = (link: Element): Notes["prices pressed"]["from"] =>
  link.closest("[data-item-view], [data-dock], [data-product]") ? "item" : link.closest("aside[aria-label='Offer']") ? "offer" : link.closest("main") ? "page" : "menu";

/** A press on a card in a list of recommendations, which has `data-recommended` around its cards. The place starts at 1. */
function recommended(link: HTMLAnchorElement): Notes["recommendation opened"] | undefined {
  /* By the links and not by `data-item`, which the card of a whole product doesn't have: it opens as a page. */
  const list = link.matches("[data-item-link]") && link.closest("[data-recommended]");
  const item = pathOf(link.pathname).slice(1);
  return list && item !== "other" ? { item, place: [...list.querySelectorAll("[data-item-link]")].indexOf(link) + 1 } : undefined;
}

/** Listens for what no part of the site has to tell: copied installs, opened demos, links to the prices, recommendations and errors. */
export function listen() {
  const opened = (e: MouseEvent) => {
    /* 1 is the wheel, which opens a new tab. 2 only opens a menu. */
    if (e.button > 1) return;
    const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
    const demo = link && demoOf(link);
    if (demo) send("demo opened", { demo });
    if (!link || link.hostname !== location.hostname) return;
    if (link.pathname === "/pricing" && location.pathname !== "/pricing") send("prices pressed", { from: pricesFrom(link) });
    const next = recommended(link);
    if (next) send("recommendation opened", next);
  };
  const broke = (e: ErrorEvent) => sendError(e.error ?? e.message);
  const refused = (e: PromiseRejectionEvent) => sendError(e.reason);
  /* A copy that code makes tells nobody, so this looks at it on the way. The kit's button is not ours to change here. */
  const { clipboard } = navigator;
  const copy = clipboard?.writeText;
  if (clipboard)
    clipboard.writeText = (text) => {
      const done = copy.call(clipboard, text);
      done.then(
        () => {
          const install = installIn(text);
          if (install) send("install copied", install);
        },
        () => {},
      );
      return done;
    };
  /* On the window, so before React: a card that opens in place has changed the address by the time `document` hears the press. */
  window.addEventListener("click", opened, true);
  window.addEventListener("auxclick", opened, true);
  window.addEventListener("error", broke);
  window.addEventListener("unhandledrejection", refused);
  return () => {
    if (clipboard) clipboard.writeText = copy;
    window.removeEventListener("click", opened, true);
    window.removeEventListener("auxclick", opened, true);
    window.removeEventListener("error", broke);
    window.removeEventListener("unhandledrejection", refused);
  };
}
