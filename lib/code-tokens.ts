export type CodeLanguage = "sql" | "json" | "js" | "bash" | "html" | "css" | "yaml" | "python" | "text"

export type CodeToken = { text: string; kind: "plain" | "keyword" | "string" | "number" | "comment" | "name" | "punctuation" }

/** The class of each kind. An app sets the colours with the --code variables. */
export const TOKEN_COLOUR: Record<CodeToken["kind"], string> = {
  plain: "text-[var(--code-plain,var(--ink))]",
  keyword: "text-[var(--code-keyword,var(--ink-2))]",
  string: "text-[var(--code-string,var(--ink-2))]",
  number: "text-[var(--code-number,var(--ink))]",
  comment: "text-[var(--code-comment,var(--ink-3))]",
  name: "text-[var(--code-name,var(--ink))]",
  punctuation: "text-[var(--code-punctuation,var(--ink-3))]",
}

/*
 * A small tokenizer written by hand. It colours code, it does not parse it: it
 * never fails, and the texts of a line always join back to that line. Strings
 * and comments that run over several lines keep their colour on each of them.
 * `js` covers ts and tsx. JSX text between tags is read as code.
 */

type Kind = CodeToken["kind"]
type Push = (text: string, kind: Kind) => void
/** A sticky pattern, and the kind of what it matches (or a way to decide). */
type Rule = [RegExp, Kind | ((match: RegExpExecArray, code: string, end: number, push: Push) => void)]

const words = (list: string) => new Set(list.split(" "))

/** The next character that is not a space, from `at`, on the same line. */
function after(code: string, at: number) {
  while (code[at] === " " || code[at] === "\t") at++
  return code[at] ?? ""
}

function run(code: string, rules: Rule[], push: Push) {
  let at = 0
  scan: while (at < code.length) {
    for (const [pattern, kind] of rules) {
      pattern.lastIndex = at
      const match = pattern.exec(code)
      if (!match || !match[0]) continue
      at += match[0].length
      if (typeof kind === "function") kind(match, code, at, push)
      else push(match[0], kind)
      continue scan
    }
    push(code[at]!, "plain")
    at++
  }
}

const SPACE: Rule = [/\s+/y, "plain"]
const NUMBER: Rule = [/(?:0[xXbBoO][\da-fA-F_]+|(?:\d[\d_]*(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)n?\b/y, "number"]
const BLOCK_COMMENT: Rule = [/\/\*[\s\S]*?(?:\*\/|$)/y, "comment"]
const DOUBLE: Rule = [/"[^"\\\n]*(?:\\[\s\S][^"\\\n]*)*"?/y, "string"]
const SINGLE: Rule = [/'[^'\\\n]*(?:\\[\s\S][^'\\\n]*)*'?/y, "string"]

const SQL_WORDS = words(
  "add all alter analyze and any array as asc asynchronous begin between by cascade case cast check collate column commit concurrently conflict constraint create cross current_date current_time current_timestamp database declare default deferrable delete desc distinct do drop each else end enum except exists explain extension false fetch filter first following for foreign from full function grant group having if ilike in index inherits initially inner insert intersect interval into is join key language last lateral left like limit materialized natural new not nothing null nulls of offset old on only or order outer over partition policy preceding primary procedure range recursive references refresh rename replace restrict returning returns revoke right role rollback row rows schema security select sequence set setof show similar some table tablesample temp temporary then to transaction trigger true truncate type unbounded union unique update use user using vacuum values view when where window with without bigint bigserial bit boolean bytea char character date decimal double float inet integer int int2 int4 int8 json jsonb money numeric precision real serial smallint smallserial text time timestamp timestamptz uuid varchar varying zone enable disable level trigger before after"
)

const SQL: Rule[] = [
  SPACE,
  [/--[^\n]*/y, "comment"],
  BLOCK_COMMENT,
  [/'[^']*(?:''[^']*)*'?/y, "string"],
  [/\$([A-Za-z_]\w*)?\$/y, "punctuation"],
  [/"[^"\n]*"?|`[^`\n]*`?/y, "name"],
  NUMBER,
  [/[A-Za-z_À-￿][\w$À-￿]*/y, (m, code, end, push) => {
    const lower = m[0].toLowerCase()
    if (SQL_WORDS.has(lower)) push(m[0], "keyword")
    else push(m[0], code[end] === "(" ? "name" : "plain")
  }],
  [/[()[\]{},;.:=<>!+\-*/%|&^~]+?/y, "punctuation"],
]

const JSON_RULES: Rule[] = [
  SPACE,
  [/"[^"\\\n]*(?:\\.[^"\\\n]*)*"?/y, (m, code, end, push) => push(m[0], after(code, end) === ":" ? "name" : "string")],
  [/-?(?:\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/y, "number"],
  [/(?:true|false|null)\b/y, "keyword"],
  [/\/\/[^\n]*/y, "comment"],
  BLOCK_COMMENT,
  [/[{}[\],:]/y, "punctuation"],
  [/[A-Za-z_]\w*/y, "plain"],
]

const JS_WORDS = words(
  "abstract any as asserts async await bigint boolean break case catch class const continue debugger declare default delete do else enum export extends false finally for from function get if implements import in infer instanceof interface is keyof let namespace never new null number object of out override private protected public readonly return satisfies set static string super switch symbol this throw true try type typeof undefined unique unknown var void while with yield"
)

/** A slash after one of these starts a pattern and not a division. */
const BEFORE_REGEX = words("( , = : [ ! & | ? { } ; + - * % < > ^ ~ return typeof case of in delete void throw new yield await else do")

function js(code: string, push: Push) {
  // What came last that was not a space or a comment.
  let last = ""
  // One entry for each open template string: how deep its `${` braces are.
  const templates: number[] = []
  const say: Push = (text, kind) => {
    if (kind !== "comment" && text.trim()) last = text
    push(text, kind)
  }
  const template = (at: number) => {
    const part = /[^`\\$]*(?:(?:\\[\s\S]|\$(?!\{))[^`\\$]*)*/y
    part.lastIndex = at
    const body = part.exec(code)![0]
    let end = at + body.length
    if (body) say(body, "string")
    if (code[end] === "`") {
      say("`", "string")
      return end + 1
    }
    if (code.startsWith("${", end)) {
      say("${", "punctuation")
      templates.push(0)
      end += 2
    }
    return end
  }
  const rules: Rule[] = [
    SPACE,
    [/\/\/[^\n]*/y, "comment"],
    BLOCK_COMMENT,
    DOUBLE,
    SINGLE,
    NUMBER,
    [/[A-Za-z_$À-￿][\w$À-￿]*/y, (m, text, end) => {
      const word = m[0]
      const next = after(text, end)
      // `{ type: "a" }` and `.delete()` use a keyword as a name.
      if (last === "." || (next === ":" && (last === "{" || last === ","))) say(word, next === "(" || next === ":" ? "name" : "plain")
      else if (JS_WORDS.has(word)) say(word, "keyword")
      else say(word, next === "(" || last === "<" || last === "</" || /^[A-Z][a-z]/.test(word) ? "name" : "plain")
    }],
    [/<\/(?=[A-Za-z])|\/>|=>|\?\.|\.\.\./y, "punctuation"],
    [/[()[\]{},;.:=<>!+\-*/%|&^~?@#]/y, "punctuation"],
  ]
  const regex = /\/(?![*/])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\[\n])+\/[a-z]*/y

  let at = 0
  scan: while (at < code.length) {
    const char = code[at]!
    if (char === "`") {
      say("`", "string")
      at = template(at + 1)
      continue
    }
    if (templates.length && (char === "{" || char === "}")) {
      const top = templates.length - 1
      if (char === "{") templates[top]!++
      else if (templates[top]! > 0) templates[top]!--
      else {
        templates.pop()
        say("}", "punctuation")
        at = template(at + 1)
        continue
      }
    }
    if (char === "/" && (last === "" || BEFORE_REGEX.has(last))) {
      regex.lastIndex = at
      const match = regex.exec(code)
      if (match) {
        say(match[0], "string")
        at += match[0].length
        continue
      }
    }
    for (const [pattern, kind] of rules) {
      pattern.lastIndex = at
      const match = pattern.exec(code)
      if (!match || !match[0]) continue
      at += match[0].length
      if (typeof kind === "function") kind(match, code, at, say)
      else say(match[0], kind)
      continue scan
    }
    say(char, "plain")
    at++
  }
}

const BASH_WORDS = words("case do done elif else esac export fi for function if in local read return select set then unset until while")

function bash(code: string, push: Push) {
  // The first word of a command is its name.
  let command = true
  const say: Push = (text, kind) => {
    if (kind !== "comment" && text.trim()) command = false
    push(text, kind)
  }
  run(code, [
    [/\\\n/y, "punctuation"],
    [/\n/y, (m) => { command = true; push(m[0], "plain") }],
    [/[^\S\n]+/y, "plain"],
    [/(?<![^\s;|&(])#[^\n]*/y, "comment"],
    [/"[^"\\]*(?:\\[\s\S][^"\\]*)*"?/y, (m) => say(m[0], "string")],
    [/'[^']*'?/y, (m) => say(m[0], "string")],
    [/\$(?:\{[^}\n]*\}?|[A-Za-z_]\w*|[\d@#?*!$-])/y, (m) => say(m[0], "name")],
    [/(?:&&|\|\||[;|&()])/y, (m) => { push(m[0], "punctuation"); command = true }],
    [/(?<![^\s])--?[A-Za-z][\w-]*/y, (m) => say(m[0], "keyword")],
    [/\d+(?:\.\d+)?(?![\w./:-])/y, (m) => say(m[0], "number")],
    [/[A-Za-z_]\w*(?==)/y, (m) => { push(m[0], "name") }],
    [/[^\s"'$;|&()=<>\\]+/y, (m) => {
      if (BASH_WORDS.has(m[0])) {
        push(m[0], "keyword")
        command = /^(do|then|else|elif|if|while|until)$/.test(m[0])
      } else {
        say(m[0], command ? "name" : "plain")
      }
    }],
    [/[=<>\\$]/y, "punctuation"],
  ], push)
}

const PYTHON_WORDS = words(
  "False None True and as assert async await break case class continue def del elif else except finally for from global if import in is lambda match nonlocal not or pass raise return try while with yield self"
)

const PYTHON: Rule[] = [
  SPACE,
  [/#[^\n]*/y, "comment"],
  [/[rRbBuUfF]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$))/y, "string"],
  [/[rRbBuUfF]{0,2}(?:"[^"\\\n]*(?:\\[\s\S][^"\\\n]*)*"?|'[^'\\\n]*(?:\\[\s\S][^'\\\n]*)*'?)/y, "string"],
  [/@[A-Za-z_][\w.]*/y, "name"],
  NUMBER,
  [/[A-Za-z_À-￿][\wÀ-￿]*/y, (m, code, end, push) => {
    if (PYTHON_WORDS.has(m[0])) push(m[0], "keyword")
    else push(m[0], after(code, end) === "(" ? "name" : "plain")
  }],
  [/[()[\]{},;.:=<>!+\-*/%|&^~@]/y, "punctuation"],
]

function css(code: string, push: Push) {
  let depth = 0
  // Between the colon and the end of a declaration.
  let value = false
  run(code, [
    SPACE,
    BLOCK_COMMENT,
    DOUBLE,
    SINGLE,
    [/@[\w-]+/y, "keyword"],
    [/#[\da-fA-F]{3,8}\b/y, (m) => push(m[0], value ? "number" : "name")],
    [/-?(?:\d+(?:\.\d+)?|\.\d+)(?:%|[a-zA-Z]+)?/y, "number"],
    [/[\w-]+/y, (m, text, end) => {
      if (value) push(m[0], text[end] === "(" ? "name" : "plain")
      else if (depth > 0 && after(text, end) === ":" && /^[^{}]*?(?:;|\}|$)/.test(text.slice(end, end + 200))) push(m[0], "name")
      else push(m[0], "keyword")
    }],
    [/[{}]/y, (m) => {
      depth = Math.max(0, depth + (m[0] === "{" ? 1 : -1))
      value = false
      push(m[0], "punctuation")
    }],
    [/;/y, (m) => { value = false; push(m[0], "punctuation") }],
    [/:/y, (m, text, end) => {
      // A colon opens a value unless a `{` comes first, as in `a:hover {`.
      if (depth > 0 && /^[^{;}]*(?:;|\}|$)/.test(text.slice(end, end + 500))) value = true
      push(m[0], "punctuation")
    }],
    [/[()[\],.>+~*=!&]/y, "punctuation"],
  ], push)
}

function markup(code: string, push: Push) {
  const open = /<!--[\s\S]*?(?:-->|$)|<![^>]*>?|<\/?[A-Za-z][\w:.-]*/g
  const attribute: Rule[] = [
    SPACE,
    DOUBLE,
    SINGLE,
    [/=/y, "punctuation"],
    [/(?<==\s*)[^\s"'=<>`]+/y, "string"],
    [/[^\s"'=<>/]+/y, "name"],
  ]
  const tagEnd = /(?:"[^"]*"?|'[^']*'?|[^"'<>])*/y
  let at = 0
  while (at < code.length) {
    open.lastIndex = at
    const found = open.exec(code)
    const start = found ? found.index : code.length
    if (start > at) {
      run(code.slice(at, start), [[/&#?\w+;/y, "number"], [/[^&]+/y, "plain"]], push)
    }
    if (!found) return
    const tag = found[0]
    at = start + tag.length
    if (tag.startsWith("<!")) {
      push(tag, tag.startsWith("<!--") ? "comment" : "keyword")
      continue
    }
    const slash = tag[1] === "/" ? 2 : 1
    push(tag.slice(0, slash), "punctuation")
    push(tag.slice(slash), "keyword")
    tagEnd.lastIndex = at
    const inside = tagEnd.exec(code)![0]
    run(inside.replace(/\/$/, ""), attribute, push)
    if (inside.endsWith("/")) push("/", "punctuation")
    at += inside.length
    if (code[at] === ">") {
      push(">", "punctuation")
      at++
    }
    const name = tag.slice(slash).toLowerCase()
    if (slash === 1 && (name === "script" || name === "style") && !inside.endsWith("/")) {
      const close = new RegExp(`</${name}`, "ig")
      close.lastIndex = at
      const end = close.exec(code)?.index ?? code.length
      if (name === "script") js(code.slice(at, end), push)
      else css(code.slice(at, end), push)
      at = end
    }
  }
}

function yaml(code: string, push: Push) {
  // Lines indented past this belong to a `|` or `>` block.
  let block = -1
  const lines = code.split("\n")
  lines.forEach((line, index) => {
    if (index) push("\n", "plain")
    const indent = line.length - line.trimStart().length
    if (block >= 0) {
      if (!line.trim() || indent > block) return push(line, "string")
      block = -1
    }
    run(line, [
      SPACE,
      [/(?<!\S)#.*/y, "comment"],
      [/^(?:---|\.\.\.)(?=\s|$)/y, "punctuation"],
      [/-(?=\s|$)/y, "punctuation"],
      [/(?:"(?:\\.|[^"\\])*"|'[^']*'|[^\s"'#[\]{},&*!|>%@`-][^#:{}[\],]*?|-[^\s#:{}[\],][^#:{}[\],]*?)(?=\s*:(?:\s|$))/y, "name"],
      DOUBLE,
      SINGLE,
      [/[&*!][\w!/-]+/y, "name"],
      [/[|>][+-]?\d*(?=\s*(?:#.*)?$)/y, (m) => { block = indent; push(m[0], "punctuation") }],
      [/[:{}[\],]/y, "punctuation"],
      [/-?\d+(?:\.\d+)?(?=\s*(?:$|#|,|\]|\}))/y, "number"],
      [/(?:true|false|null|~)(?=\s*(?:$|#|,|\]|\}))/y, "keyword"],
      [/[^\s#:{}[\],](?:[^#:{}[\],\n]|:(?!\s)|(?<!\s)#)*/y, "string"],
    ], push)
  })
}

const LANGUAGES: Record<Exclude<CodeLanguage, "text">, (code: string, push: Push) => void> = {
  sql: (code, push) => run(code, SQL, push),
  json: (code, push) => run(code, JSON_RULES, push),
  python: (code, push) => run(code, PYTHON, push),
  js,
  bash,
  html: markup,
  css,
  yaml,
}

/** One list of tokens per line. */
export function tokenize(code: string, language: CodeLanguage = "text"): CodeToken[][] {
  const scan = language === "text" ? undefined : LANGUAGES[language]
  if (!scan) return code.split("\n").map((text) => (text ? [{ text, kind: "plain" }] : []))

  let line: CodeToken[] = []
  const lines = [line]
  const add = (text: string, kind: Kind) => {
    if (!text) return
    const last = line[line.length - 1]
    if (last && last.kind === kind) last.text += text
    else line.push({ text, kind })
  }
  scan(code, (text, kind) => {
    if (!text.includes("\n")) return add(text, kind)
    text.split("\n").forEach((part, index) => {
      if (index) lines.push((line = []))
      add(part, kind)
    })
  })
  return lines
}
