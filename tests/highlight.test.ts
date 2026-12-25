import { createHighlighter } from "shiki";
import { createCssVariablesTheme } from "shiki/core";
import { expect, test } from "vitest";

import { markup } from "@/lib/highlight";

const theme = createCssVariablesTheme({ name: "plain", variablePrefix: "--shiki-", fontStyle: false });
const unescape = (html: string) => html.replaceAll("&lt;", "<").replaceAll("&amp;", "&");

test("code keeps every letter, and strings, keywords and comments get their colour", async () => {
  const code = `// Say <hi> & wave\nconst a = "b";\n\n  return <Tag name="x" />;\n`;
  const highlighter = await createHighlighter({ themes: [theme], langs: ["tsx"] });
  const html = markup(highlighter.codeToTokensBase(code, { lang: "tsx", theme }));
  expect(unescape(html.replace(/<[^>]*>/g, ""))).toBe(code);
  expect(html).toContain('<span class="c">// Say &lt;hi> &amp; wave');
  expect(html).toMatch(/<span class="s">const /);
  expect(html).toContain(`<span class="s">= "b"</span>`);
  expect(html).not.toContain("style=");
});

test("pieces of one colour share a tag, and ink has none", () => {
  const piece = (content: string, name: string) => ({ content, color: `var(--shiki-${name})` });
  expect(markup([[piece("a", "foreground"), piece("b", "token-function"), piece(" ", "foreground"), piece('"c"', "token-string"), piece(" ", "foreground"), piece("d", "token-keyword")]])).toBe(
    '<pre class="shiki" tabindex="0"><code>ab <span class="s">"c" d</span></code></pre>',
  );
});
