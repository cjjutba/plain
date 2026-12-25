import type { Entry, EntryView, Kind } from "@/lib/library";

/*
 * The search of the site. It runs in the browser, on the list of lib/library.ts.
 *
 * Someone can ask for a name ("date picker"), for what other people call it
 * ("modal"), or for what they need ("payment failed"). A word with a typing
 * mistake is read as the nearest word there is.
 */
export type SectionId = "products" | "screens" | "blocks" | "components" | "icons" | "docs";
/** How the results are grouped, in the order of a tie. */
export const SECTIONS: { id: SectionId; label: string; /** "3 blocks" */ noun: string; kinds: Kind[] }[] = [
  { id: "products", label: "Products", noun: "products and flows", kinds: ["product", "flow"] },
  { id: "screens", label: "Screens", noun: "screens", kinds: ["set", "screen"] },
  { id: "blocks", label: "Blocks", noun: "blocks", kinds: ["block"] },
  { id: "components", label: "Components", noun: "components", kinds: ["component"] },
  { id: "icons", label: "Icons", noun: "icons", kinds: ["icon"] },
  { id: "docs", label: "Docs", noun: "docs", kinds: ["doc"] },
];
export const sectionOf = (kind: Kind) => SECTIONS.find((section) => section.kinds.includes(kind))!.id;

export type Hit = { entry: Entry; score: number; /** The step, page or state that was asked for. */ view?: EntryView };
export type Found = {
  /** Best first. */
  hits: Hit[];
  /** What was searched, when a word had a typing mistake. */
  fixed?: string;
  /** Nothing has all of the words. These have some of them. */
  loose?: boolean;
  /** Words to try, when there is nothing at all. */
  ideas?: string[];
};

const plain = (text: string) => text.toLowerCase().replaceAll("colour", "color").replaceAll(/['’]/g, "");
export const wordsOf = (text: string) => plain(text).split(/[^a-z0-9]+/).filter(Boolean);
/* "Payments" is "payment". */
export const single = (word: string) => (word.length > 4 && word.endsWith("ies") ? `${word.slice(0, -3)}y` : word.length > 3 && /[^s]s$/.test(word) ? word.slice(0, -1) : word);

/* "in" is a word of its own in "sign in", not the start of "insurance". */
const WHOLE = new Set(["in", "up", "on", "to", "an", "of"]);
/* These say nothing about what is wanted, when there are other words. */
const FILLER = new Set("a all an and are as at be by can do does for from got had has have how i is it me my need of on or our out some that the their this to ui want was we were when where with you your page screen screens".split(" "));
/* "bell icon" says what kind of thing is wanted. */
const KINDS: Record<string, SectionId> = Object.fromEntries(SECTIONS.flatMap(({ id }) => [[id, id], [id.slice(0, -1), id]]));
/* Two words for one thing. */
const SAME = [
  ["failed", "declined", "refused", "error"],
  ["login", "signin"],
  ["signup", "register"],
  ["delete", "remove"],
  ["cancel", "unsubscribe", "leave"],
  ["pay", "payment", "checkout"],
  ["photo", "picture", "image"],
  ["empty", "nothing"],
];
const SAME_AS = new Map<string, string[]>();
for (const group of SAME) for (const word of group) SAME_AS.set(word, [...(SAME_AS.get(word) ?? []), ...group.filter((other) => other !== word)]);

/** How well a word fits the one that was asked for, from 0 to 1. */
function fit(word: string, asked: string) {
  if (word === asked) return 1;
  if (WHOLE.has(asked)) return 0;
  if (single(word) === single(asked)) return 0.95;
  return word.startsWith(asked) ? 0.75 : 0;
}
const best = (words: string[], asked: string) => words.reduce((top, word) => Math.max(top, fit(word, asked)), 0);
const bestOf = (words: string[], asked: string) => Math.max(best(words, asked), ...(SAME_AS.get(asked) ?? []).map((other) => (words.includes(other) ? 0.6 : 0)));

type Ready = { entry: Entry; title: string[]; names: { words: string[]; place: number }[]; words: string[]; views: { view: EntryView; words: string[] }[]; from: string[]; text: string[] };
type Index = { all: Ready[]; /** Every word there is, and how often titles have it. */ words: Map<string, number> };

const made = new WeakMap<Entry[], Index>();
function indexOf(entries: Entry[]): Index {
  const known = made.get(entries);
  if (known) return known;
  const all = entries.map(
    (entry): Ready => ({
      entry,
      title: wordsOf(entry.title),
      names: (entry.names ?? []).map(([name, place]) => ({ words: wordsOf(name), place })),
      words: wordsOf(entry.words),
      views: (entry.views ?? []).map((view) => ({ view, words: wordsOf(view.label) })),
      from: wordsOf(entry.from),
      text: wordsOf(entry.text),
    }),
  );
  const words = new Map<string, number>();
  for (const one of all) {
    for (const word of [...one.words, ...one.names.flatMap((name) => name.words), ...one.views.flatMap((view) => view.words), ...one.from, ...one.text]) if (!words.has(word)) words.set(word, 0);
    for (const word of one.title) words.set(word, (words.get(word) ?? 0) + 1);
  }
  const index = { all, words };
  made.set(entries, index);
  return index;
}

/* A component of a product often has the name of a free one, and the free one comes first. */
const KIND: Record<Kind, number> = { product: 3, set: 2.5, flow: 2, screen: 1.5, block: 1, component: 1, doc: 0, icon: -2 };
const starts = (words: string[], asked: string[]) => asked.every((word, at) => (at < asked.length - 1 ? words[at] === word : words[at]?.startsWith(word)));

/** `need` is how many of the words have to fit. */
function rate(one: Ready, asked: string[], typed: string[], need: number): Hit | null {
  let score = 0;
  let fits = 0;
  /* "codeblock" is "code block". */
  const joined = typed.join("").length > 3 && !starts(one.title, typed) && one.title.join("").startsWith(typed.join(""));
  for (const word of joined ? [] : asked) {
    /* The start of a word in a sentence is chance. */
    const said = one.text.some((other) => single(other) === single(word)) ? 2 : 0;
    const top = Math.max(
      best(one.title, word) * 10,
      ...one.names.map((name) => best(name.words, word) * 6),
      best(one.words, word) * 5,
      ...one.views.map((view) => bestOf(view.words, word) * 5),
      best(one.from, word) * 3,
    );
    if (top + said > 0) fits++;
    score += top + said;
  }
  if (!joined && (!fits || fits < need)) return null;

  /* An icon is small beside a page with the same name. */
  if (one.title.join("") === typed.join("")) score += one.entry.kind === "icon" ? 15 : 40;
  else if (joined || starts(one.title, typed)) score += one.entry.kind === "icon" ? 10 : 25;
  else if (typed.length > 1 && one.title.join(" ").includes(typed.join(" "))) score += 12;
  /* "icons" is the page with all of them, also when an app has a page of that name. */
  /* A whole name beats the start of one, and the first thing it means beats the next. */
  score += Math.max(0, ...one.names.map((name) => (name.words.join(" ") === typed.join(" ") ? (KINDS[typed[0]] ? 60 : 26) : typed.join("").length > 2 && starts(name.words, typed) ? 14 : 0) - (name.place + 1) * 2));

  let view: EntryView | undefined;
  let top = 0;
  /* "popup membership offer" names the screen and then the state in it. */
  const left = asked.filter((word) => !best(one.title, word));
  for (const { view: at, words } of one.views) {
    const said = [asked, left].find((some) => some.length > 0 && some.every((word) => bestOf(words, word) > 0));
    if (!said) continue;
    const near = said.reduce((sum, word) => sum + bestOf(words, word), 0) / asked.length + (starts(words, typed) ? 1 : 0) - words.length / 100;
    if (near > top) [view, top] = [at, near];
  }
  /* One that shows it beats one that only says so. */
  if (view) score += top * 8 + (view.thumb ? 3 : 0);
  /* Its own name was meant, not a part of it. */
  if (starts(one.title, typed)) view = undefined;
  return { entry: one.entry, score: score + KIND[one.entry.kind] - (one.entry.pro && one.entry.kind === "component" ? 2.5 : 0), view };
}

/** Letters to add, drop, change or swap to get from one word to the other. */
function distance(a: string, b: string, limit: number) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let before: number[] = [];
  let last = Array.from({ length: b.length + 1 }, (_, at) => at);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const swap = i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? before[j - 2] + 1 : Infinity;
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), swap);
    }
    [before, last] = [last, row];
  }
  return last[b.length];
}

const isKnown = (index: Index, asked: string) => [...index.words.keys()].some((word) => fit(word, asked) > 0) || (asked.length > 3 && index.all.some((one) => one.title.join("").startsWith(asked)));

/** The word that was meant. A mistake in the first letters of a long word counts too, while it is being typed. */
function nearest(index: Index, asked: string, limit: number) {
  let found: { word: string; far: number } | undefined;
  for (const [word, uses] of index.words) {
    if (word.length < 3) continue;
    let far = distance(asked, word, limit);
    /* The end is not there yet. That is a little less sure. */
    if (word.length > asked.length && asked.length > 3) far = Math.min(far, 0.5 + Math.min(...[-1, 0, 1].map((more) => distance(asked, word.slice(0, asked.length + more), limit))));
    if (far > limit + 0.5) continue;
    /* People get the first letter right, and mean the names of things. */
    far += (word[0] === asked[0] ? 0 : 0.6) - Math.min(uses, 5) / 20;
    if (!found || far < found.far) found = { word, far };
  }
  if (found) return found.word;
  /* Letters left out: "btn", "clndr". */
  if (asked.length < 3) return undefined;
  const short = [...index.words].filter(([word, uses]) => {
    if (!uses || word[0] !== asked[0]) return false;
    let at = 0;
    for (const letter of word) if (letter === asked[at]) at++;
    return at === asked.length;
  });
  return short.sort(([a], [b]) => a.length - b.length)[0]?.[0];
}

const LIMIT = (word: string) => (word.length < 4 ? 0 : word.length < 7 ? 1 : 2);

export function find(entries: Entry[], query: string): Found {
  const typed = wordsOf(query);
  if (!typed.length) return { hits: [] };
  const index = indexOf(entries);
  const fixed = typed.map((word) => (word.length < 3 || KINDS[word] || isKnown(index, word) ? word : (nearest(index, word, LIMIT(word)) ?? word)));
  const real = fixed.filter((word) => !FILLER.has(word) && !KINDS[word]);
  const kinds = real.length ? fixed.flatMap((word) => KINDS[word] ?? []) : [];
  const asked = real.length ? real : fixed;
  /* "code block" is a name, and "dialog component" is the name "dialog". */
  const named = fixed.filter((word) => !KINDS[word]);
  const rated = (one: Ready, need: number) => {
    const whole = rate(one, asked, fixed, need);
    if (!whole) return [];
    /* All of it is its name, so the kind in it was not a wish. */
    if (kinds.length && one.title.join(" ") === fixed.join(" ")) return { ...whole, score: whole.score + 20 };
    if (!kinds.includes(sectionOf(one.entry.kind))) return whole;
    const short = rate(one, asked, named, need) ?? whole;
    const top = short.score > whole.score ? short : whole;
    return { ...top, score: top.score + 20 };
  };
  const run = (need: number) => index.all.flatMap((one) => rated(one, need)).sort((a, b) => b.score - a.score);

  const strict = run(asked.length);
  const hits = strict.length || asked.length < 2 ? strict : run(Math.ceil(asked.length / 2));
  if (!hits.length) return { hits, ideas: ideasFor(index, asked) };
  /* A word in passing is not an answer when there are real ones. */
  const floor = hits[0].score / 6;
  return { hits: hits.filter((hit) => hit.score >= floor), fixed: fixed.join(" ") === typed.join(" ") ? undefined : fixed.join(" "), loose: !strict.length };
}

/** The nearest words that name something. */
function ideasFor(index: Index, asked: string[]) {
  const word = asked.toSorted((a, b) => b.length - a.length)[0];
  if (word.length < 3) return [];
  return [...index.words]
    .filter(([other, uses]) => uses > 0 && other.length > 3)
    .map(([other]) => ({ other, far: distance(word, other, 9) / Math.max(word.length, other.length) - (other[0] === word[0] ? 0.1 : 0) }))
    .filter(({ far }) => far < 0.45)
    .sort((a, b) => a.far - b.far)
    .slice(0, 3)
    .map(({ other }) => other);
}

/** The hits by section, the one with the best hit first. */
export function grouped(hits: Hit[]) {
  return SECTIONS.map((section) => ({ ...section, hits: hits.filter((hit) => section.kinds.includes(hit.entry.kind)) }))
    .filter((section) => section.hits.length)
    .sort((a, b) => b.hits[0].score - a.hits[0].score);
}
