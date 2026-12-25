/* The file of a free screen, from /api/source/<name>: the markup of lib/highlight.ts, and the code in it. */
export type Source = { html: string; text: string };

/** The code without the markup, letter for letter. */
export const plainText = (html: string) => html.replace(/<[^>]*>/g, "").replaceAll("&lt;", "<").replaceAll("&amp;", "&");

/* A connection that hangs has to end, or nobody hears that it failed. A slow phone gets the longest file in less. */
const LONGEST = 30_000;

async function load(address: string): Promise<Source> {
  const response = await fetch(address, { signal: AbortSignal.timeout(LONGEST) });
  if (!response.ok) throw new Error(`${address} answered ${response.status}`);
  const html = await response.text();
  return { html, text: plainText(html) };
}

/* What was asked for, by address, so the tab and both ways to copy ask once. */
const asking = new Map<string, Promise<Source>>();

export function loadSource(address: string) {
  const known = asking.get(address);
  if (known) return known;
  const answer = load(address);
  asking.set(address, answer);
  /* One that failed is asked for again the next time it is needed. */
  answer.catch(() => asking.delete(address));
  return answer;
}
