import type { Entry } from "@/lib/library";

const plain = (text: string) => text.toLowerCase().replaceAll("colour", "color");
export const wordsOf = (text: string) => plain(text).split(/[^a-z0-9]+/).filter(Boolean);

/* "in" is a word of its own in "sign in", not the start of "insurance". */
const WHOLE = new Set(["in", "up", "on", "to", "an", "of"]);
const fits = (one: string, asked: string) => (WHOLE.has(asked) ? one === asked : one.startsWith(asked));

/* A whole product first, then the sets of screens, what someone does in them, then the pieces. */
const ORDER = { product: 0, set: 1, flow: 2, screen: 3, block: 4, component: 5 };

/**
 * What fits the words someone typed, best first. Every word has to be the start
 * of a word of the entry. A match in the title beats one in the words people
 * use for it, and both beat one in the description.
 */
export function find(entries: Entry[], query: string): Entry[] {
  const asked = wordsOf(query);
  if (!asked.length) return [];
  const hits = entries.flatMap((entry) => {
    const title = wordsOf(entry.title);
    const words = [...title, ...wordsOf(`${entry.words} ${entry.from}`)];
    const all = [...words, ...wordsOf(entry.text)];
    const has = (list: string[]) => asked.every((word) => list.some((one) => fits(one, word)));
    if (!has(all)) return [];
    const rank = title.join(" ") === asked.join(" ") ? 0 : has(title) ? 1 : has(words) ? 2 : 3;
    return [{ entry, rank }];
  });
  return hits.sort((a, b) => a.rank - b.rank || ORDER[a.entry.kind] - ORDER[b.entry.kind]).map((hit) => hit.entry);
}

/**
 * The same order for the site search, which gives every line as
 * "Its title · other names" with the words people use for it. 0 hides a line.
 */
export function matchScore(value: string, query: string, keywords: string[] = []) {
  const asked = wordsOf(query);
  /* Only signs, such as "?", are the name of nothing. */
  if (!asked.length) return query.trim() ? 0 : 1;
  const [name, more = ""] = value.split(" · ");
  const title = wordsOf(name);
  const has = (list: string[]) => asked.every((word) => list.some((one) => fits(one, word)));
  if (title.join(" ").startsWith(asked.join(" "))) return title.length === asked.length ? 1 : 0.9;
  if (has(title)) return 0.8;
  if (has([...title, ...wordsOf(more), ...keywords.map((word) => plain(word))])) return 0.5;
  /* A word with letters left out, such as "btn" or "calndar", still finds a title that has them in order. */
  const letters = asked.join("");
  let at = 0;
  for (const letter of title.join("")) if (letter === letters[at]) at++;
  return letters.length > 2 && title[0]?.[0] === letters[0] && at === letters.length ? 0.1 : 0;
}
