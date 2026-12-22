import { cacheLife } from "next/cache";
import { createHighlighter, type Highlighter } from "shiki";
import { createCssVariablesTheme } from "shiki/core";

/*
 * Build-time code highlighting. The theme writes CSS variables instead of
 * colours, and app/globals.css maps those variables onto Plain tokens.
 */
const theme = createCssVariablesTheme({ name: "plain", variablePrefix: "--shiki-", fontStyle: false });

export type Lang = "tsx" | "css" | "json" | "bash" | "html" | "text";

let highlighter: Promise<Highlighter> | null = null;

export async function highlight(code: string, lang: Lang = "tsx") {
  "use cache";
  cacheLife("max");
  highlighter ??= createHighlighter({ themes: [theme], langs: ["tsx", "css", "json", "bash", "html"] });
  return (await highlighter).codeToHtml(code, { lang, theme: "plain" });
}
