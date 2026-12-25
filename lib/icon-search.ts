/*
 * The search over icons, without the list of them. The list and its words come
 * with the /icons page as data, so its JavaScript does not have to hold them.
 */
type Findable = { name: string; title: string; words: string };

/** The icons that every word of the query fits, the best first. When two fit as well, the shorter name wins, so "map" is the map and not the mind map. */
export function rankIcons<T extends Findable>(icons: readonly T[], query: string, limit: number = icons.length): T[] {
  const terms = query.toLowerCase().trim().split(/[\s-]+/).filter(Boolean);
  if (!terms.length) return icons.slice(0, limit);
  const score = (i: T) => {
    let total = 0;
    for (const t of terms) {
      const parts = i.name.split("-");
      const found = parts.includes(t) ? 4 : parts.some((p) => p.startsWith(t)) ? 3 : i.title.toLowerCase().includes(t) ? 2 : i.words.split(/[\s-]/).some((w) => w.startsWith(t)) ? 1 : 0;
      if (!found) return 0;
      total += found;
    }
    return total;
  };
  return icons.map((i) => ({ i, s: score(i), parts: i.name.split("-").length }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || a.parts - b.parts)
    .slice(0, limit)
    .map((x) => x.i);
}
