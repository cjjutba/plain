const plain = (text: string) => text.toLowerCase().replaceAll("colour", "color");
const wordsOf = (text: string) => plain(text).split(/[^a-z0-9]+/).filter(Boolean);

/* "in" is a word of its own in "sign in", not the start of "insurance". */
const WHOLE = new Set(["in", "up", "on", "to", "an", "of"]);
const fits = (one: string, asked: string) => (WHOLE.has(asked) ? one === asked : one.startsWith(asked));

/**
 * How well a line of the search fits the words someone typed. Every word has to be
 * the start of a word of the line. A line is given as "Its title · other names",
 * with the words people use for it. The title counts most. 0 hides a line.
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
