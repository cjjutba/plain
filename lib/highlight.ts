import { cacheLife } from "next/cache";
import { createHighlighter, type Highlighter } from "shiki";
import { createCssVariablesTheme } from "shiki/core";

/*
 * Build-time code highlighting. Shiki reads the code, and its theme only names what
 * each piece is. Plain has three colours for code, so the markup is written here: ink
 * needs no tag, and pieces of one colour share one. Shiki's own markup has a tag with
 * a style for every piece, which was 6 MB on the page of the longest screen.
 */
const theme = createCssVariablesTheme({ name: "plain", variablePrefix: "--shiki-", fontStyle: false });

/** What is not ink, and its class in app/globals.css. */
const CLASSES: Record<string, string> = {
  "token-string": "s",
  "token-string-expression": "s",
  "token-keyword": "s",
  "token-comment": "c",
  "token-punctuation": "c",
  "token-link": "l",
};

export type Lang = "tsx" | "css" | "json" | "bash" | "html" | "text";

const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

/** The markup of highlighted pieces. `color` is what the theme says, such as var(--shiki-token-keyword). */
export function markup(lines: { content: string; color?: string }[][]) {
  const runs: { text: string; name: string }[] = [];
  const add = (text: string, name: string) => {
    const last = runs.at(-1);
    /* A space has no colour, so it goes with what is before it. */
    if (last && (last.name === name || !text.trim())) last.text += text;
    else runs.push({ text, name });
  };
  lines.forEach((line, at) => {
    if (at) add("\n", "");
    for (const { content, color = "" } of line) add(content, CLASSES[color.replace(/^var\(--shiki-|\)$/g, "")] ?? "");
  });
  const code = runs.map(({ text, name }) => (name ? `<span class="${name}">${escape(text)}</span>` : escape(text))).join("");
  /* It takes focus, so the arrow keys can scroll a long line. */
  return `<pre class="shiki" tabindex="0"><code>${code}</code></pre>`;
}

let highlighter: Promise<Highlighter> | null = null;

/** The same without a cache, for a script outside Next. */
export async function highlighted(code: string, lang: Lang = "tsx") {
  highlighter ??= createHighlighter({ themes: [theme], langs: ["tsx", "css", "json", "bash", "html"] });
  return markup((await highlighter).codeToTokensBase(code, { lang, theme }));
}

export async function highlight(code: string, lang: Lang = "tsx") {
  "use cache";
  cacheLife("max");
  return highlighted(code, lang);
}
