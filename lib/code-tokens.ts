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
 *
 * An editor reads its text again with every key, so a reader keeps what it knew
 * at the start of each line. It starts again at the last line the change can't
 * have touched, and stops at the first line after it that starts as it did
 * before. `tokenize` and `codeReader` always give the same colours: see the
 * test that types at random.
 */

type Kind = CodeToken["kind"]
type Push = (text: string, kind: Kind) => void
/** A sticky pattern, and the kind of what it matches (or a way to decide). */
type Rule = [RegExp, Kind | ((match: RegExpExecArray, code: string, end: number, push: Push) => void)]
/** All a language remembers from the lines before. Empty at the start of a text. */
type State = readonly (string | number | boolean)[]
/** Told about each line that starts between two tokens. True means that the rest is known. */
type Mark = (at: number, state: State) => boolean
type Scan = (code: string, push: Push, from: number, state: State, mark: Mark) => void

const NONE: State = []

const words = (list: string) => new Set(list.split(" "))

/** The next character that is not a space, from `at`, on the same line. */
function after(code: string, at: number) {
  while (code[at] === " " || code[at] === "\t") at++
  return code[at] ?? ""
}

function run(code: string, rules: Rule[], push: Push, at = 0, mark?: (at: number) => boolean) {
  scan: while (at < code.length) {
    if (mark && code[at - 1] === "\n" && mark(at)) return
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

/* Ends with the line, so the next line starts between two tokens. */
const SPACE: Rule = [/[^\S\n]*\n|[^\S\n]+/y, "plain"]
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

function js(code: string, push: Push, at: number, state: State, mark: Mark) {
  // What came last that was not a space or a comment.
  let last = (state[0] ?? "") as string
  // One entry for each open template string: how deep its `${` braces are.
  const templates = state.slice(1) as number[]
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

  scan: while (at < code.length) {
    if (code[at - 1] === "\n" && mark(at, [last, ...templates])) return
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

function bash(code: string, push: Push, from: number, state: State, mark: Mark) {
  // The first word of a command is its name.
  let command = (state[0] ?? true) as boolean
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
  ], push, from, (at) => mark(at, [command]))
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

function css(code: string, push: Push, from: number, state: State, mark: Mark) {
  let depth = (state[0] ?? 0) as number
  // Between the colon and the end of a declaration.
  let value = (state[1] ?? false) as boolean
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
  ], push, from, (at) => mark(at, [depth, value]))
}

function markup(code: string, push: Push, at: number, state: State, mark: Mark) {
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
  let done = false
  /* The code in a script or a style, up to the tag that closes it. */
  const embedded = (name: string, inner: State) => {
    const close = new RegExp(`</${name}`, "ig")
    close.lastIndex = at
    const end = close.exec(code)?.index ?? code.length
    const start = at
    const scan = name === "script" ? js : css
    scan(code.slice(start, end), push, 0, inner, (line, now) => (done = mark(start + line, [name, ...now])))
    at = end
  }
  if (state.length) embedded(state[0] as string, state.slice(1))
  while (at < code.length && !done) {
    if (code[at - 1] === "\n" && mark(at, NONE)) return
    open.lastIndex = at
    const found = open.exec(code)
    const start = found ? found.index : code.length
    if (start > at) {
      const from = at
      run(code.slice(from, start), [[/&#?\w+;/y, "number"], [/[^&\n]+|\n/y, "plain"]], push, 0, (line) => (done = mark(from + line, NONE)))
      if (done) return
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
    if (slash === 1 && (name === "script" || name === "style") && !inside.endsWith("/")) embedded(name, NONE)
  }
}

function yaml(code: string, push: Push, from: number, state: State, mark: Mark) {
  // Lines indented past this belong to a `|` or `>` block.
  let block = (state[0] ?? -1) as number
  const read = (line: string) => {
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
  }
  for (let at = from; ; ) {
    if (at && mark(at, [block])) return
    const end = code.indexOf("\n", at)
    read(code.slice(at, end < 0 ? code.length : end))
    if (end < 0) return
    push("\n", "plain")
    at = end + 1
  }
}

const plain = (rules: Rule[]): Scan => (code, push, from, _, mark) => run(code, rules, push, from, (at) => mark(at, NONE))

const LANGUAGES: Record<CodeLanguage, Scan> = {
  text: plain([[/[^\n]+|\n/y, "plain"]]),
  sql: plain(SQL),
  json: plain(JSON_RULES),
  python: plain(PYTHON),
  js,
  bash,
  html: markup,
  css,
  yaml,
}

const STEP = 1024

/*
 * How many characters after a line its colours can depend on. Two for a string
 * that stops at a backslash with nothing after it. `css` looks 500 ahead.
 */
const AHEAD: Partial<Record<CodeLanguage, number>> = { css: 512, html: 512 }

type Read = {
  code: string
  language: CodeLanguage
  lines: CodeToken[][]
  /** Where each line starts. */
  starts: number[]
  /** What was known there. Nothing for a line that starts inside a token, such as a long comment. */
  states: (State | undefined)[]
}

const sameState = (a: State, b: State) => a.length === b.length && a.every((item, i) => item === b[i])

/** The index of the last line that starts at or before `position`. */
export function lineAt(starts: number[], position: number) {
  let low = 0
  let high = starts.length - 1
  while (low < high) {
    const middle = (low + high + 1) >> 1
    if (starts[middle]! <= position) low = middle
    else high = middle - 1
  }
  return low
}

function read(code: string, language: CodeLanguage, was?: Read): Read {
  // The line to start at, and where the text is the same again.
  let first = 0
  let same = Infinity
  if (was) {
    const short = Math.min(was.code.length, code.length)
    // In large steps first, because the browser compares two long texts much faster than this loop.
    let head = 0
    while (head + STEP <= short && was.code.slice(head, head + STEP) === code.slice(head, head + STEP)) head += STEP
    while (head < short && was.code[head] === code[head]) head++
    let tail = 0
    const oldEnd = was.code.length
    const newEnd = code.length
    while (tail + STEP <= short - head && was.code.slice(oldEnd - tail - STEP, oldEnd - tail) === code.slice(newEnd - tail - STEP, newEnd - tail)) tail += STEP
    while (tail < short - head && was.code[oldEnd - 1 - tail] === code[newEnd - 1 - tail]) tail++
    same = code.length - tail
    first = lineAt(was.starts, Math.max(0, head - (AHEAD[language] ?? 2)))
    while (!was.states[first]) first--
  }
  const moved = was ? code.length - was.code.length : 0
  const from = was?.starts[first] ?? 0

  let line: CodeToken[] = []
  const lines = [line]
  const starts = [from]
  const states: Read["states"] = [was?.states[first] ?? NONE]
  let at = from
  // The line of the old text from which nothing changes.
  let rest = -1
  const add = (text: string, kind: Kind) => {
    if (!text) return
    const last = line[line.length - 1]
    if (last && last.kind === kind) last.text += text
    else line.push({ text, kind })
  }
  const push: Push = (text, kind) => {
    for (let start = 0; ; ) {
      const end = text.indexOf("\n", start)
      if (end < 0) {
        add(start ? text.slice(start) : text, kind)
        break
      }
      add(text.slice(start, end), kind)
      start = end + 1
      lines.push((line = []))
      starts.push(at + start)
      states.push(undefined)
    }
    at += text.length
  }
  LANGUAGES[language](code, push, from, states[0]!, (position, state) => {
    if (was && position >= same) {
      const old = lineAt(was.starts, position - moved)
      const before = was.states[old]
      if (was.starts[old] === position - moved && before && sameState(before, state)) {
        rest = old
        return true
      }
    }
    states[states.length - 1] = state
    return false
  })
  if (!was) return { code, language, lines, starts, states }

  // The line that was reached is the first of the rest, so the empty one that was opened for it goes.
  const until = rest < 0 ? lines.length : lines.length - 1
  const after = rest < 0 ? was.lines.length : rest
  const join = <T>(old: T[], now: T[], end = old.slice(after)) => old.slice(0, first).concat(now.slice(0, until), end)
  return {
    code,
    language,
    lines: join(was.lines, lines),
    starts: join(was.starts, starts, was.starts.slice(after).map((start) => start + moved)),
    states: join(was.states, states),
  }
}

/** One list of tokens per line. */
export function tokenize(code: string, language: CodeLanguage = "text"): CodeToken[][] {
  return read(code, language).lines
}

/**
 * Reads one text again and again as it changes, and only the lines that a change
 * can touch. The others are the same lists as before. `starts` says where each line starts.
 */
export function codeReader() {
  let last: Read | undefined
  return (code: string, language: CodeLanguage = "text"): { lines: CodeToken[][]; starts: number[] } => {
    if (last?.code !== code || last.language !== language) last = read(code, language, last?.language === language ? last : undefined)
    return last
  }
}
