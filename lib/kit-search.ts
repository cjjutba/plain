/*
 * One search over the whole kit: components, blocks, screens and icons. The
 * MCP server uses it, so an agent that asks for a sign in finds the screen and
 * does not build one from inputs.
 *
 * Words match as whole words. "shipping" does not find what "pin" is for.
 */
import { BLOCKS } from "@/lib/blocks";
import { CATEGORIES, COMPONENTS } from "@/lib/catalog";
import { ICONS, iconStyles, searchIcons } from "@/lib/icons";
import { SCREENS } from "@/lib/screens";
import { SITE_URL } from "@/lib/site";

export type HitKind = "component" | "block" | "screen" | "icon";

export type Hit = {
  /** Registry name. An icon is icon-<name>. */
  name: string;
  title: string;
  kind: HitKind;
  category: string;
  description: string;
  url: string;
  score: number;
};

/** What people call things, by the registry names it should find, best first. The filter in the docs sidebar reads it too. */
export const ALIASES: Record<string, string[]> = {
  /* actions and overlays */
  modal: ["dialog", "alert-dialog", "sheet"],
  popup: ["popover", "dialog", "hover-card"],
  "pop up": ["popover", "dialog", "hover-card"],
  confirm: ["alert-dialog", "danger-zone"],
  "confirm delete": ["alert-dialog", "danger-zone"],
  dropdown: ["dropdown-menu", "select", "combobox"],
  menu: ["dropdown-menu", "context-menu", "menubar", "navigation-menu"],
  "right click": ["context-menu"],
  snackbar: ["toast"],
  notification: ["notification-panel", "toast", "alert", "inbox-screen", "focus-issues-screen"],
  banner: ["alert"],
  drawer: ["drawer", "sheet", "detail-panel"],
  "side panel": ["sheet", "detail-panel", "drawer"],
  "bottom sheet": ["drawer"],
  "command palette": ["command"],
  cmdk: ["command"],
  shortcut: ["kbd"],
  hotkey: ["kbd"],
  hint: ["tooltip"],
  clipboard: ["copy-button"],
  /* forms */
  typeahead: ["autocomplete", "combobox"],
  autosuggest: ["autocomplete", "combobox"],
  picker: ["select", "combobox", "date-picker"],
  datepicker: ["date-picker", "calendar"],
  date: ["date-picker", "calendar"],
  "date range": ["date-picker", "calendar"],
  otp: ["input-otp", "verify-code"],
  pin: ["input-otp"],
  "verification code": ["verify-code", "input-otp"],
  "two factor": ["verify-code", "input-otp"],
  "2fa": ["verify-code", "input-otp"],
  textbox: ["input", "textarea"],
  "text field": ["input", "textarea"],
  "email input": ["input", "field"],
  "password input": ["input", "field"],
  "number input": ["number-field"],
  range: ["slider"],
  radio: ["radio-group"],
  upload: ["file-upload"],
  dropzone: ["file-upload"],
  "file picker": ["file-upload"],
  validation: ["form", "field"],
  error: ["field", "form", "alert", "status-screen"],
  search: ["search-field", "command", "combobox"],
  chip: ["badge", "tag-input"],
  tag: ["badge", "tag-input"],
  pill: ["badge", "tabs"],
  "segmented control": ["tabs", "toggle-group"],
  /* data and layout */
  loader: ["spinner", "skeleton", "progress"],
  loading: ["spinner", "skeleton", "progress"],
  placeholder: ["skeleton", "empty-state"],
  grid: ["data-table", "table"],
  datagrid: ["data-table"],
  wizard: ["stepper", "onboarding-screen"],
  steps: ["stepper", "setup-checklist"],
  splitter: ["resizable"],
  panes: ["resizable"],
  slideshow: ["carousel"],
  slider: ["slider", "carousel"],
  gauge: ["meter", "progress"],
  status: ["badge", "avatar", "timeline"],
  kpi: ["stat", "analytics"],
  metric: ["stat", "analytics"],
  "file tree": ["tree-view"],
  divider: ["separator"],
  "no results": ["empty-state"],
  snippet: ["code-block"],
  expand: ["accordion", "collapsible"],
  expandable: ["accordion", "collapsible", "tree-view"],
  faq: ["accordion"],
  profile: ["avatar", "settings-group"],
  "page numbers": ["pagination"],
  "next page": ["pagination"],
  "load more": ["pagination", "spinner"],
  nav: ["sidebar", "app-shell", "navigation-menu", "breadcrumb"],
  navbar: ["navigation-menu", "menubar"],
  /* parts of an app and whole pages */
  "sign in": ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  signin: ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  "log in": ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  login: ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  authentication: ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  auth: ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  "sign out": ["app-shell"],
  signout: ["app-shell"],
  "log out": ["app-shell"],
  logout: ["app-shell"],
  "sign up": ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  signup: ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  register: ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  registration: ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  "create account": ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  "reset password": ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  "password reset": ["pill-auth-screen", "grid-auth-screen", "panel-auth-screen", "provider-buttons"],
  "magic link": ["panel-auth-screen", "lilac-auth-screen"],
  oauth: ["provider-buttons"],
  sso: ["provider-buttons", "grid-auth-screen", "panel-auth-screen"],
  "social login": ["provider-buttons"],
  kanban: ["board", "board-screen", "wallpaper-board-screen"],
  "kanban board": ["board", "board-screen", "wallpaper-board-screen"],
  chart: ["analytics", "overview-screen", "stat", "violet-analytics-screen"],
  graph: ["analytics", "overview-screen", "violet-analytics-screen"],
  report: ["analytics", "overview-screen", "violet-analytics-screen"],
  dashboard: ["overview-screen", "analytics", "stat", "violet-analytics-screen", "meadow-home-screen"],
  pricing: ["plan-picker", "plans-screen", "billing"],
  plan: ["plan-picker", "plans-screen", "billing"],
  subscription: ["billing", "plan-picker", "plans-screen"],
  invoice: ["billing"],
  "payment method": ["billing"],
  payment: ["billing", "plan-picker"],
  chat: ["chat-thread", "chat-composer", "chat-screen", "composer"],
  chatbot: ["chat-screen", "chat-thread", "chat-composer"],
  message: ["chat-thread", "comments", "inbox-screen", "plum-chat-screen"],
  "message input": ["chat-composer", "composer", "chat-screen"],
  "message box": ["chat-composer", "composer", "chat-screen"],
  "typing indicator": ["chat-thread"],
  prompt: ["chat-composer", "composer", "ask-screen"],
  assistant: ["ask-screen", "chat-screen", "agent-steps"],
  "tool call": ["agent-steps", "approval-card"],
  permission: ["approval-card", "team-members"],
  member: ["team-members"],
  invite: ["team-members"],
  role: ["team-members"],
  preferences: ["settings-screen", "settings-group"],
  account: ["settings-screen", "settings-group"],
  "delete account": ["danger-zone"],
  "api key": ["api-keys"],
  token: ["api-keys"],
  schedule: ["event-calendar", "calendar-screen", "pastel-calendar-screen"],
  scheduling: ["event-calendar", "calendar-screen", "date-picker", "pastel-calendar-screen"],
  event: ["event-calendar", "calendar-screen", "pastel-calendar-screen"],
  agenda: ["event-calendar", "calendar-screen", "pastel-calendar-screen"],
  layout: ["app-shell"],
  shell: ["app-shell"],
  "getting started": ["setup-checklist", "onboarding-screen"],
  activity: ["activity-feed", "timeline"],
  feed: ["activity-feed", "timeline"],
  history: ["activity-feed", "timeline"],
  "audit log": ["activity-feed"],
  discussion: ["comments"],
  filter: ["issue-table", "data-table"],
  ticket: ["issues-screen", "issue-detail-screen", "board", "focus-issues-screen", "thread-issue-screen", "linen-support-screen"],
  task: ["board", "issues-screen", "issue-detail-screen", "charcoal-timeline-screen", "rainbow-projects-screen", "focus-issues-screen"],
  todo: ["board", "setup-checklist", "checkbox"],
  "issue tracker": ["focus-issues-screen", "thread-issue-screen", "issue-table"],
  "bug tracker": ["focus-issues-screen", "thread-issue-screen", "issue-table"],
  "project management": ["charcoal-timeline-screen", "rainbow-projects-screen", "meadow-home-screen"],
  gantt: ["charcoal-timeline-screen"],
  "mail client": ["orchid-mail-screen"],
  "email client": ["orchid-mail-screen"],
  "team chat": ["plum-chat-screen", "chat-thread"],
  crm: ["record-crm-screen"],
  "help desk": ["linen-support-screen"],
  helpdesk: ["linen-support-screen"],
  "customer support": ["linen-support-screen"],
  wiki: ["paper-docs-screen"],
  notes: ["paper-docs-screen"],
  "file manager": ["stone-files-screen", "tree-view"],
  "file browser": ["stone-files-screen", "tree-view"],
  spreadsheet: ["apricot-table-screen", "data-table"],
  ecommerce: ["counter-orders-screen"],
  "order management": ["counter-orders-screen"],
  "404": ["status-screen"],
  "not found": ["status-screen", "empty-state"],
  "error page": ["status-screen"],
  "status page": ["status-screen"],
  "status screen": ["status-screen"],
};

/* These also describe a part with a name of its own. "Toast message" is a toast and "status badge" is a badge. */
const LOOSE = new Set(["message", "status"]);

/* Words that say nothing about what is wanted. They still count inside an alias, as "in" does in "sign in". */
const FILLER = new Set("a an and are as at be by can for from i in into is it me my need of on or our out page should some that the their this to ui up use want we when with you component components block blocks screen screens".split(" "));

/* "Messages" and "message" are one word, and so are "uploading" and "upload". */
const single = (word: string) => (word.length > 3 && word.endsWith("ies") ? `${word.slice(0, -3)}y` : word.length > 3 && /[^s]s$/.test(word) ? word.slice(0, -1) : word);
const stem = (word: string) => single(word).replace(/^(\w{4,})ing$/, "$1");
const wordsOf = (text: string) => text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map(stem);
const contains = (words: string[], phrase: string[]) => words.some((_, at) => phrase.every((p, n) => words[at + n] === p));

type Entry = Omit<Hit, "score"> & { names: string[][]; meanings: Set<string>; about: Set<string>; notes: Set<string> };

const entry = (hit: Omit<Hit, "score">, notes: string[] = [], meanings = ""): Entry => ({
  ...hit,
  names: [wordsOf(hit.name.replace(/-screen$/, "")), wordsOf(hit.title)],
  meanings: new Set(wordsOf(meanings)),
  about: new Set(wordsOf(`${hit.description} ${hit.category}`)),
  notes: new Set(wordsOf(notes.join(" "))),
});

/* Components, then blocks, then screens, then icons: the order of a tie. */
const ENTRIES: Entry[] = [
  ...COMPONENTS.map((c) =>
    entry({ name: c.name, title: c.title, kind: "component", category: CATEGORIES.find((g) => g.id === c.category)!.id, description: c.description, url: `${SITE_URL}/components/${c.name}` }, [...c.notes, ...(c.styling ?? [])]),
  ),
  ...BLOCKS.map((b) => entry({ name: b.name, title: b.title, kind: "block", category: b.category, description: b.description, url: `${SITE_URL}/blocks/${b.name}` }, b.notes)),
  ...SCREENS.map((s) => entry({ name: s.name, title: s.title, kind: "screen", category: s.category, description: s.description, url: `${SITE_URL}/screens/${s.name}` }, s.notes)),
  ...ICONS.map((i) =>
    entry({ name: `icon-${i.name}`, title: i.title, kind: "icon", category: i.category, description: `An animated icon, in ${iconStyles()}. Also found as ${i.words.split(" ").join(", ")}.`, url: `${SITE_URL}/icons/${i.name}` }, [], i.words),
  ),
];

/* These name a part, but in a longer question they describe a page: "login screen with password input". */
const WHOLE = new Set(["email input", "password input"]);

const ALIAS_LIST = Object.entries(ALIASES).map(([phrase, names]) => ({ phrase: wordsOf(phrase), loose: LOOSE.has(phrase), names }));

/** Everything in the kit that fits a few words, best first. A name beats another name for it, and both beat a description. */
export function searchKit(query: string, limit = 8): Hit[] {
  const asked = wordsOf(query);
  if (!asked.length) return [];
  const words = asked.filter((w) => !FILLER.has(w));
  const wantsIcon = words.includes("icon");
  const exact = asked.join(" ");

  const boosted = new Map<string, number>();
  for (const { phrase, loose, names } of ALIAS_LIST)
    if (contains(asked, phrase) && !(WHOLE.has(phrase.join(" ")) && words.length > phrase.length)) names.forEach((name, at) => boosted.set(name, Math.max(boosted.get(name) ?? 0, (loose && asked.length > 1 ? 20 : 60) + phrase.length * 10 - at * 8)));

  const score = (e: Entry) => {
    if (e.kind === "icon") {
      /* An icon only when it is asked for, or when its own name is. Otherwise all of them would crowd out the parts. */
      const named = words.filter((w) => w !== "icon" && e.names[0].includes(w)).length;
      const meant = words.filter((w) => w !== "icon" && e.about.has(w)).length;
      if (wantsIcon) return named * 90 + meant * 30;
      if (e.names.some((n) => n.slice(n[0] === "icon" ? 1 : 0).join("") === asked.join(""))) return 50;
      /* What it means, "logout" or "gear", after everything else that fits. */
      return words.length === 1 && e.meanings.has(words[0]) ? 1 : 0;
    }
    let total = boosted.get(e.name) ?? 0;
    if (e.names.some((n) => n.join(" ") === exact)) total += 200;
    else if (words.length > 1 && e.names.some((n) => contains(n, words))) total += 80;
    for (const w of words) {
      if (e.names.some((n) => n.includes(w))) total += 40;
      else if (w.length > 3 && e.names.some((n) => n.some((part) => part.startsWith(w)))) total += 20;
      if (e.about.has(w)) total += 10;
      if (e.notes.has(w)) total += 4;
    }
    return total;
  };

  const scored = ENTRIES.map((e) => ({ e, s: score(e) })).sort((a, b) => b.s - a.s);
  /* A tenth of the best score is a word in passing, not an answer. */
  const floor = (scored[0]?.s ?? 0) / 10;
  const found = scored.filter((x) => x.s > 0 && (x.s >= floor || x.e.kind === "icon"));
  /* Nothing in words of ours, so ask the icon search, which also takes the start of a word. */
  if (!found.length) {
    const near = new Set(searchIcons(words.join(" ") || query, limit).map((i) => `icon-${i.name}`));
    found.push(...scored.filter((x) => near.has(x.e.name)).map((x) => ({ ...x, s: 1 })));
  }
  return found
    .slice(0, limit)
    .map(({ e: { name, title, kind, category, description, url }, s }) => ({ name, title, kind, category, description, url, score: s }));
}
