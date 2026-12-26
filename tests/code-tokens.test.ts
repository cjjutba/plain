import { describe, expect, it } from "vitest";

import { tokenize, codeReader, type CodeLanguage } from "@/lib/code-tokens";

/* Pieces that open, close or cut something in each language, so an edit often changes the lines after it. */
const PIECES: Record<CodeLanguage, string[]> = {
  text: ["one", "\t", "é"],
  sql: ["select ", "'", "''", '"', "`", "--", "/*", "*/", "$$", "$a$", "count", "(", " 12", ";", "now()"],
  json: ['"a"', '"', "\\", ":", " : ", "{", "}", "[", "true", "-1.5e3", "//", "/*", "*/", ","],
  js: ["`", "${", "}", "{", '"', "'", "\\", "/", "/*", "*/", "//", "const ", "return ", "a", ".", "(", ")", "<", "</", "Box", ":", ",", "=", "12n", "?"],
  bash: ["\\", "\\\n", '"', "'", "#", " # ", "$", "${", "}", "|", "&&", ";", "(", "if ", "then", "echo ", "-n", "a=", "12"],
  html: ["<!--", "-->", "<!", "<", "</", ">", "/>", "<p", "<script>", "</script>", "<style>", "</style>", ' a="b"', '"', "'", "=", "&amp;", "&", "`", "/*", "*/", "{", "}", "a:", ";", "word"],
  css: ["{", "}", ":", ";", "a", "a:hover", "color: ", "#fff", "@media ", "/*", "*/", '"', "'", "\\", "12px", "url(", ")", " ".repeat(190), "b ".repeat(240)],
  yaml: ["a: ", "- ", "|", ">", ": |\n  ", "#", " # ", '"', "'", "  ", "    ", "---", "true", "12", "{", "}", "&x", "\\"],
  python: ['"""', "'''", '"', "'", "\\", "#", "f", "r", "def ", "go(", ")", "@a.b", ":", "12", "None"],
};
const LANGUAGES = Object.keys(PIECES) as CodeLanguage[];

/* The same numbers on every run, so a failure can be looked at. */
function numbers(seed: number) {
  return (below: number) => {
    seed = (seed + 0x6d2b79f5) | 0;
    let mixed = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) % below;
  };
}

const startsOf = (code: string) => code.split("\n").reduce((list, line) => [...list, list.at(-1)! + line.length + 1], [0]).slice(0, -1);

describe("codeReader", () => {
  it.each(LANGUAGES)("gives the colours of a whole read after any edits to %s", (language) => {
    const pick = numbers(7 + LANGUAGES.indexOf(language));
    const all = [...PIECES[language], "\n", "\n", "\n", " ", "\n  ", "x"];
    const some = (most: number) => Array.from({ length: pick(most) }, () => all[pick(all.length)]).join("");
    for (let text = 0; text < Number(process.env.EDIT_TEXTS ?? 60); text++) {
      const read = codeReader();
      let code = some(text % 6 ? 80 : 900);
      read(code, language);
      for (let edit = 0; edit < 25; edit++) {
        const from = pick(code.length + 1);
        const to = Math.min(code.length, from + (pick(3) ? pick(4) : pick(60)));
        const was = code;
        code = code.slice(0, from) + some(pick(4) ? 3 : 30) + code.slice(to);
        const now = read(code, language);
        const whole = tokenize(code, language);
        if (JSON.stringify(now.lines) !== JSON.stringify(whole)) expect({ was, code, lines: now.lines }).toEqual({ was, code, lines: whole });
        expect(now.starts).toEqual(startsOf(code));
        expect(now.lines.map((line) => line.map((token) => token.text).join("")).join("\n")).toBe(code);
      }
    }
  });

  it("reads only the lines a key can change", () => {
    const lines = Array.from({ length: 2000 }, (_, i) => `  const a${i} = go(${i}) // ${i}`);
    const read = codeReader();
    const before = read(lines.join("\n"), "js").lines;
    lines[1000] += "x";
    const after = read(lines.join("\n"), "js").lines;
    expect(after.flatMap((line, i) => (line === before[i] ? [] : [i]))).toEqual([1000]);

    lines.splice(1000, 0, "", "");
    const longer = read(lines.join("\n"), "js").lines;
    expect(longer.filter((line) => !after.includes(line)).length).toBeLessThan(5);
    expect(longer[2001]).toBe(after[1999]);

    for (const at of [0, 2001]) {
      const was = read(lines.join("\n"), "js").lines;
      lines[at] += "x";
      const now = read(lines.join("\n"), "js").lines;
      expect(now).toEqual(tokenize(lines.join("\n"), "js"));
      expect(now.filter((line, i) => line !== was[i]).length).toBeLessThan(3);
    }
  });

  it("colours what follows again when a comment opens, and once more when it closes", () => {
    const read = codeReader();
    const kinds = (code: string) => read(code, "js").lines.map((line) => line[0]?.kind);
    expect(kinds("a\nb\nc")).toEqual(["plain", "plain", "plain"]);
    expect(kinds("a\n/*b\nc")).toEqual(["plain", "comment", "comment"]);
    expect(kinds("a\n/*b*/\nc")).toEqual(["plain", "comment", "plain"]);
  });

  it("goes on with a string that stopped at a backslash at the end of the text", () => {
    const read = codeReader();
    read('echo "a\n\\', "bash");
    expect(read('echo "a\n\\b"', "bash").lines).toEqual(tokenize('echo "a\n\\b"', "bash"));
  });

  it("reads all of it again in another language", () => {
    const read = codeReader();
    read("select # 1", "sql");
    expect(read("select # 1", "python").lines).toEqual(tokenize("select # 1", "python"));
  });
});
