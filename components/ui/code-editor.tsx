"use client"

import * as React from "react"

import { attempt, type SaveAnswer } from "@/lib/block-utils"
import { tokenize, type CodeLanguage, type CodeToken } from "@/lib/code-tokens"
import { cn } from "@/lib/utils"
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover"
import { wasSpared } from "@/components/ui/portal-container"

/*
 * A real textarea over the same text drawn in colour. The browser keeps undo,
 * selection, IME and the screen reader; the layer under it only paints. Both
 * layers take the same font, padding and wrapping, which is what keeps them in
 * line at every size and zoom, so give them changes through the variables and
 * never through a class on one of the two.
 *
 * Colour: --code-editor-bg, --code-editor-border, --code-plain, --code-keyword,
 * --code-string, --code-number, --code-comment, --code-name,
 * --code-punctuation, --code-caret, --code-selection, --code-current-line,
 * --code-line-number, --code-line-number-current, --code-bracket,
 * --code-variable, --code-variable-fill, --code-mark-danger, --code-mark-warn,
 * --code-mark-info.
 * Size: --code-editor-font, --code-editor-font-size, --code-editor-line-height,
 * --code-editor-padding-x, --code-editor-padding-y, --code-editor-gutter,
 * --code-editor-max-height, --code-editor-radius.
 * The suggestion menu is drawn at the end of the page, so dress it with
 * menuClassName.
 */

type CodeMarkTone = "danger" | "warn" | "info"

/** Something wrong in the text. `from` and `to` count characters from the start of the value. */
type CodeMark = { from: number; to: number; message: string; tone?: CodeMarkTone }

/** A part of one line to light up, such as a variable. `from` and `to` count from the start of that line. */
type CodeHighlight = { from: number; to: number; tone?: "variable" | "ok" | "warn" | "danger"; className?: string }

type CodeSuggestion = {
  label: string
  /** What goes into the text. The label when left out. */
  insert?: string
  /** Short words at the end of the row, such as a type. */
  detail?: React.ReactNode
  /** Where the replaced part starts in the value. The start of the word at the caret when left out. */
  from?: number
  /** Where the caret lands inside what was put in. The end when left out. */
  caret?: number
}

type CodeSuggestContext = {
  value: string
  position: number
  /** The letters, digits, `_` and `$` just before the caret. */
  word: string
  /** The line up to the caret. */
  before: string
  /** Asked for with Control and Space. */
  explicit: boolean
}

type CodeSelection = { start: number; end: number; line: number; column: number }

type CodeRun = { value: string; selection: string; start: number; end: number }

/** Lights `{{name}}` and `${{ name }}`. A name `isKnown` turns down is drawn as wrong. */
function highlightVariables(isKnown?: (name: string) => boolean) {
  return (line: string): CodeHighlight[] =>
    Array.from(line.matchAll(/\$?\{\{\s*([^{}]*?)\s*\}\}/g), (match) => ({
      from: match.index,
      to: match.index + match[0].length,
      tone: isKnown && !isKnown(match[1]!) ? "danger" : "variable",
    }))
}

/* A textarea turns every line end into \n, so the text, the marks and the caret count the same way. */
const clean = (text: string, singleLine: boolean) => text.replace(/\r\n?/g, "\n").replace(singleLine ? /\n+/g : /$^/, "")

const KIND: Record<CodeToken["kind"], string> = {
  plain: "text-[var(--code-plain,var(--ink))]",
  keyword: "text-[var(--code-keyword,var(--ink-2))]",
  string: "text-[var(--code-string,var(--ink-2))]",
  number: "text-[var(--code-number,var(--ink))]",
  comment: "text-[var(--code-comment,var(--ink-3))]",
  name: "text-[var(--code-name,var(--ink))]",
  punctuation: "text-[var(--code-punctuation,var(--ink-3))]",
}

const WAVE = "underline decoration-wavy decoration-1 [text-decoration-skip-ink:none] underline-offset-3"
const MARK: Record<CodeMarkTone, string> = {
  danger: `${WAVE} decoration-[var(--code-mark-danger,var(--danger))]`,
  warn: `${WAVE} decoration-[var(--code-mark-warn,var(--warn))]`,
  info: `${WAVE} decoration-[var(--code-mark-info,var(--ink-3))]`,
}
const MARK_INK: Record<CodeMarkTone, string> = {
  danger: "text-[var(--code-mark-danger,var(--danger-ink))]",
  warn: "text-[var(--code-mark-warn,var(--warn-ink))]",
  info: "text-[var(--code-mark-info,var(--ink-2))]",
}
const RANK: Record<CodeMarkTone, number> = { info: 1, warn: 2, danger: 3 }

/* No padding on a highlight: anything that takes width would push the letters off the textarea's. */
const LIT: Record<NonNullable<CodeHighlight["tone"]>, string> = {
  variable: "rounded-[3px] bg-[var(--code-variable-fill,var(--fill))] text-[var(--code-variable,var(--ink))]",
  ok: "rounded-[3px] bg-ok/15 text-ok-ink",
  warn: "rounded-[3px] bg-warn/15 text-warn-ink",
  danger: "rounded-[3px] bg-danger/15 text-danger-ink",
}

/* What the two layers must share, to the letter. */
const TYPE =
  "font-[family-name:var(--code-editor-font,var(--font-mono))] text-[length:max(16px,var(--code-editor-font-size,16px))] leading-[var(--code-editor-line-height,24px)] md:text-[length:var(--code-editor-font-size,calc(var(--fs-ui)_-_1px))] md:leading-[var(--code-editor-line-height,calc(var(--fs-ui)_+_6px))] font-normal tracking-normal [font-kerning:none] [font-variant-ligatures:none]"

const BRACKETS: Record<string, string> = { "(": ")", "[": "]", "{": "}", ")": "(", "]": "[", "}": "{" }
const PAIRS: Record<string, string> = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'", "`": "`" }
const LINE_COMMENT: Partial<Record<CodeLanguage, string>> = { sql: "--", js: "//", json: "//", bash: "#", yaml: "#", python: "#" }
const BLOCK_COMMENT: Partial<Record<CodeLanguage, [string, string]>> = { css: ["/*", "*/"], html: ["<!--", "-->"] }
/* Past this many lines only the ones in view are drawn. Wrapped text is always drawn whole, as its heights differ. */
const WINDOW_FROM = 300
const OVERSCAN = 30

/** The index of the line that holds `position`. */
function lineAt(starts: number[], position: number) {
  let low = 0
  let high = starts.length - 1
  while (low < high) {
    const middle = (low + high + 1) >> 1
    if (starts[middle]! <= position) low = middle
    else high = middle - 1
  }
  return low
}

/** The two brackets to light for a caret at `position`, skipping those in strings and comments. */
function matchBrackets(tokens: CodeToken[][], starts: number[], position: number): [number, number][] {
  const at = lineAt(starts, position)
  const column = position - starts[at]!
  const cache = new Map<number, [number, string][]>()
  const brackets = (line: number) => {
    let found = cache.get(line)
    if (!found) {
      found = []
      let offset = 0
      for (const token of tokens[line]!) {
        if (token.kind !== "string" && token.kind !== "comment") {
          for (let i = 0; i < token.text.length; i++) if (BRACKETS[token.text[i]!]) found.push([offset + i, token.text[i]!])
        }
        offset += token.text.length
      }
      cache.set(line, found)
    }
    return found
  }
  const here = brackets(at)
  let index = here.findIndex(([col]) => col === column - 1)
  if (index < 0) index = here.findIndex(([col]) => col === column)
  if (index < 0) return []
  const [col, char] = here[index]!
  const other = BRACKETS[char]!
  const step = "([{".includes(char) ? 1 : -1
  let depth = 0
  for (let line = at; line >= 0 && line < tokens.length; line += step) {
    const list = brackets(line)
    for (let i = line === at ? index : step > 0 ? 0 : list.length - 1; i >= 0 && i < list.length; i += step) {
      const [c, found] = list[i]!
      if (found === char) depth++
      else if (found === other && --depth === 0) return [[at, col], [line, c]]
    }
  }
  return []
}

type Segment = { from: number; to: number; tone: CodeMarkTone }

type RowProps = {
  index: number
  number: number | null
  tokens: CodeToken[]
  marks: Segment[] | undefined
  brackets: string | undefined
  current: boolean
  wrap: boolean
  single: boolean
  highlight: ((line: string, lineNumber: number) => CodeHighlight[]) | undefined
  className: string | undefined
  onNumber: (index: number) => void
}

function same<T>(a: T[] | undefined, b: T[] | undefined, equal: (x: T, y: T) => boolean) {
  if (a === b) return true
  if (!a || !b || a.length !== b.length) return false
  return a.every((item, i) => equal(item, b[i]!))
}

function sameRow(a: RowProps, b: RowProps) {
  return (
    a.index === b.index &&
    a.number === b.number &&
    a.brackets === b.brackets &&
    a.current === b.current &&
    a.wrap === b.wrap &&
    a.single === b.single &&
    a.highlight === b.highlight &&
    a.className === b.className &&
    a.onNumber === b.onNumber &&
    same(a.tokens, b.tokens, (x, y) => x.kind === y.kind && x.text === y.text) &&
    same(a.marks, b.marks, (x, y) => x.from === y.from && x.to === y.to && x.tone === y.tone)
  )
}

const Row = React.memo(function Row({ index, number, tokens, marks, brackets, current, wrap, single, highlight, className, onNumber }: RowProps) {
  const text = tokens.map((token) => token.text).join("")
  const lit = highlight?.(text, index + 1) ?? []
  const pairs = brackets ? brackets.split(",").map(Number) : []
  const cuts = new Set<number>()
  for (const range of lit) cuts.add(range.from).add(range.to)
  for (const range of marks ?? []) cuts.add(range.from).add(range.to)
  for (const column of pairs) cuts.add(column).add(column + 1)
  const sorted = Array.from(cuts).sort((a, b) => a - b)

  const parts: React.ReactNode[] = []
  let start = 0
  let next = 0
  for (const token of tokens) {
    const end = start + token.text.length
    let from = start
    while (from < end) {
      while (next < sorted.length && sorted[next]! <= from) next++
      const to = Math.min(end, sorted[next] ?? end)
      const light = lit.find((range) => range.from <= from && from < range.to)
      const mark = marks?.filter((range) => range.from <= from && from < range.to).sort((a, b) => RANK[b.tone] - RANK[a.tone])[0]
      const bracket = pairs.includes(from)
      parts.push(
        <span
          key={from}
          data-kind={token.kind}
          data-mark={mark?.tone}
          className={cn(
            KIND[token.kind],
            light && LIT[light.tone ?? "variable"],
            light?.className,
            mark && MARK[mark.tone],
            bracket && "group-focus-within/code:bg-[var(--code-bracket,color-mix(in_srgb,var(--ink)_16%,transparent))] group-focus-within/code:outline group-focus-within/code:outline-line-strong"
          )}
        >
          {token.text.slice(from - start, to - start)}
        </span>
      )
      from = to
    }
    start = end
  }

  const tone = marks?.reduce<CodeMarkTone | undefined>((worst, mark) => (!worst || RANK[mark.tone] > RANK[worst] ? mark.tone : worst), undefined)

  return (
    <div
      data-slot="code-editor-line"
      data-line={index}
      data-current={current || undefined}
      className={cn(
        "group/line flex min-w-full",
        current && !single && "group-focus-within/code:bg-[var(--code-current-line,color-mix(in_srgb,var(--ink)_5%,transparent))]",
        className
      )}
    >
      {number !== null ? (
        <span
          data-slot="code-editor-number"
          onPointerDown={(event) => {
            event.preventDefault()
            onNumber(index)
          }}
          className={cn(
            "sticky start-0 z-2 w-(--_gutter) shrink-0 cursor-default select-none bg-[var(--code-editor-bg,var(--field))] pe-2 text-end tabular-nums text-[var(--code-line-number,var(--ink-3))]",
            current &&
              "group-focus-within/code:bg-[image:linear-gradient(var(--code-current-line,color-mix(in_srgb,var(--ink)_5%,transparent)),var(--code-current-line,color-mix(in_srgb,var(--ink)_5%,transparent)))] group-focus-within/code:text-[var(--code-line-number-current,var(--ink))]",
            tone && cn(MARK_INK[tone], "font-semibold")
          )}
        >
          {number}
        </span>
      ) : null}
      <span
        data-slot="code-editor-text"
        className={cn(
          "block min-h-[1lh] min-w-0 flex-1 px-(--_pad-x) [tab-size:var(--_tab)]",
          wrap ? "whitespace-pre-wrap wrap-break-word" : "whitespace-pre"
        )}
      >
        {parts}
      </span>
    </div>
  )
}, sameRow)

type CodeEditorProps = Omit<React.ComponentProps<"textarea">, "value" | "defaultValue" | "onChange" | "className" | "style" | "wrap" | "children"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>
  language?: CodeLanguage
  /** The name of the field for a screen reader. "Code" when nothing else names it. */
  label?: string
  lineNumbers?: boolean
  /** The number of the first line. */
  startLine?: number
  wrap?: boolean
  /** One line, for an address or a header value. Enter runs or submits, and pasted line breaks are dropped. */
  singleLine?: boolean
  minLines?: number
  tabSize?: number
  /** Closes brackets and quotes. Off for plain text. */
  autoClose?: boolean
  marks?: CodeMark[]
  /** Lists the messages of the marks under the text. */
  showMessages?: boolean
  highlight?: (line: string, lineNumber: number) => CodeHighlight[]
  lineClassName?: (lineNumber: number) => string | undefined
  suggestions?: (context: CodeSuggestContext) => CodeSuggestion[] | Promise<CodeSuggestion[]>
  onRun?: (run: CodeRun) => SaveAnswer | Promise<SaveAnswer>
  onSelectionChange?: (selection: CodeSelection) => void
  header?: React.ReactNode
  footer?: React.ReactNode
  menuClassName?: string
  /** Read after the name, so a keyboard user knows the way out. */
  escapeHint?: string
  suggestionsLabel?: string
  messagesLabel?: string
  runFailedLabel?: string
  lineLabel?: (line: number, column: number) => string
  style?: React.CSSProperties
  className?: string
}

/*
 * How many closers after the caret an inserted text takes over. A closer that
 * belongs to an opener the text brings itself is new, so `now()` inside
 * `lower()` keeps the bracket of `lower`.
 */
function closersOver(insert: string, replaced: string, after: string) {
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" }
  const opened: { mark: string; at: number }[] = []
  const own = new Set<number>()
  for (let i = 0; i < insert.length; i++) {
    const mark = insert[i]
    const last = opened[opened.length - 1]
    if (last && last.mark === (pairs[mark] ?? mark) && /[)\]}"'`]/.test(mark)) {
      opened.pop()
      /* An opener that was typed already has its closer in the text. */
      if (replaced[last.at] !== last.mark) own.add(i)
    } else if (/[([{"'`]/.test(mark)) opened.push({ mark, at: i })
  }
  for (let k = insert.length; k > 0; k--) {
    const tail = insert.slice(-k)
    if (/^[)\]}"'`]+$/.test(tail) && after.startsWith(tail) && ![...tail].some((_, i) => own.has(insert.length - k + i))) return k
  }
  return 0
}

function CodeEditor({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  language = "text",
  label,
  lineNumbers = true,
  startLine = 1,
  wrap: wrapProp = false,
  singleLine = false,
  minLines = 3,
  tabSize = 2,
  autoClose = language !== "text",
  marks,
  showMessages = true,
  highlight,
  lineClassName,
  suggestions,
  onRun,
  onSelectionChange,
  header,
  footer,
  menuClassName,
  escapeHint = "Press Escape, then Tab to leave the editor.",
  suggestionsLabel = "Suggestions",
  messagesLabel = "Problems",
  runFailedLabel = "That did not run.",
  lineLabel = (line, column) => `Line ${line}, column ${column}`,
  readOnly,
  disabled,
  placeholder,
  style,
  className,
  ref,
  onKeyDown,
  onChange,
  onSelect,
  onScroll,
  onBlur,
  "aria-describedby": describedBy,
  "aria-label": ariaLabel,
  "aria-labelledby": labelledBy,
  "aria-invalid": ariaInvalid,
  ...props
}: CodeEditorProps) {
  const id = React.useId()
  const [inner, setInner] = React.useState(defaultValue)
  const raw = valueProp ?? inner
  const value = clean(raw, singleLine)
  const wrap = wrapProp && !singleLine
  const numbers = lineNumbers && !singleLine
  const editable = !readOnly && !disabled
  const trapsTab = editable && !singleLine

  const area = React.useRef<HTMLTextAreaElement>(null)
  const scroller = React.useRef<HTMLDivElement>(null)
  const content = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => area.current!, [])

  const tokens = React.useMemo(() => tokenize(value, language), [value, language])
  const starts = React.useMemo(() => {
    const list = [0]
    for (let at = value.indexOf("\n"); at >= 0; at = value.indexOf("\n", at + 1)) list.push(at + 1)
    return list
  }, [value])
  const count = starts.length

  /* The widest line in columns, so the box keeps its width while only part of it is drawn. */
  const columns = React.useMemo(() => {
    if (wrap) return 0
    let widest = 0
    for (const line of value.split("\n")) {
      let length = line.length
      if (/[\t\u2e80-\uffff]/.test(line)) {
        length = 0
        for (const char of line) length += char === "\t" ? tabSize : char >= "\u2e80" ? 2 : 1
      }
      if (length > widest) widest = length
    }
    return widest
  }, [value, wrap, tabSize])

  const [selection, setSelection] = React.useState<{ start: number; end: number }>({ start: 0, end: 0 })
  const start = Math.min(selection.start, value.length)
  const end = Math.min(selection.end, value.length)
  const [failed, setFailed] = React.useState("")

  /* Which lines are drawn. The same on the server and in the browser until it has been measured. */
  const windowed = !wrap && count > WINDOW_FROM
  const [view, setView] = React.useState({ first: 0, last: 100, height: 20 })
  const measure = React.useCallback(() => {
    const box = scroller.current
    if (!box || !content.current) return
    const height = parseFloat(getComputedStyle(content.current).lineHeight) || 20
    const first = Math.max(0, Math.floor(box.scrollTop / height / 10) * 10 - OVERSCAN)
    const last = first + Math.ceil(box.clientHeight / height) + OVERSCAN * 2 + 10
    setView((now) => (now.first === first && now.last === last && now.height === height ? now : { first, last, height }))
  }, [])
  React.useLayoutEffect(() => {
    if (!windowed) return
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(scroller.current!)
    return () => watch.disconnect()
  }, [windowed, measure, count])
  const first = windowed ? Math.min(view.first, Math.max(0, count - 1)) : 0
  const last = windowed ? Math.min(view.last, count) : count

  /* Where a character sits on the screen, read from the drawn text. */
  const caretRect = React.useCallback(
    (position: number) => {
      const line = lineAt(starts, position)
      const text = content.current?.querySelector(`[data-line="${line}"] > [data-slot=code-editor-text]`)
      if (!text) return null
      let left = position - starts[line]!
      const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const length = node.textContent!.length
        if (left <= length) {
          const range = document.createRange()
          range.setStart(node, left)
          range.collapse(true)
          const rect = range.getClientRects()[0]
          if (rect) return new DOMRect(rect.x, rect.y, 0, rect.height)
          break
        }
        left -= length
      }
      const box = text.getBoundingClientRect()
      const style = getComputedStyle(text)
      return new DOMRect(box.x + parseFloat(style.paddingLeft), box.y, 0, parseFloat(style.lineHeight) || box.height)
    },
    [starts]
  )

  /* Keeps the caret in view, past the line numbers that stay put at the side. */
  const reveal = React.useCallback(
    (position: number) => {
      const box = scroller.current
      if (!box) return
      const rect = caretRect(position)
      if (!rect) {
        box.scrollTop = Math.max(0, lineAt(starts, position) * view.height - box.clientHeight / 2)
        return
      }
      const around = box.getBoundingClientRect()
      const gutter = content.current?.querySelector("[data-slot=code-editor-number]")?.getBoundingClientRect().width ?? 0
      const left = around.left + gutter + 8
      const right = around.left + box.clientWidth - 8
      if (rect.left < left) box.scrollLeft -= left - rect.left + 16
      else if (rect.left > right) box.scrollLeft += rect.left - right + 16
      if (rect.top < around.top) box.scrollTop -= around.top - rect.top
      else if (rect.bottom > around.top + box.clientHeight) box.scrollTop += rect.bottom - around.top - box.clientHeight
    },
    [caretRect, starts, view.height]
  )

  const caret = React.useRef<number | null>(null)
  React.useLayoutEffect(() => {
    if (caret.current === null || document.activeElement !== area.current) return
    reveal(caret.current)
    caret.current = null
  })

  /* Suggestions */
  const [menu, setMenu] = React.useState<{ items: CodeSuggestion[]; active: number; position: number; word: string } | null>(null)
  const anchor = React.useRef<{ getBoundingClientRect: () => DOMRect }>(null)
  const asked = React.useRef(0)
  const askedAt = React.useRef(-1)
  const want = React.useRef<boolean | null>(null)
  const close = () => {
    asked.current++
    setMenu(null)
  }

  const report = React.useRef(onSelectionChange)
  React.useEffect(() => {
    report.current = onSelectionChange
  })
  const said = React.useRef("")
  function select() {
    const field = area.current
    if (!field) return
    const next = { start: field.selectionStart, end: field.selectionEnd }
    const moving = field.selectionDirection === "backward" ? next.start : next.end
    const key = `${next.start}:${next.end}:${field.value.length}`
    if (said.current === key) return
    said.current = key
    caret.current = moving
    setSelection(next)
    /* Suggestions belong to the place they were asked for. Typing asks again, any other move ends them. */
    if (want.current === null && (next.start !== next.end || next.start !== askedAt.current)) close()
    const before = field.value.slice(0, moving).split("\n")
    report.current?.({ ...next, line: before.length - 1 + startLine, column: before[before.length - 1]!.length + 1 })
  }

  /* React's onSelect misses a selection set from code, such as after putting a variable in. */
  const follow = React.useRef(select)
  React.useEffect(() => {
    follow.current = select
  })
  React.useEffect(() => {
    const moved = () => {
      if (document.activeElement === area.current) follow.current()
    }
    document.addEventListener("selectionchange", moved)
    return () => document.removeEventListener("selectionchange", moved)
  }, [])

  function commit(next: string) {
    if (valueProp === undefined) setInner(next)
    if (failed) setFailed("")
    onValueChange?.(next)
  }

  /* Every change the editor makes goes through the browser's own insert, so undo takes it back. */
  function edit(from: number, to: number, text: string, anchor = from + text.length, head = anchor) {
    const field = area.current!
    field.focus({ preventScroll: true })
    field.setSelectionRange(from, to)
    const done = text ? document.execCommand("insertText", false, text) : from === to || document.execCommand("delete")
    if (!done) {
      field.setRangeText(text, from, to, "end")
      field.dispatchEvent(new Event("input", { bubbles: true }))
    }
    field.setSelectionRange(anchor, head)
    select()
  }

  function jump(from: number, to = from) {
    const field = area.current!
    field.focus({ preventScroll: true })
    field.setSelectionRange(from, to)
    select()
    reveal(from)
  }

  /* One function for every row, so a row is not drawn again because of it. */
  const lineStarts = React.useRef({ starts, end: value.length })
  React.useLayoutEffect(() => {
    lineStarts.current = { starts, end: value.length }
  })
  const pickLine = React.useCallback((index: number) => {
    const { starts, end } = lineStarts.current
    area.current?.focus({ preventScroll: true })
    area.current?.setSelectionRange(starts[index]!, starts[index + 1] ?? end, "backward")
    area.current?.dispatchEvent(new Event("select", { bubbles: true }))
  }, [])

  /* Asking for suggestions */
  const ask = (explicit: boolean) => {
    const field = area.current
    if (!field || !suggestions || !editable) return
    const position = field.selectionStart
    const before = field.value.slice(field.value.lastIndexOf("\n", position - 1) + 1, position)
    const word = /[\w$]*$/.exec(before)![0]
    /* The open list stays while the next answer is on its way, but only for the same word. */
    const same = !!menu && menu.position - menu.word.length === position - word.length
    if (menu && !same) setMenu(null)
    if (!explicit && !same && !word && !/[.{]$/.test(before)) return close()
    const turn = ++asked.current
    askedAt.current = position
    const show = (items: CodeSuggestion[]) => {
      if (turn !== asked.current) return
      const rect = caretRect(position)
      if (!items.length || !rect) return setMenu(null)
      anchor.current = { getBoundingClientRect: () => rect }
      setMenu({ items: items.slice(0, 100), active: 0, position, word })
    }
    const answer = suggestions({ value: field.value, position, word, before, explicit })
    if (Array.isArray(answer)) show(answer)
    else answer.then(show, () => show([]))
  }
  /* After the text has been drawn, so the menu can find the caret in it. */
  React.useLayoutEffect(() => {
    if (want.current === null) return
    const explicit = want.current
    want.current = null
    ask(explicit)
  })

  function accept(item: CodeSuggestion) {
    const field = area.current!
    const position = field.selectionStart
    /* The word starts where it did when the list was made, also if more of it was typed since. */
    const from = item.from ?? (menu ? menu.position - menu.word.length : position)
    const insert = item.insert ?? item.label
    const after = field.value.slice(position)
    /* Closers that already follow are taken over, so `{{na}}` does not become `{{name}}}}`. */
    const over = closersOver(insert, field.value.slice(from, position), after)
    close()
    edit(from, position + over, insert, from + (item.caret ?? insert.length))
  }

  React.useEffect(() => {
    if (menu) document.getElementById(`${id}-option-${menu.active}`)?.scrollIntoView({ block: "nearest" })
  }, [menu, id])

  /* Run */
  const running = React.useRef(false)
  async function run() {
    const field = area.current!
    if (!onRun || running.current) return
    running.current = true
    setFailed("")
    const { selectionStart: from, selectionEnd: to } = field
    const answer = await attempt(() => onRun({ value: field.value, selection: field.value.slice(from, to), start: from, end: to }), runFailedLabel)
    running.current = false
    if (!answer.ok) setFailed(answer.message)
  }

  /* The whole lines the selection touches. */
  function block() {
    const field = area.current!
    const text = field.value
    const { selectionStart: from, selectionEnd: to } = field
    const head = text.lastIndexOf("\n", from - 1) + 1
    const last = to > from && text[to - 1] === "\n" ? to - 1 : to
    const found = text.indexOf("\n", last)
    const tail = found < 0 ? text.length : found
    return { from, to, head, tail, lines: text.slice(head, tail).split("\n") }
  }

  function replaceLines(next: string[]) {
    const { from, to, head, tail, lines } = block()
    const text = next.join("\n")
    const before = lines.join("\n")
    if (text === before) return
    const firstDelta = next[0]!.length - lines[0]!.length
    const anchor = Math.max(head, from === head && to > from ? from : from + firstDelta)
    edit(head, tail, text, anchor, Math.max(anchor, to + text.length - before.length))
  }

  function indent(out: boolean) {
    const { from, to, head, lines } = block()
    if (!out && !area.current!.value.slice(from, to).includes("\n")) {
      return edit(from, to, " ".repeat(tabSize - ((from - head) % tabSize)))
    }
    const step = new RegExp(`^(\\t| {1,${tabSize}})`)
    replaceLines(lines.map((line) => (out ? line.replace(step, "") : line ? " ".repeat(tabSize) + line : line)))
  }

  function toggleComment() {
    const { lines } = block()
    const filled = lines.filter((line) => line.trim())
    const pair = BLOCK_COMMENT[language]
    const mark = LINE_COMMENT[language]
    if (pair) {
      const [open, shut] = pair
      const on = filled.length > 0 && filled.every((line) => line.trim().startsWith(open) && line.trim().endsWith(shut))
      return replaceLines(
        lines.map((line) => {
          if (!line.trim()) return line
          const space = /^\s*/.exec(line)![0]
          const body = line.trim()
          return space + (on ? body.slice(open.length, -shut.length).replace(/^ | $/g, "") : `${open} ${body} ${shut}`)
        })
      )
    }
    if (!mark) return
    const on = filled.length > 0 && filled.every((line) => line.trimStart().startsWith(mark))
    const depth = filled.length ? Math.min(...filled.map((line) => /^\s*/.exec(line)![0].length)) : 0
    replaceLines(
      lines.map((line) => {
        if (!line.trim() && filled.length) return line
        if (!on) return `${line.slice(0, depth)}${mark} ${line.slice(depth)}`
        const at = line.indexOf(mark)
        return line.slice(0, at) + line.slice(at + mark.length).replace(/^ /, "")
      })
    )
  }

  /* After Escape, the next Tab leaves the editor and the next Escape closes a dialog around it. */
  const [escaped, setEscaped] = React.useState(false)
  function keys(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    const { key } = event
    if (event.nativeEvent.isComposing) return
    const field = event.currentTarget
    const command = event.metaKey || event.ctrlKey
    const leaving = escaped
    if (!["Shift", "Control", "Alt", "Meta"].includes(key)) setEscaped(key === "Escape" && !menu)

    if (menu) {
      if (key === "ArrowDown" || key === "ArrowUp") {
        event.preventDefault()
        const step = key === "ArrowDown" ? 1 : -1
        return setMenu({ ...menu, active: (menu.active + step + menu.items.length) % menu.items.length })
      }
      if ((key === "Enter" && !command) || (key === "Tab" && !event.shiftKey)) {
        event.preventDefault()
        return accept(menu.items[menu.active]!)
      }
      if (key === "Escape") {
        event.preventDefault()
        event.stopPropagation()
        return close()
      }
      if (key === "ArrowLeft" || key === "ArrowRight" || key === "Home" || key === "End" || key === "PageUp" || key === "PageDown") close()
    }

    if (key === "Enter" && command) {
      if (!onRun) return
      event.preventDefault()
      return void run()
    }
    if (singleLine && key === "Enter") {
      event.preventDefault()
      if (onRun) return void run()
      return field.form?.requestSubmit()
    }
    if (event.ctrlKey && key === " " && suggestions) {
      event.preventDefault()
      return ask(true)
    }
    if (!editable) return

    if (key === "Tab" && trapsTab && !command && !event.altKey) {
      if (leaving) return
      event.preventDefault()
      return indent(event.shiftKey)
    }
    if (command && (key === "/" || event.code === "Slash") && !singleLine) {
      event.preventDefault()
      return toggleComment()
    }
    /* AltGr counts as Control with Alt, and it types brackets on many keyboards. */
    if (event.metaKey || (event.ctrlKey && !event.altKey)) return

    const { selectionStart: from, selectionEnd: to } = field
    const text = field.value
    const next = text[to] ?? ""
    const previous = text[from - 1] ?? ""

    if (key === "Enter" && !singleLine) {
      event.preventDefault()
      const before = text.slice(text.lastIndexOf("\n", from - 1) + 1, from)
      const space = /^[ \t]*/.exec(before)![0]
      const opens = language !== "text" && (/[([{]\s*$/.test(before) || ((language === "python" || language === "yaml") && /:\s*$/.test(before)))
      const inner = space + (opens ? " ".repeat(tabSize) : "")
      const between = opens && from === to && BRACKETS[previous] === next && next !== ""
      return edit(from, to, `\n${inner}${between ? `\n${space}` : ""}`, from + 1 + inner.length)
    }
    if (!autoClose) return
    if (from === to && next === key && (")]}".includes(key) || "\"'`".includes(key))) {
      event.preventDefault()
      field.setSelectionRange(from + 1, from + 1)
      return select()
    }
    if (PAIRS[key]) {
      const quote = PAIRS[key] === key
      if (from !== to) {
        event.preventDefault()
        return edit(from, to, key + text.slice(from, to) + PAIRS[key], from + 1, to + 1)
      }
      if (/^[\w$]/.test(next) || (quote && /[\w$\\"'`]/.test(previous))) return
      event.preventDefault()
      edit(from, to, key + PAIRS[key], from + 1)
      if (suggestions && key === "{") want.current = false
      return
    }
    if (")]}".includes(key) && from === to) {
      const head = text.lastIndexOf("\n", from - 1) + 1
      const before = text.slice(head, from)
      if (before && !before.trim()) {
        event.preventDefault()
        return edit(head, from, before.slice(0, Math.max(0, before.length - tabSize)) + key)
      }
    }
    if (key === "Backspace" && from === to && !event.altKey && previous && PAIRS[previous] === next) {
      event.preventDefault()
      return edit(from - 1, from + 1, "")
    }
  }

  /* Marks, by line */
  const problems = React.useMemo(
    () =>
      (marks ?? []).map((mark) => {
        const place = (at: number) => Math.max(0, raw === value ? Math.min(at, value.length) : clean(raw.slice(0, Math.max(0, at)), singleLine).length)
        const from = place(mark.from)
        const to = Math.max(from, place(mark.to))
        const line = lineAt(starts, from)
        return { ...mark, from, to, tone: mark.tone ?? ("danger" as const), line, column: from - starts[line]! }
      }),
    [marks, raw, value, starts, singleLine]
  )
  const byLine = React.useMemo(() => {
    const map = new Map<number, Segment[]>()
    for (const { from, to, tone, line } of problems) {
      const until = lineAt(starts, Math.max(from, to - 1))
      for (let i = line; i <= until; i++) {
        const length = (starts[i + 1] ?? value.length + 1) - 1 - starts[i]!
        let a = Math.max(0, from - starts[i]!)
        let b = Math.min(length, to - starts[i]!)
        /* A mark with no letter of its own, at a line's end, takes the one before. */
        if (b <= a) {
          b = Math.min(length, a + 1)
          a = Math.max(0, b - 1)
        }
        if (!map.has(i)) map.set(i, [])
        map.get(i)!.push({ from: a, to: b, tone })
      }
    }
    return map
  }, [problems, starts, value])

  const pairs = React.useMemo(() => {
    const map = new Map<number, string>()
    if (start !== end || language === "text") return map
    for (const [line, column] of matchBrackets(tokens, starts, start)) map.set(line, map.has(line) ? `${map.get(line)},${column}` : String(column))
    return map
  }, [tokens, starts, start, end, language])

  const currentLine = lineAt(starts, start)
  const digits = Math.max(2, String(startLine + count - 1).length)
  const invalid = ariaInvalid ?? (problems.some((problem) => problem.tone === "danger") || undefined)

  return (
    <div
      data-slot="code-editor"
      data-language={language}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
      dir="ltr"
      style={
        {
          "--_pad-x": "var(--code-editor-padding-x,12px)",
          "--_py": singleLine ? "var(--code-editor-padding-y,6px)" : "var(--code-editor-padding-y,10px)",
          "--_tab": tabSize,
          "--_gutter": numbers ? `var(--code-editor-gutter,calc(${digits}ch + 20px))` : "0px",
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        "group/code relative flex min-w-0 flex-col overflow-hidden rounded-(--code-editor-radius,var(--radius)) border border-[var(--code-editor-border,var(--line-field))] bg-[var(--code-editor-bg,var(--field))] text-start text-ink after:pointer-events-none after:absolute after:inset-0 after:z-3 after:rounded-[inherit] has-[textarea:focus-visible]:after:focus-outline-inset has-[textarea[aria-invalid=true]]:border-danger data-disabled:opacity-60",
        className
      )}
    >
      {header ? (
        <div data-slot="code-editor-header" className="shrink-0 border-b border-line">
          {header}
        </div>
      ) : null}
      <div
        ref={scroller}
        data-slot="code-editor-scroller"
        /* Not a stop of its own: the textarea inside is, and arrows there move the view. */
        tabIndex={-1}
        onScroll={() => {
          if (windowed) measure()
          if (menu) close()
        }}
        className={cn(
          "relative min-h-0 flex-1 overflow-auto outline-none max-h-(--code-editor-max-height,none)",
          singleLine && "[scrollbar-width:none]"
        )}
      >
        <div
          ref={content}
          data-slot="code-editor-content"
          className={cn("relative min-h-full py-(--_py)", TYPE, !wrap && "w-max min-w-full")}
          style={{
            minHeight: singleLine ? undefined : `max(100%, calc(${minLines}lh + var(--_py) * 2))`,
            /* One more column for the caret after the last letter. */
            minWidth: wrap ? undefined : `max(100%, calc(var(--_gutter) + var(--_pad-x) * 2 + ${columns + 1}ch))`,
          }}
        >
          <div
            data-slot="code-editor-highlight"
            aria-hidden="true"
            className="forced-colors:invisible"
            style={windowed ? { paddingTop: first * view.height, paddingBottom: (count - last) * view.height } : undefined}
          >
            {tokens.slice(first, last).map((line, at) => {
              const index = first + at
              return (
                <Row
                  key={index}
                  index={index}
                  number={numbers ? startLine + index : null}
                  tokens={line}
                  marks={byLine.get(index)}
                  brackets={pairs.get(index)}
                  current={index === currentLine}
                  wrap={wrap}
                  single={singleLine}
                  highlight={highlight}
                  className={lineClassName?.(startLine + index)}
                  onNumber={pickLine}
                />
              )
            })}
          </div>
          <textarea
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
            autoComplete="off"
            {...props}
            ref={area}
            data-slot="code-editor-input"
            rows={1}
            wrap={wrap ? "soft" : "off"}
            value={value}
            readOnly={readOnly}
            disabled={disabled}
            placeholder={placeholder}
            aria-label={ariaLabel ?? (labelledBy ? undefined : (label ?? (props.id ? undefined : "Code")))}
            aria-labelledby={labelledBy}
            aria-invalid={invalid}
            aria-multiline={singleLine ? false : undefined}
            aria-autocomplete={suggestions ? "list" : undefined}
            aria-controls={menu ? `${id}-menu` : undefined}
            aria-activedescendant={menu ? `${id}-option-${menu.active}` : undefined}
            aria-describedby={cn(trapsTab && `${id}-hint`, showMessages && problems.length > 0 && `${id}-problems`, describedBy) || undefined}
            onChange={(event) => {
              onChange?.(event)
              let next = event.target.value
              if (singleLine) next = next.replace(/[\r\n]+/g, "")
              commit(next)
              const kind = (event.nativeEvent as InputEvent).inputType ?? ""
              if (suggestions) {
                if (kind === "insertText" || (menu && kind.startsWith("delete"))) want.current = false
                else if (menu) close()
              }
              select()
            }}
            onSelect={(event) => {
              onSelect?.(event)
              select()
            }}
            /* Tells a dialog around it that Escape is taken. */
            data-escape={menu || (trapsTab && !escaped) ? "" : undefined}
            onKeyDown={(event) => {
              /* That dialog has prevented this one to stay open, so only a call of your own counts. */
              const spared = wasSpared(event.nativeEvent)
              const prevent = event.preventDefault
              let yours = false
              event.preventDefault = () => {
                yours = true
                prevent.call(event)
              }
              onKeyDown?.(event)
              event.preventDefault = prevent
              if (!yours && (!event.defaultPrevented || spared)) keys(event)
            }}
            onScroll={(event) => {
              onScroll?.(event)
              event.currentTarget.scrollTop = 0
              event.currentTarget.scrollLeft = 0
            }}
            onBlur={(event) => {
              onBlur?.(event)
              setEscaped(false)
              if (!document.getElementById(`${id}-menu`)?.contains(event.relatedTarget)) close()
            }}
            className={cn(
              "absolute inset-0 z-1 block size-full resize-none overflow-hidden border-0 bg-transparent py-(--_py) pe-(--_pad-x) ps-[calc(var(--_gutter)_+_var(--_pad-x))] text-transparent outline-none [tab-size:var(--_tab)] caret-[var(--code-caret,var(--ink))] placeholder:text-ink-3 selection:bg-[var(--code-selection,color-mix(in_srgb,var(--brand)_22%,transparent))] selection:text-transparent forced-colors:text-[CanvasText]",
              /* The same size as the layer under it, said again because a textarea does not take it from around it. */
              TYPE,
              wrap ? "whitespace-pre-wrap wrap-break-word" : "whitespace-pre"
            )}
          />
        </div>
      </div>
      {trapsTab ? (
        <span id={`${id}-hint`} className="sr-only">
          {escapeHint}
        </span>
      ) : null}
      <div role="alert" data-slot="code-editor-error" className={cn("shrink-0 text-[length:var(--fs-ui)] text-danger-ink", failed && "border-t border-line px-(--_pad-x) py-1.5")}>
        {failed}
      </div>
      {showMessages && problems.length ? (
        <ul
          id={`${id}-problems`}
          data-slot="code-editor-messages"
          aria-label={messagesLabel}
          aria-live="polite"
          className="max-h-28 shrink-0 overflow-y-auto border-t border-line py-1 text-[length:var(--fs-ui)]"
        >
          {problems.map((problem, index) => (
            <li key={index}>
              <button
                type="button"
                data-slot="code-editor-message"
                data-tone={problem.tone}
                onClick={() => jump(problem.from, problem.to)}
                className="flex w-full items-baseline gap-2 px-(--_pad-x) py-0.5 text-start hover:bg-hover focus-ring-inset"
              >
                <span aria-hidden="true" className={cn("size-1.5 shrink-0 self-center rounded-full bg-current", MARK_INK[problem.tone])} />
                <span className="min-w-0 flex-1">{problem.message}</span>
                <span className="shrink-0 tabular-nums text-ink-2">{lineLabel(problem.line + startLine, problem.column + 1)}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {footer ? (
        <div data-slot="code-editor-footer" className="shrink-0 border-t border-line">
          {footer}
        </div>
      ) : null}
      {suggestions ? (
        <Popover open={!!menu} onOpenChange={(open) => !open && close()}>
          <PopoverAnchor virtualRef={anchor as React.RefObject<{ getBoundingClientRect: () => DOMRect }>} />
          <PopoverContent
            dir="ltr"
            align="start"
            side="bottom"
            sideOffset={4}
            onOpenAutoFocus={(event) => event.preventDefault()}
            onCloseAutoFocus={(event) => event.preventDefault()}
            onInteractOutside={(event) => {
              if (event.target === area.current) event.preventDefault()
            }}
            className={cn("w-64 p-1", menuClassName)}
          >
            <ul id={`${id}-menu`} role="listbox" aria-label={suggestionsLabel} data-slot="code-editor-suggestions" className="max-h-56 overflow-y-auto">
              {menu?.items.map((item, index) => (
                <li
                  key={index}
                  id={`${id}-option-${index}`}
                  role="option"
                  aria-selected={index === menu.active}
                  data-slot="code-editor-suggestion"
                  /* The focus stays in the text while the row is pressed. */
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => accept(item)}
                  onPointerMove={() => index !== menu.active && setMenu({ ...menu, active: index })}
                  className="flex cursor-default items-center gap-3 rounded-lg px-2 py-1 aria-selected:bg-hover"
                >
                  <span className="min-w-0 flex-1 truncate font-[family-name:var(--code-editor-font,var(--font-mono))]">{item.label}</span>
                  {item.detail ? <span className="shrink-0 text-ink-2">{item.detail}</span> : null}
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
      ) : null}
    </div>
  )
}

export {
  CodeEditor,
  highlightVariables,
  type CodeEditorProps,
  type CodeHighlight,
  type CodeMark,
  type CodeMarkTone,
  type CodeRun,
  type CodeSelection,
  type CodeSuggestContext,
  type CodeSuggestion,
}
