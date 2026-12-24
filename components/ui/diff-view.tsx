"use client"

import * as React from "react"

import { tokenize, type CodeLanguage, type CodeToken } from "@/lib/code-tokens"
import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/ui/copy-button"
import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down"
import { PlusIcon } from "@/components/icons/plus"

/*
 * The changes in one file, from a unified patch or from two texts.
 *
 * Rows are drawn in chunks of 40, and only the chunks near the window (or near
 * the diff's own scroller with maxHeight) are in the page, so ten thousand
 * lines scroll like a hundred. A chunk that holds a comment or the active row
 * stays, so a half written comment is never lost.
 *
 * The browser's own find only sees what is drawn. Use query and match.
 *
 * To give it a look of its own set these, all with a token as fallback:
 * --diff-bg --diff-line --diff-radius
 * --diff-font --diff-font-size --diff-line-height --diff-tab-size
 * --diff-gutter-width --diff-gutter-bg --diff-gutter-ink
 * --diff-add-bg --diff-add-gutter-bg --diff-add-word-bg --diff-add-ink
 * --diff-del-bg --diff-del-gutter-bg --diff-del-word-bg --diff-del-ink
 * --diff-empty-bg --diff-hunk-bg --diff-hunk-ink
 * --diff-selected-bg --diff-selected-gutter-bg --diff-match-bg
 * --diff-comment-bg --diff-comment-ink --diff-note-bg --diff-note-width
 * --diff-header-bg --diff-header-height --diff-header-top --diff-header-font-size
 * --code-plain --code-keyword --code-string --code-number --code-comment --code-name
 * --code-punctuation
 */

type DiffSide = "old" | "new"
type DiffMode = "unified" | "split"

type DiffLine = {
  type: "context" | "add" | "del"
  text: string
  /** Line number in the old file. Missing on an added line. */
  oldNumber?: number
  /** Line number in the new file. Missing on a removed line. */
  newNumber?: number
  /** The file has no newline after this line. */
  noNewline?: boolean
}

type DiffHunk = {
  oldStart: number
  oldLines: number
  newStart: number
  newLines: number
  /** The text after the second @@, usually the function the hunk is in. */
  section: string
  lines: DiffLine[]
}

type DiffFile = {
  oldPath?: string
  newPath?: string
  status: "modified" | "added" | "deleted" | "renamed"
  binary: boolean
  hunks: DiffHunk[]
  additions: number
  deletions: number
}

type DiffRange = { side: DiffSide; start: number; end: number }
type DiffCommentRange = DiffRange & { lines: string[] }

type DiffAnnotation = {
  id: string
  side: DiffSide
  /** The line it sits under. 0 puts it above the first line, for a comment on the whole file. */
  line: number
  content: React.ReactNode
}

const DIFF_LABELS = {
  diff: "Changes",
  help: "Arrow keys move between lines, Shift and an arrow picks a range, Enter comments or opens folded lines.",
  added: "Added",
  removed: "Removed",
  comment: "Comment on this line",
  expandUp: "Show lines above",
  expandDown: "Show lines below",
  expandAll: (count: number) => `Show ${count} unchanged ${count === 1 ? "line" : "lines"}`,
  shown: (count: number) => `${count} more ${count === 1 ? "line" : "lines"} shown`,
  noNewline: "No newline at end of file",
  binary: "Binary file, not shown.",
  renamed: "File renamed without changes.",
  unchanged: "No changes.",
  lineEndings: "Only the line endings changed.",
  empty: "Empty file.",
  large: (count: number) => `Large diff with ${count.toLocaleString("en-US")} lines is not shown by default.`,
  load: "Show diff",
  fold: "Fold file",
  unfold: "Unfold file",
  copyPath: "Copy file path",
  stats: (additions: number, deletions: number) => `${additions} ${additions === 1 ? "addition" : "additions"}, ${deletions} ${deletions === 1 ? "deletion" : "deletions"}`,
}
type DiffLabels = typeof DIFF_LABELS

/* ----- reading a patch and comparing two texts ----- */

function emptyFile(): DiffFile {
  return { status: "modified", binary: false, hunks: [], additions: 0, deletions: 0 }
}

/** Cuts a patch of many files into one patch for each. */
function splitPatch(patch: string): string[] {
  const lines = patch.split("\n")
  const git = lines.some((line) => line.startsWith("diff --git "))
  const parts: string[][] = []
  let headed = false
  let oldLeft = 0
  let newLeft = 0
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!
    const inHunk = oldLeft > 0 || newLeft > 0
    const starts = git ? line.startsWith("diff --git ") : !inHunk && line.startsWith("--- ") && lines[i + 1]?.startsWith("+++ ")
    if (!i) headed = !!starts
    if (starts || !parts.length) parts.push([])
    parts[parts.length - 1]!.push(line)
    const hunk = /^@@ -\d+(?:,(\d+))? \+\d+(?:,(\d+))? @@/.exec(line)
    if (hunk) {
      oldLeft = Number(hunk[1] ?? 1)
      newLeft = Number(hunk[2] ?? 1)
    } else if (inHunk && line[0] !== "\\") {
      if (line[0] !== "+") oldLeft--
      if (line[0] !== "-") newLeft--
    }
  }
  /* What a commit or a tool writes above its first file is not a file. */
  if (parts.length > 1 && !headed && !parts[0]!.some((line) => line.startsWith("@@ "))) parts.shift()
  return parts.map((part) => part.join("\n")).filter((part) => part.trim())
}

/** Reads the unified diff of one file, with or without the lines git puts above it. */
function parsePatch(patch: string): DiffFile {
  const file = emptyFile()
  const lines = patch.split("\n")
  const path = (value: string) => {
    const name = value.split("\t")[0]!.replace(/^"|"$/g, "")
    return name === "/dev/null" ? undefined : name.replace(/^[ab]\//, "")
  }
  let i = 0
  for (; i < lines.length && !lines[i]!.startsWith("@@"); i++) {
    const line = lines[i]!.replace(/\r$/, "")
    const git = /^diff --git a\/(.*) b\/(.*)$/.exec(line)
    if (git) {
      file.oldPath = git[1]
      file.newPath = git[2]
    } else if (line.startsWith("--- ")) {
      file.oldPath = path(line.slice(4))
      if (!file.oldPath) file.status = "added"
    } else if (line.startsWith("+++ ")) {
      file.newPath = path(line.slice(4))
      if (!file.newPath) file.status = "deleted"
    } else if (line.startsWith("rename from ")) {
      file.oldPath = line.slice(12)
      file.status = "renamed"
    } else if (line.startsWith("rename to ")) {
      file.newPath = line.slice(10)
      file.status = "renamed"
    } else if (line.startsWith("new file mode")) file.status = "added"
    else if (line.startsWith("deleted file mode")) file.status = "deleted"
    else if (line.startsWith("Binary files ") || line.startsWith("GIT binary patch")) file.binary = true
  }
  while (i < lines.length) {
    const head = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/.exec(lines[i]!.replace(/\r$/, ""))
    i++
    if (!head) continue
    const hunk: DiffHunk = { oldStart: Number(head[1]), oldLines: Number(head[2] ?? 1), newStart: Number(head[3]), newLines: Number(head[4] ?? 1), section: head[5] ?? "", lines: [] }
    let oldNumber = hunk.oldStart
    let newNumber = hunk.newStart
    let oldLeft = hunk.oldLines
    let newLeft = hunk.newLines
    for (; i < lines.length; i++) {
      const raw = lines[i]!
      if (raw[0] === "\\") {
        const last = hunk.lines[hunk.lines.length - 1]
        if (last) last.noNewline = true
        continue
      }
      if (oldLeft <= 0 && newLeft <= 0) break
      const sign = raw[0]
      const text = raw.slice(1).replace(/\r$/, "")
      if (sign === "+") {
        hunk.lines.push({ type: "add", text, newNumber: newNumber++ })
        file.additions++
        newLeft--
      } else if (sign === "-") {
        hunk.lines.push({ type: "del", text, oldNumber: oldNumber++ })
        file.deletions++
        oldLeft--
      } else if (sign === " " || (raw === "" && i < lines.length - 1)) {
        hunk.lines.push({ type: "context", text, oldNumber: oldNumber++, newNumber: newNumber++ })
        oldLeft--
        newLeft--
      } else break
    }
    file.hunks.push(hunk)
  }
  return file
}

function textLines(text: string) {
  if (!text) return []
  const lines = text.split("\n").map((line) => line.replace(/\r$/, ""))
  if (text.endsWith("\n")) lines.pop()
  return lines
}

/* The lines that appear once in each list and keep their order (the patience diff), as pairs of places. */
function uniqueMatches(a: string[], b: string[]) {
  const seen = new Map<string, { a: number; b: number; times: number }>()
  a.forEach((line, i) => {
    const was = seen.get(line)
    if (was) was.times = 2
    else seen.set(line, { a: i, b: -1, times: 0 })
  })
  b.forEach((line, i) => {
    const was = seen.get(line)
    if (!was || was.times > 1) return
    if (was.b >= 0) was.times = 2
    else was.b = i
  })
  const pairs: [number, number][] = []
  for (const item of seen.values()) if (item.times < 2 && item.b >= 0) pairs.push([item.a, item.b])
  /* The longest run whose places in b only go up. */
  const ends: number[] = []
  const back: number[] = []
  pairs.forEach(([, y], i) => {
    let low = 0
    let high = ends.length
    while (low < high) {
      const middle = (low + high) >> 1
      if (pairs[ends[middle]!]![1] < y) low = middle + 1
      else high = middle
    }
    back[i] = low ? ends[low - 1]! : -1
    ends[low] = i
  })
  const out: [number, number][] = []
  for (let i = ends.length ? ends[ends.length - 1]! : -1; i >= 0; i = back[i]!) out.push(pairs[i]!)
  return out.reverse()
}

/*
 * The shortest edit between two lists (Myers): "=" kept, "-" taken out, "+" put
 * in. Past `limit` edits it gives up and replaces the whole middle, so two
 * unlike files never stall the page.
 */
function editScript(a: string[], b: string[], limit = 2000): string {
  let head = 0
  while (head < a.length && head < b.length && a[head] === b[head]) head++
  let tail = 0
  while (tail < a.length - head && tail < b.length - head && a[a.length - 1 - tail] === b[b.length - 1 - tail]) tail++
  const n = a.length - head - tail
  const m = b.length - head - tail
  let middle = "-".repeat(n) + "+".repeat(m)
  const anchors = n + m > limit ? uniqueMatches(a.slice(head, head + n), b.slice(head, head + m)) : []
  if (anchors.length) {
    /* A long file is cut at the lines it shares, so each piece stays small. */
    let x = head
    let y = head
    middle = ""
    for (const [i, j] of anchors) {
      middle += editScript(a.slice(x, head + i), b.slice(y, head + j), limit) + "="
      x = head + i + 1
      y = head + j + 1
    }
    middle += editScript(a.slice(x, head + n), b.slice(y, head + m), limit)
  } else if (n && m) {
    const max = Math.min(n + m, limit)
    const v = new Int32Array(2 * max + 2)
    const trace: Int32Array[] = []
    let found = -1
    for (let d = 0; d <= max && found < 0; d++) {
      for (let k = -d; k <= d; k += 2) {
        let x = k === -d || (k !== d && v[max + k - 1]! < v[max + k + 1]!) ? v[max + k + 1]! : v[max + k - 1]! + 1
        let y = x - k
        while (x < n && y < m && a[head + x] === b[head + y]) {
          x++
          y++
        }
        v[max + k] = x
        if (x >= n && y >= m) {
          found = d
          break
        }
      }
      trace.push(v.slice(max - d, max + d + 1))
    }
    if (found >= 0) {
      const out: string[] = []
      let x = n
      let y = m
      for (let d = found; d > 0; d--) {
        const before = trace[d - 1]!
        const at = (k: number) => before[k + d - 1] ?? 0
        const k = x - y
        const down = k === -d || (k !== d && at(k - 1) < at(k + 1))
        const prevK = down ? k + 1 : k - 1
        const prevX = at(prevK)
        const prevY = prevX - prevK
        const startX = down ? prevX : prevX + 1
        while (x > startX) {
          out.push("=")
          x--
          y--
        }
        out.push(down ? "+" : "-")
        x = prevX
        y = prevY
      }
      while (x-- > 0) out.push("=")
      middle = out.reverse().join("")
    }
  }
  return "=".repeat(head) + middle + "=".repeat(tail)
}

/** Compares two texts line by line and cuts the result into hunks. */
function diffTexts(oldText: string, newText: string, { context = 3, oldPath, newPath }: { context?: number; oldPath?: string; newPath?: string } = {}): DiffFile {
  const a = textLines(oldText)
  const b = textLines(newText)
  const all: DiffLine[] = []
  let x = 0
  let y = 0
  let removed: DiffLine[] = []
  let added: DiffLine[] = []
  const flush = () => {
    for (const line of removed) all.push(line)
    for (const line of added) all.push(line)
    removed = []
    added = []
  }
  /* A last line that lost or gained its newline has changed, as git says too. */
  const openA = !!oldText && !oldText.endsWith("\n")
  const openB = !!newText && !newText.endsWith("\n")
  const keys = (list: string[], open: boolean) => (open && openA !== openB ? [...list.slice(0, -1), `${list[list.length - 1]}\n`] : list)
  for (const op of editScript(keys(a, openA), keys(b, openB))) {
    if (op === "-") removed.push({ type: "del", text: a[x]!, oldNumber: ++x })
    else if (op === "+") added.push({ type: "add", text: b[y]!, newNumber: ++y })
    else {
      flush()
      all.push({ type: "context", text: a[x]!, oldNumber: ++x, newNumber: ++y })
    }
  }
  flush()
  for (const line of all) if ((openA && line.oldNumber === a.length) || (openB && line.newNumber === b.length)) line.noNewline = true
  const file: DiffFile = { ...emptyFile(), oldPath, newPath }
  if (!a.length && b.length) file.status = "added"
  else if (a.length && !b.length) file.status = "deleted"
  else if (oldPath && newPath && oldPath !== newPath) file.status = "renamed"
  const ranges: [number, number][] = []
  all.forEach((line, i) => {
    if (line.type === "context") return
    if (line.type === "add") file.additions++
    else file.deletions++
    const last = ranges[ranges.length - 1]
    if (last && i - context <= last[1] + 1) last[1] = Math.min(all.length - 1, i + context)
    else ranges.push([Math.max(0, i - context), Math.min(all.length - 1, i + context)])
  })
  let oldSeen = 0
  let newSeen = 0
  let at = 0
  for (const [from, to] of ranges) {
    for (; at < from; at++) {
      if (all[at]!.type !== "add") oldSeen++
      if (all[at]!.type !== "del") newSeen++
    }
    const lines = all.slice(from, to + 1)
    const oldLines = lines.filter((line) => line.type !== "add").length
    const newLines = lines.filter((line) => line.type !== "del").length
    file.hunks.push({ oldStart: oldLines ? oldSeen + 1 : oldSeen, oldLines, newStart: newLines ? newSeen + 1 : newSeen, newLines, section: "", lines })
  }
  return file
}

/** Added and removed lines, for a list of files. */
function diffStats(source: string | DiffFile | { oldText: string; newText: string }) {
  const file = typeof source === "string" ? parsePatch(source) : "hunks" in source ? source : diffTexts(source.oldText, source.newText)
  return { additions: file.additions, deletions: file.deletions }
}

/* ----- colours and changed words ----- */

type Span = [number, number]

/** The words that differ between a removed line and the line that took its place. */
function changedWords(before: string, after: string): [Span[], Span[]] | null {
  if (before.length > 1000 || after.length > 1000) return null
  const split = (text: string) => text.match(/[\p{L}\p{N}_]+|\s+|[^\p{L}\p{N}_\s]/gu) ?? []
  const a = split(before)
  const b = split(after)
  const sides: [Span[], Span[]] = [[], []]
  let x = 0
  let y = 0
  let inA = 0
  let inB = 0
  let same = 0
  const push = (list: Span[], from: number, to: number) => {
    const last = list[list.length - 1]
    if (last && from - last[1] <= 1) last[1] = to
    else list.push([from, to])
  }
  for (const op of editScript(a, b, 400)) {
    if (op === "=") {
      if (a[x]!.trim()) same += a[x]!.length
      inA += a[x++]!.length
      inB += b[y++]!.length
    } else if (op === "-") {
      push(sides[0], inA, inA + a[x]!.length)
      inA += a[x++]!.length
    } else {
      push(sides[1], inB, inB + b[y]!.length)
      inB += b[y++]!.length
    }
  }
  /* Two lines with little in common are two lines, not an edit of one. */
  return same * 3 < Math.min(before.replace(/\s/g, "").length, after.replace(/\s/g, "").length) ? null : sides
}

const LANGUAGES: Record<string, CodeLanguage> = {
  sql: "sql", json: "json", js: "js", jsx: "js", ts: "js", tsx: "js", mjs: "js", cjs: "js", sh: "bash", bash: "bash", zsh: "bash",
  html: "html", xml: "html", svg: "html", css: "css", yaml: "yaml", yml: "yaml", py: "python",
}

const TOKEN_CLASS: Record<CodeToken["kind"], string | undefined> = {
  plain: "text-(--code-plain,var(--ink))",
  keyword: "text-(--code-keyword,var(--ink-2))",
  string: "text-(--code-string,var(--ink-2))",
  number: "text-(--code-number,var(--ink))",
  comment: "text-(--code-comment,var(--ink-2)) italic",
  name: "text-(--code-name,var(--ink))",
  punctuation: "text-(--code-punctuation,var(--ink-3))",
}

/** The tokens of one line, cut again where a changed word or a search hit starts and ends. */
function paint(text: string, tokens: CodeToken[] | undefined, words: Span[] | undefined, query: string, wordClass: string) {
  const hits: Span[] = []
  if (query) {
    const low = text.toLowerCase()
    const want = query.toLowerCase()
    for (let at = low.indexOf(want); at >= 0; at = low.indexOf(want, at + want.length)) hits.push([at, at + want.length])
  }
  const parts = tokens ?? [{ text, kind: "plain" as const }]
  const out: React.ReactNode[] = []
  let at = 0
  parts.forEach((token, i) => {
    const end = at + token.text.length
    const cuts = [at, end]
    for (const span of [...(words ?? []), ...hits]) for (const edge of span) if (edge > at && edge < end) cuts.push(edge)
    cuts.sort((a, b) => a - b)
    for (let c = 0; c < cuts.length - 1; c++) {
      const from = cuts[c]!
      const to = cuts[c + 1]!
      if (from === to) continue
      const piece = text.slice(from, to)
      const word = words?.some(([a, b]) => from >= a && to <= b)
      const hit = hits.some(([a, b]) => from >= a && to <= b)
      const name = cn(TOKEN_CLASS[token.kind], word && wordClass, hit && "rounded-[2px] bg-(--diff-match-bg,color-mix(in_srgb,var(--warn)_38%,transparent))")
      out.push(
        name ? (
          <span key={`${i}.${c}`} className={name} data-changed={word || undefined} data-match={hit || undefined}>
            {piece}
          </span>
        ) : (
          piece
        )
      )
    }
    at = end
  })
  return out
}

/* The colours of a side are worked out once, the first time one of its lines is drawn. */
function tokenReader(file: DiffFile, lang: CodeLanguage, oldText: string | undefined, newText: string | undefined) {
  const whole: Partial<Record<DiffSide, CodeToken[][]>> = {}
  const hunks = new Map<string, Map<DiffLine, CodeToken[]>>()
  return (cell: Cell, side: DiffSide) => {
    if (lang === "text") return undefined
    const { line, hunk } = cell
    const all = side === "old" ? oldText : newText
    const number = side === "old" ? line.oldNumber : line.newNumber
    let tokens: CodeToken[] | undefined
    if (all !== undefined && number) tokens = (whole[side] ??= tokenize(all.replace(/\r/g, ""), lang))[number - 1]
    else if (hunk >= 0) {
      const key = `${hunk}${side}`
      let map = hunks.get(key)
      if (!map) {
        const lines = file.hunks[hunk]!.lines.filter((item) => item.type !== (side === "old" ? "add" : "del"))
        const out = tokenize(lines.map((item) => item.text).join("\n"), lang)
        map = new Map(lines.map((item, i) => [item, out[i] ?? []]))
        hunks.set(key, map)
      }
      tokens = map.get(line)
    }
    /* A text that does not match the patch would colour the wrong words. */
    let length = 0
    for (const token of tokens ?? []) length += token.text.length
    return length === line.text.length ? tokens : undefined
  }
}

/* The changed words of a pair of lines, worked out when one of them is drawn. */
function wordReader(file: DiffFile) {
  const pairs = new Map<DiffLine, DiffLine>()
  const done = new Map<DiffLine, Span[] | undefined>()
  for (const hunk of file.hunks) {
    let removed: DiffLine[] = []
    let next = 0
    for (const line of hunk.lines) {
      if (line.type === "del") {
        if (next) {
          removed = []
          next = 0
        }
        removed.push(line)
      } else if (line.type === "add") {
        const other = removed[next++]
        if (other) {
          pairs.set(other, line)
          pairs.set(line, other)
        }
      } else {
        removed = []
        next = 0
      }
    }
  }
  return (line: DiffLine) => {
    const other = pairs.get(line)
    if (other && !done.has(line)) {
      const [before, after] = line.type === "del" ? [line, other] : [other, line]
      const spans = changedWords(before.text, after.text)
      done.set(before, spans?.[0])
      done.set(after, spans?.[1])
    }
    return done.get(line)
  }
}

/* ----- rows ----- */

type Cell = { line: DiffLine; hunk: number }
type Row =
  | { kind: "gap"; key: string; gap: number; hidden: number; up: boolean; down: boolean; head?: DiffHunk }
  | { kind: "line"; key: string; old?: Cell; new?: Cell }
  | { kind: "note"; key: string; old: DiffAnnotation[]; new: DiffAnnotation[] }

type Opened = Record<number, { top: number; bottom: number }>

const numberOn = (row: Row | undefined, side: DiffSide) => (row?.kind === "line" ? row[side]?.line[side === "old" ? "oldNumber" : "newNumber"] : undefined)

/** The rows of the diff, without the comments: the hunks, the folded gaps and what was opened of them. */
function buildRows(file: DiffFile, view: DiffMode, opened: Opened, oldAll: string[] | null, newAll: string[] | null) {
  const rows: Row[] = []
  const line = (old?: Cell, fresh?: Cell) => rows.push({ kind: "line", key: `${old?.line.oldNumber ?? ""}:${fresh?.line.newNumber ?? ""}`, old, new: fresh })
  const context = (cell: Cell) => line(cell, cell)

  /* The unchanged lines before hunk `index`, or after the last one. */
  function gap(index: number, head: DiffHunk | undefined) {
    const before = file.hunks[index - 1]
    const oldFrom = before ? before.oldStart + before.oldLines + (before.oldLines ? 0 : 1) : 1
    const newFrom = before ? before.newStart + before.newLines + (before.newLines ? 0 : 1) : 1
    const full = newAll ?? oldAll
    const last = head ? head.newStart - (head.newLines ? 1 : 0) : full ? (newAll ? newAll.length : oldAll!.length - oldFrom + newFrom) : newFrom - 1
    const count = Math.max(0, last - newFrom + 1)
    const open = opened[index] ?? { top: 0, bottom: 0 }
    const top = full ? Math.min(count, open.top) : 0
    const bottom = full ? Math.min(count - top, open.bottom) : 0
    const show = (offset: number) => {
      const text = newAll ? newAll[newFrom - 1 + offset] : oldAll?.[oldFrom - 1 + offset]
      context({ line: { type: "context", text: text ?? "", oldNumber: oldFrom + offset, newNumber: newFrom + offset }, hunk: -1 })
    }
    for (let i = 0; i < top; i++) show(i)
    const hidden = count - top - bottom
    if (hidden > 0 && full) rows.push({ kind: "gap", key: `gap${index}`, gap: index, hidden, up: !!head, down: index > 0, head: bottom ? undefined : head })
    else if (head && !full && (count > 0 || head.section)) rows.push({ kind: "gap", key: `gap${index}`, gap: index, hidden: 0, up: false, down: false, head })
    for (let i = count - bottom; i < count; i++) show(i)
  }

  file.hunks.forEach((hunk, index) => {
    gap(index, hunk)
    let removed: Cell[] = []
    let added: Cell[] = []
    const flush = () => {
      if (view === "split") for (let i = 0; i < Math.max(removed.length, added.length); i++) line(removed[i], added[i])
      else {
        for (const cell of removed) line(cell, undefined)
        for (const cell of added) line(undefined, cell)
      }
      removed = []
      added = []
    }
    for (const item of hunk.lines) {
      const cell = { line: item, hunk: index }
      if (item.type === "del") removed.push(cell)
      else if (item.type === "add") added.push(cell)
      else {
        flush()
        context(cell)
      }
    }
    flush()
  })
  if (file.hunks.length) gap(file.hunks.length, undefined)
  return rows
}

/** Puts each comment under its line. */
function withNotes(rows: Row[], annotations: DiffAnnotation[] | undefined) {
  if (!annotations?.length) return rows
  const at = { old: new Map<number, DiffAnnotation[]>(), new: new Map<number, DiffAnnotation[]>() }
  for (const note of annotations) at[note.side].set(note.line, [...(at[note.side].get(note.line) ?? []), note])
  const out: Row[] = []
  const onFile = [at.old.get(0) ?? [], at.new.get(0) ?? []]
  if (onFile[0]!.length || onFile[1]!.length) out.push({ kind: "note", key: "note-file", old: onFile[0]!, new: onFile[1]! })
  for (const row of rows) {
    out.push(row)
    if (row.kind !== "line") continue
    const old = at.old.get(numberOn(row, "old") ?? -1) ?? []
    const fresh = at.new.get(numberOn(row, "new") ?? -1) ?? []
    if (old.length || fresh.length) out.push({ kind: "note", key: `note-${row.key}`, old, new: fresh })
  }
  return out
}

/* ----- drawing ----- */

type Draw = {
  id: string
  view: DiffMode
  wrap: boolean
  numbers: boolean
  comment: boolean
  step: number
  labels: DiffLabels
  query: string
  tokens: (cell: Cell, side: DiffSide) => CodeToken[] | undefined
  words: (line: DiffLine) => Span[] | undefined
  renderLineStart?: (line: DiffLine, side: DiffSide) => React.ReactNode
  renderLineEnd?: (line: DiffLine, side: DiffSide) => React.ReactNode
}

const FILL = {
  add: {
    code: "bg-(--diff-add-bg,color-mix(in_srgb,var(--ok)_11%,transparent))",
    gutter: "bg-(--diff-add-gutter-bg,color-mix(in_srgb,var(--ok)_19%,transparent))",
    word: "bg-(--diff-add-word-bg,color-mix(in_srgb,var(--ok)_28%,transparent))",
    ink: "text-(--diff-add-ink,var(--ok-ink))",
    sign: "+",
  },
  del: {
    code: "bg-(--diff-del-bg,color-mix(in_srgb,var(--danger)_10%,transparent))",
    gutter: "bg-(--diff-del-gutter-bg,color-mix(in_srgb,var(--danger)_18%,transparent))",
    word: "bg-(--diff-del-word-bg,color-mix(in_srgb,var(--danger)_26%,transparent))",
    ink: "text-(--diff-del-ink,var(--danger-ink))",
    sign: "-",
  },
  context: { code: "", gutter: "bg-(--diff-gutter-bg,transparent)", word: "", ink: "text-(--diff-gutter-ink,var(--ink-2))", sign: "" },
}

const SELECTED_CODE = "bg-(--diff-selected-bg,color-mix(in_srgb,var(--brand)_10%,transparent))"
const SELECTED_GUTTER = "bg-(--diff-selected-gutter-bg,color-mix(in_srgb,var(--brand)_18%,transparent))"

function NumberCell({ cell, side, draw, selected, picks = side }: { cell: Cell | undefined; side: DiffSide; draw: Draw; selected: boolean; picks?: DiffSide }) {
  const number = cell?.line[side === "old" ? "oldNumber" : "newNumber"]
  const fill = cell ? FILL[cell.line.type] : null
  return (
    <div
      role="gridcell"
      data-slot="diff-line-number"
      data-side={side}
      data-gutter={draw.comment && number ? picks : undefined}
      className={cn(
        "pe-2 ps-1 text-end tabular-nums select-none",
        fill ? [fill.gutter, fill.ink] : "bg-(--diff-empty-bg,var(--fill))",
        selected && SELECTED_GUTTER,
        draw.comment && number && "cursor-pointer hover:text-ink"
      )}
    >
      {number}
    </div>
  )
}

/* In split only the side pointed at, or the one the keyboard is on, shows its button. */
const PLUS_ON = {
  unified: { old: "group-hover/row:flex group-data-active/row:flex", new: "group-hover/row:flex group-data-active/row:flex" },
  split: {
    old: "group-has-[[data-side=old]:hover]/row:flex group-data-[active=old]/row:flex",
    new: "group-has-[[data-side=new]:hover]/row:flex group-data-[active=new]/row:flex",
  },
}

function CodeCell({ cell, side, draw, selected }: { cell: Cell | undefined; side: DiffSide; draw: Draw; selected: boolean }) {
  if (!cell) return <div role="gridcell" data-slot="diff-code" data-side={side} className="bg-(--diff-empty-bg,var(--fill))" />
  const { line } = cell
  const fill = FILL[line.type]
  return (
    <div role="gridcell" data-slot="diff-code" data-side={side} className={cn("relative ps-6 pe-3", draw.wrap ? "min-w-0 wrap-anywhere whitespace-pre-wrap" : "whitespace-pre", fill.code, selected && SELECTED_CODE)}>
      {draw.comment ? (
        <span
          aria-hidden
          data-slot="diff-comment-button"
          data-gutter={side}
          title={draw.labels.comment}
          className={cn("absolute -start-1.5 top-0 z-[1] hidden size-(--diff-line-height,20px) cursor-pointer items-center justify-center rounded-[6px] bg-(--diff-comment-bg,var(--ink)) text-(--diff-comment-ink,var(--page)) [&_svg]:size-3", PLUS_ON[draw.view][side])}
        >
          <PlusIcon play="none" />
        </span>
      ) : null}
      {fill.sign ? (
        <>
          <span aria-hidden data-slot="diff-sign" className={cn("absolute start-2 select-none", fill.ink)}>
            {fill.sign}
          </span>
          <span className="sr-only select-none">{line.type === "add" ? draw.labels.added : draw.labels.removed} </span>
        </>
      ) : null}
      {draw.renderLineStart?.(line, side)}
      {line.text ? paint(line.text, draw.tokens(cell, side), draw.words(line), draw.query, fill.word) : <br />}
      {line.noNewline ? (
        <span data-slot="diff-no-newline" title={draw.labels.noNewline} className="ms-2 select-none text-(--diff-gutter-ink,var(--ink-2))">
          <span aria-hidden>⊘</span>
          <span className="sr-only">{draw.labels.noNewline}</span>
        </span>
      ) : null}
      {draw.renderLineEnd?.(line, side)}
    </div>
  )
}

const DiffRow = React.memo(function DiffRow({ row, index, draw, active, selectedOld, selectedNew, current }: {
  row: Row
  index: number
  draw: Draw
  /** The side the keyboard is on, when this is the active row. */
  active: DiffSide | null
  selectedOld: boolean
  selectedNew: boolean
  current: boolean
}) {
  const split = draw.view === "split"
  const shared = {
    id: `${draw.id}-r${index}`,
    role: "row",
    "aria-rowindex": index + 1,
    "data-row": index,
    "data-active": active ?? undefined,
  } as const
  const outline = "scroll-mt-(--diff-scroll-top) group-focus-visible/grid:data-active:focus-outline-inset"

  if (row.kind === "gap") {
    const button = "flex h-(--diff-line-height,20px) min-h-6 cursor-pointer items-center justify-center rounded-[6px] px-1.5 hover:bg-hover hover:text-ink [&_svg]:size-3.5"
    return (
      <div {...shared} data-slot="diff-gap" className={cn("flex min-h-7 items-center bg-(--diff-hunk-bg,var(--fill)) text-(--diff-hunk-ink,var(--ink-2)) select-none", outline)}>
        <div role="gridcell" aria-colspan={split ? 4 : 3} className="sticky left-0 flex min-w-0 items-center gap-1 px-1.5">
          {row.hidden > 0 ? (
            <>
              {row.down && row.hidden > draw.step ? (
                <button type="button" tabIndex={-1} data-expand="top" aria-label={draw.labels.expandDown} title={draw.labels.expandDown} className={button}>
                  <ArrowDownIcon />
                </button>
              ) : null}
              {row.up && (row.hidden > draw.step || !row.down) ? (
                <button type="button" tabIndex={-1} data-expand="bottom" aria-label={draw.labels.expandUp} title={draw.labels.expandUp} className={button}>
                  <ArrowUpIcon />
                </button>
              ) : null}
              <button type="button" tabIndex={-1} data-expand="all" className={cn(button, "gap-1.5")}>
                <ChevronsUpDownIcon />
                {draw.labels.expandAll(row.hidden)}
              </button>
            </>
          ) : null}
          {row.head ? (
            <span data-slot="diff-hunk-header" className="truncate ps-1.5">
              @@ -{row.head.oldStart},{row.head.oldLines} +{row.head.newStart},{row.head.newLines} @@ {row.head.section}
            </span>
          ) : null}
        </div>
      </div>
    )
  }

  if (row.kind === "note") {
    const list = (notes: DiffAnnotation[]) =>
      notes.map((note) => (
        <div key={note.id} data-slot="diff-annotation">
          {note.content}
        </div>
      ))
    const box = "min-w-0 font-sans text-[length:var(--fs-ui)] leading-normal whitespace-normal"
    return (
      <div {...shared} data-slot="diff-annotations" className={cn("sticky left-0 w-(--diff-view-width,100%) border-y border-(--diff-line,var(--line)) bg-(--diff-note-bg,var(--page))", split && "grid grid-cols-2", outline)}>
        {split ? (
          <>
            <div role="gridcell" aria-colspan={2} dir="auto" data-side="old" className={cn(box, row.old.length > 0 && "p-2")}>
              {list(row.old)}
            </div>
            <div role="gridcell" aria-colspan={2} dir="auto" data-side="new" className={cn(box, "border-s border-(--diff-line,var(--line))", row.new.length > 0 && "p-2")}>
              {list(row.new)}
            </div>
          </>
        ) : (
          <div role="gridcell" aria-colspan={3} dir="auto" className={cn(box, "max-w-(--diff-note-width,100%) p-2")}>
            {list(row.old)}
            {list(row.new)}
          </div>
        )}
      </div>
    )
  }

  const base = cn("group/row relative grid min-h-(--diff-line-height,20px)", current && "outline-1 -outline-offset-1 outline-(--warn) outline-solid", outline)
  if (split) {
    return (
      <div {...shared} data-slot="diff-line" data-current={current || undefined} className={cn(base, draw.numbers ? "grid-cols-[var(--diff-gutter)_minmax(0,1fr)_var(--diff-gutter)_minmax(0,1fr)]" : "grid-cols-2")}>
        {(["old", "new"] as const).map((side) => {
          const cell = row[side]
          const selected = side === "old" ? selectedOld : selectedNew
          return (
            <React.Fragment key={side}>
              {draw.numbers ? <NumberCell cell={cell} side={side} draw={draw} selected={selected} /> : null}
              <CodeCell cell={cell} side={side} draw={draw} selected={selected} />
            </React.Fragment>
          )
        })}
      </div>
    )
  }
  const cell = row.new ?? row.old
  const side: DiffSide = row.new ? "new" : "old"
  const selected = selectedOld || selectedNew
  return (
    <div
      {...shared}
      data-slot="diff-line"
      data-type={cell?.line.type}
      data-selected={selected || undefined}
      data-current={current || undefined}
      className={cn(base, draw.numbers ? "grid-cols-[var(--diff-gutter)_var(--diff-gutter)_minmax(0,1fr)]" : "grid-cols-1")}
    >
      {draw.numbers ? (
        <>
          <NumberCell cell={row.old ?? (cell && { ...cell, line: { ...cell.line, oldNumber: undefined } })} side="old" draw={draw} selected={selected} picks={row.new ? "new" : "old"} />
          <NumberCell cell={row.new ?? (cell && { ...cell, line: { ...cell.line, newNumber: undefined } })} side="new" draw={draw} selected={selected} />
        </>
      ) : null}
      <CodeCell cell={cell} side={side} draw={draw} selected={selected} />
    </div>
  )
})

const CHUNK = 40

type Observe = (element: Element, seen: (near: boolean) => void) => () => void

/** Forty rows. Away from the window it is one empty box of the same height. */
const Chunk = React.memo(function Chunk({ rows, start, draw, observe, active, activeSide, from, to, side, current }: {
  rows: Row[]
  start: number
  draw: Draw
  observe: Observe
  /** The active row, or -1 when it is not in this chunk. */
  active: number
  activeSide: DiffSide
  /** The picked rows in this chunk, first and last, or -1. */
  from: number
  to: number
  side: DiffSide
  current: number
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [state, setState] = React.useState<{ near: boolean; height?: number }>({ near: start === 0 })
  const end = Math.min(rows.length, start + CHUNK)
  const slice = rows.slice(start, end)
  const keep = active >= 0 || slice.some((row) => row.kind === "note")
  const shown = state.near || keep

  React.useEffect(
    () =>
      observe(ref.current!, (near) => {
        const height = ref.current?.offsetHeight
        setState((was) => (was.near === near ? was : { near, height: near ? was.height : height || was.height }))
      }),
    [observe]
  )

  return (
    <div ref={ref} role="presentation" data-slot="diff-chunk" style={shown ? undefined : { height: state.height ?? `calc(${end - start} * var(--diff-line-height, 20px))` }}>
      {shown
        ? slice.map((row, i) => {
            const index = start + i
            const picked = index >= from && index <= to && numberOn(row, side) !== undefined
            return (
              <DiffRow
                key={row.key}
                row={row}
                index={index}
                draw={draw}
                active={index === active ? activeSide : null}
                selectedOld={picked && side === "old"}
                selectedNew={picked && side === "new"}
                current={index === current}
              />
            )
          })
        : null}
    </div>
  )
})

function scrollParent(element: Element | null) {
  for (let node = element?.parentElement; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(node).overflowY) && node.scrollHeight > node.clientHeight + 1) return node
  }
  return null
}

type DiffViewProps = Omit<React.ComponentProps<"div">, "children" | "onSelect"> & {
  /** A unified diff of one file. */
  patch?: string
  /** The old file, to compare with newText, or to open the folded lines of a patch. */
  oldText?: string
  newText?: string
  /** A file already read by parsePatch or diffTexts. */
  file?: DiffFile
  /** The path in the header. A patch brings its own. */
  name?: string
  oldName?: string
  /** For the code colours. It follows the file name when left out. */
  language?: CodeLanguage
  view?: DiffMode
  /** Narrower than this many pixels, split is drawn unified. 0 keeps split at every width. */
  splitFrom?: number
  /** Wraps long lines in unified. Split always wraps. */
  wrap?: boolean
  lineNumbers?: boolean
  /** Unchanged lines kept around a change, when two texts are compared. */
  context?: number
  /** Lines opened by one press on an arrow of a folded gap. */
  expandStep?: number
  annotations?: DiffAnnotation[]
  /** Called when lines are picked for a comment. Left out, there is no comment button. */
  onComment?: (range: DiffCommentRange) => void
  selection?: DiffRange | null
  defaultSelection?: DiffRange | null
  onSelectionChange?: (range: DiffRange | null) => void
  /** Brings a line into view and makes it the active one, each time the object changes. */
  scrollTo?: { side: DiffSide; line: number } | null
  /** Marks every place this text shows. */
  query?: string
  /** The matching line to show, from 0. */
  match?: number
  onMatchesChange?: (lines: number) => void
  renderLineStart?: (line: DiffLine, side: DiffSide) => React.ReactNode
  renderLineEnd?: (line: DiffLine, side: DiffSide) => React.ReactNode
  /** Your own header, or false for none. */
  header?: React.ReactNode | false
  headerStart?: React.ReactNode
  headerActions?: React.ReactNode
  stickyHeader?: boolean
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  /** Gives the diff its own scroller of this height. Without it, it grows and the page scrolls. */
  maxHeight?: number | string
  /** A diff with more lines than this waits for a press before it is drawn. */
  maxLines?: number
  binary?: boolean
  labels?: Partial<DiffLabels>
}

function DiffView({
  patch,
  oldText,
  newText,
  file: given,
  name,
  oldName,
  language,
  view = "unified",
  splitFrom = 560,
  wrap = false,
  lineNumbers = true,
  context = 3,
  expandStep = 20,
  annotations,
  onComment,
  selection: selectionProp,
  defaultSelection = null,
  onSelectionChange,
  scrollTo,
  query = "",
  match,
  onMatchesChange,
  renderLineStart,
  renderLineEnd,
  header,
  headerStart,
  headerActions,
  stickyHeader = true,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  maxHeight,
  maxLines = 3000,
  binary,
  labels: labelsProp,
  className,
  style,
  ref,
  onKeyDown: callerKeyDown,
  onClick: callerClick,
  onPointerDown: callerPointerDown,
  ...props
}: DiffViewProps) {
  const id = React.useId()
  const labels = React.useMemo(() => ({ ...DIFF_LABELS, ...labelsProp }), [labelsProp])
  const file = React.useMemo(() => {
    if (given) return given
    if (patch !== undefined) return parsePatch(patch)
    return diffTexts(oldText ?? "", newText ?? "", { context, oldPath: oldName ?? name, newPath: name })
  }, [given, patch, oldText, newText, context, name, oldName])
  const oldAll = React.useMemo(() => (oldText === undefined ? null : textLines(oldText)), [oldText])
  const newAll = React.useMemo(() => (newText === undefined ? null : textLines(newText)), [newText])

  const path = name ?? file.newPath ?? file.oldPath
  const fromPath = oldName ?? (file.status === "renamed" ? file.oldPath : undefined)
  const lang = language ?? LANGUAGES[path?.split(".").pop()?.toLowerCase() ?? ""] ?? "text"

  const tokensFor = React.useMemo(() => tokenReader(file, lang, oldText, newText), [file, lang, oldText, newText])
  const wordsFor = React.useMemo(() => wordReader(file), [file])

  const rootRef = React.useRef<HTMLDivElement>(null)
  const gridRef = React.useRef<HTMLDivElement>(null)
  const headerRef = React.useRef<HTMLDivElement>(null)
  const [narrow, setNarrow] = React.useState(false)
  const shownView: DiffMode = view === "split" && !narrow ? "split" : "unified"
  const wraps = wrap || shownView === "split"

  const [opened, setOpened] = React.useState<{ file: DiffFile; gaps: Opened }>({ file, gaps: {} })
  const gaps = opened.file === file ? opened.gaps : undefined
  const base = React.useMemo(() => buildRows(file, shownView, gaps ?? {}, oldAll, newAll), [file, shownView, gaps, oldAll, newAll])
  const rows = React.useMemo(() => withNotes(base, annotations), [base, annotations])

  const lineCount = React.useMemo(() => file.hunks.reduce((sum, hunk) => sum + hunk.lines.length, 0), [file])
  const [loaded, setLoaded] = React.useState(false)
  const held = lineCount > maxLines && !loaded

  const [ownCollapsed, setOwnCollapsed] = React.useState(defaultCollapsed)
  const collapsed = collapsedProp ?? ownCollapsed
  const fold = () => {
    setOwnCollapsed(!collapsed)
    onCollapsedChange?.(!collapsed)
  }

  const [ownSelection, setOwnSelection] = React.useState<DiffRange | null>(defaultSelection)
  const selection = selectionProp === undefined ? ownSelection : selectionProp
  const select = (range: DiffRange | null) => {
    if (range?.side === selection?.side && range?.start === selection?.start && range?.end === selection?.end) return
    setOwnSelection(range)
    onSelectionChange?.(range)
  }

  const [cursor, setCursor] = React.useState<{ index: number; side: DiffSide; show?: boolean } | null>(null)
  const active = cursor ? Math.min(cursor.index, rows.length - 1) : -1
  const anchor = React.useRef<{ side: DiffSide; line: number } | null>(null)
  const [said, setSaid] = React.useState("")

  /* Where each line number is, so a range is found without walking the rows. */
  const places = React.useMemo(() => {
    const at = { old: new Map<number, number>(), new: new Map<number, number>() }
    rows.forEach((row, i) => {
      const old = numberOn(row, "old")
      const fresh = numberOn(row, "new")
      if (old !== undefined) at.old.set(old, i)
      if (fresh !== undefined) at.new.set(fresh, i)
    })
    return at
  }, [rows])

  let from = -1
  let to = -1
  if (selection) {
    const map = places[selection.side]
    let first = selection.start
    while (first < selection.end && !map.has(first)) first++
    let last = selection.end
    while (last > first && !map.has(last)) last--
    from = map.get(first) ?? -1
    to = map.get(last) ?? -1
  }

  const matches = React.useMemo(() => {
    if (!query) return []
    const want = query.toLowerCase()
    const found: number[] = []
    rows.forEach((row, i) => {
      if (row.kind === "line" && (row.old?.line.text.toLowerCase().includes(want) || row.new?.line.text.toLowerCase().includes(want))) found.push(i)
    })
    return found
  }, [rows, query])
  const current = match === undefined || !matches.length ? -1 : matches[((match % matches.length) + matches.length) % matches.length]!

  const report = React.useRef(onMatchesChange)
  React.useEffect(() => {
    report.current = onMatchesChange
  })
  React.useEffect(() => report.current?.(matches.length), [matches.length])

  /* One observer for all chunks, made when the first one asks. */
  const observer = React.useRef<{ io: IntersectionObserver; seen: Map<Element, (near: boolean) => void> } | null>(null)
  const boxed = maxHeight !== undefined
  const observe = React.useCallback<Observe>(
    (element, seen) => {
      if (!observer.current) {
        const map = new Map<Element, (near: boolean) => void>()
        const io = new IntersectionObserver((entries) => entries.forEach((entry) => map.get(entry.target)?.(entry.isIntersecting)), {
          root: boxed ? gridRef.current : scrollParent(rootRef.current),
          rootMargin: "800px 0px",
        })
        observer.current = { io, seen: map }
      }
      const { io, seen: map } = observer.current
      map.set(element, seen)
      io.observe(element)
      return () => {
        io.unobserve(element)
        map.delete(element)
        if (!map.size) {
          io.disconnect()
          observer.current = null
        }
      }
    },
    [boxed]
  )

  const bodyShown = !collapsed && !held && rows.length > 0 && !(binary ?? file.binary)

  React.useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () => {
      root.style.setProperty("--diff-view-width", `${root.clientWidth}px`)
      root.style.setProperty("--diff-scroll-top", `${!boxed && stickyHeader ? (headerRef.current?.offsetHeight ?? 0) : 0}px`)
      setNarrow(splitFrom > 0 && root.clientWidth > 0 && root.clientWidth < splitFrom)
    }
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(root)
    return () => watch.disconnect()
  }, [splitFrom, boxed, stickyHeader])

  /* A comment that held the focus and went away leaves it on the diff, not on the page. */
  const inNote = React.useRef(false)
  React.useLayoutEffect(() => {
    if (!inNote.current || (document.activeElement && document.activeElement !== document.body)) return
    inNote.current = false
    gridRef.current?.focus({ preventScroll: true })
  }, [rows])

  /* After a move by keyboard, or a jump from outside, bring the row into view. */
  React.useLayoutEffect(() => {
    if (!cursor?.show || !bodyShown) return
    document.getElementById(`${id}-r${cursor.index}`)?.scrollIntoView({ block: "nearest", inline: "nearest" })
    if (gridRef.current && !wraps) gridRef.current.scrollLeft = 0
  }, [cursor, bodyShown, id, wraps])

  function go(index: number, side: DiffSide) {
    setCursor({ index, side, show: true })
  }

  /* A new scrollTo or match moves the cursor while drawing, so no frame shows the old place. */
  const [jumped, setJumped] = React.useState<DiffViewProps["scrollTo"]>(null)
  if (scrollTo && jumped !== scrollTo) {
    const index = places[scrollTo.side].get(scrollTo.line)
    if (index !== undefined) {
      setJumped(scrollTo)
      go(index, scrollTo.side)
    }
  }
  const [matched, setMatched] = React.useState(-1)
  if (matched !== current) {
    setMatched(current)
    if (current >= 0) go(current, cursor?.side ?? "new")
  }

  /* The side a row is picked on: the one the keyboard is on, if the row has it. */
  const sideOf = (row: Row | undefined, wanted: DiffSide): DiffSide => {
    if (shownView === "unified") return numberOn(row, "new") !== undefined ? "new" : "old"
    return numberOn(row, wanted) !== undefined ? wanted : wanted === "old" ? "new" : "old"
  }

  function linesOf(range: DiffRange) {
    /* The whole text also has the lines that are folded away. */
    const all = range.side === "old" ? oldAll : newAll
    if (all) return all.slice(range.start - 1, range.end)
    const map = places[range.side]
    const out: string[] = []
    for (let line = range.start; line <= range.end; line++) {
      const row = rows[map.get(line) ?? -1]
      if (row?.kind === "line") out.push(row[range.side]!.line.text)
    }
    return out
  }

  const comment = (range: DiffRange) => onComment?.({ ...range, lines: linesOf(range) })
  const between = (side: DiffSide, a: number, b: number): DiffRange => ({ side, start: Math.min(a, b), end: Math.max(a, b) })
  /* From the anchor to a line. A patch alone does not hold the lines between its hunks, so there the range starts after the gap. */
  function reach(side: DiffSide, from: number, to: number) {
    if (side === "old" ? oldAll : newAll) return between(side, from, to)
    const step = from < to ? -1 : 1
    let start = to
    while (start !== from && places[side].has(start + step)) start += step
    return between(side, start, to)
  }

  function expand(row: Extract<Row, { kind: "gap" }>, how: string) {
    if (!row.hidden) return
    const step = how === "all" ? row.hidden : Math.min(expandStep, row.hidden)
    const was = gaps?.[row.gap] ?? { top: 0, bottom: 0 }
    /* The first gap of a file only opens from the bottom, the last only from the top. */
    const end = how === "bottom" || (how === "all" && !row.down) ? "bottom" : "top"
    setOpened({ file, gaps: { ...gaps, [row.gap]: { ...was, [end]: was[end] + step } } })
    setSaid(labels.shown(step))
  }

  const dragging = React.useRef<{ side: DiffSide; anchor: number; last: number } | null>(null)
  const pointer = React.useRef("mouse")
  const latest = React.useRef({ comment, reach })
  React.useEffect(() => {
    latest.current = { comment, reach }
  })
  const [drag, setDrag] = React.useState(false)
  React.useEffect(() => {
    if (!drag) return
    const done = (event: PointerEvent) => {
      const at = dragging.current
      dragging.current = null
      setDrag(false)
      if (at && event.type === "pointerup") latest.current.comment(latest.current.reach(at.side, at.anchor, at.last))
    }
    window.addEventListener("pointerup", done)
    window.addEventListener("pointercancel", done)
    return () => {
      window.removeEventListener("pointerup", done)
      window.removeEventListener("pointercancel", done)
    }
  }, [drag])

  const rowAt = (target: EventTarget) => {
    const element = (target as Element).closest?.("[data-row]")
    return element && gridRef.current?.contains(element) ? Number(element.getAttribute("data-row")) : -1
  }

  function pickAt(index: number, side: DiffSide, extend: boolean) {
    const line = numberOn(rows[index], side)
    if (line === undefined) return null
    const start = extend && anchor.current?.side === side ? anchor.current.line : line
    anchor.current = { side, line: start }
    setCursor({ index, side })
    select(reach(side, start, line))
    return { start, line }
  }

  function onPointerDown(event: React.PointerEvent) {
    pointer.current = event.pointerType
    const target = event.target as Element
    const code = target.closest("[data-slot=diff-code]")
    /* In split, a drag over the code takes one side only. */
    if (code) gridRef.current!.dataset.pick = code.getAttribute("data-side")!
    const gutter = target.closest("[data-gutter]")
    if (!gutter || event.button !== 0 || event.pointerType === "touch") return
    event.preventDefault()
    gridRef.current!.focus({ preventScroll: true })
    const side = gutter.getAttribute("data-gutter") as DiffSide
    const picked = pickAt(rowAt(gutter), side, event.shiftKey)
    if (!picked) return
    dragging.current = { side, anchor: picked.start, last: picked.line }
    setDrag(true)
  }

  function onPointerOver(event: React.PointerEvent) {
    const at = dragging.current
    if (!at) return
    const line = numberOn(rows[rowAt(event.target)], at.side)
    if (line === undefined) return
    at.last = line
    select(reach(at.side, at.anchor, line))
  }

  function onClick(event: React.MouseEvent) {
    const target = event.target as Element
    const index = rowAt(target)
    const row = rows[index]
    if (!row) return
    const button = target.closest("[data-expand]")
    if (button && row.kind === "gap") {
      setCursor({ index, side: cursor?.side ?? "new" })
      expand(row, button.getAttribute("data-expand")!)
      gridRef.current!.focus({ preventScroll: true })
      return
    }
    /* A comment has its own buttons and fields, and keeps the focus there. */
    if (row.kind === "note") return
    const gutter = target.closest("[data-gutter]")
    if (gutter && pointer.current === "touch") {
      const side = gutter.getAttribute("data-gutter") as DiffSide
      const picked = pickAt(index, side, false)
      if (picked) comment(between(side, picked.line, picked.line))
    } else if (!gutter) {
      setCursor({ index, side: (target.closest("[data-side]")?.getAttribute("data-side") as DiffSide | null) ?? sideOf(row, "new") })
    }
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.target !== gridRef.current || !rows.length) return
    const at = cursor ? active : -1
    const side = cursor?.side ?? "new"
    const row = rows[at]
    const mod = event.metaKey || event.ctrlKey
    const moves: Record<string, number> = { ArrowDown: at + 1, ArrowUp: at - 1, PageDown: at + 20, PageUp: at - 20, Home: 0, End: rows.length - 1 }
    if (event.key in moves) {
      event.preventDefault()
      const next = Math.max(0, Math.min(rows.length - 1, moves[event.key]!))
      const on = sideOf(rows[next], side)
      const line = numberOn(rows[next], on)
      if (event.shiftKey && line !== undefined) {
        const held = anchor.current ?? (numberOn(row, on) !== undefined ? { side: on, line: numberOn(row, on)! } : { side: on, line })
        anchor.current = held
        const other = numberOn(rows[next], held.side)
        if (other !== undefined) select(reach(held.side, held.line, other))
      } else anchor.current = null
      go(next, event.shiftKey && anchor.current ? anchor.current.side : side)
    } else if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && shownView === "split") {
      event.preventDefault()
      anchor.current = null
      go(Math.max(0, at), event.key === "ArrowLeft" ? "old" : "new")
    } else if (event.key === "Enter" && row) {
      if (row.kind === "gap") {
        event.preventDefault()
        expand(row, event.shiftKey ? "all" : row.up && !row.down ? "bottom" : "top")
      } else if (row.kind === "note") {
        event.preventDefault()
        document.getElementById(`${id}-r${at}`)?.querySelector<HTMLElement>("textarea, input, button, a[href], [tabindex]")?.focus()
      } else if (onComment) {
        event.preventDefault()
        const on = sideOf(row, side)
        const line = numberOn(row, on)!
        const range = selection && selection.side === on && line >= selection.start && line <= selection.end ? selection : between(on, line, line)
        select(range)
        comment(range)
      }
    } else if (event.key === "Escape" && selection) {
      event.preventDefault()
      event.stopPropagation()
      anchor.current = null
      select(null)
    } else if (mod && event.key.toLowerCase() === "c" && window.getSelection()?.isCollapsed !== false) {
      const on = sideOf(row, side)
      const line = numberOn(row, on)
      const range = selection ?? (line === undefined ? null : between(on, line, line))
      if (!range) return
      event.preventDefault()
      navigator.clipboard?.writeText(linesOf(range).join("\n")).catch(() => {})
    }
  }

  /* The widest line sets the width, so it does not jump as chunks come and go. */
  const [chars, digits] = React.useMemo(() => {
    let widest = 0
    let top = 99
    for (const row of base) {
      if (row.kind !== "line") continue
      for (const cell of [row.old, row.new]) {
        if (!cell) continue
        let length = cell.line.text.length
        for (let i = cell.line.text.indexOf("\t"); i >= 0; i = cell.line.text.indexOf("\t", i + 1)) length += 3
        widest = Math.max(widest, length)
        top = Math.max(top, cell.line.oldNumber ?? 0, cell.line.newNumber ?? 0)
      }
    }
    return [widest, String(top).length]
  }, [base])

  const draw = React.useMemo<Draw>(
    () => ({ id, view: shownView, wrap: wraps, numbers: lineNumbers, comment: !!onComment, step: expandStep, labels, query, tokens: tokensFor, words: wordsFor, renderLineStart, renderLineEnd }),
    [id, shownView, wraps, lineNumbers, onComment, expandStep, labels, query, tokensFor, wordsFor, renderLineStart, renderLineEnd]
  )

  const isBinary = binary ?? file.binary
  const note = isBinary
    ? labels.binary
    : held
      ? labels.large(lineCount)
      : !rows.length
        ? file.status === "renamed"
          ? labels.renamed
          : file.status === "added" || file.status === "deleted"
            ? labels.empty
            : oldText !== undefined && newText !== undefined && oldText !== newText && !given && patch === undefined
              ? labels.lineEndings
              : labels.unchanged
        : null

  const chunks: React.ReactNode[] = []
  if (bodyShown) {
    const side = selection?.side ?? "new"
    for (let start = 0; start < rows.length; start += CHUNK) {
      const last = start + CHUNK - 1
      const hasSelection = from >= 0 && from <= last && to >= start
      const hasActive = active >= start && active <= last
      chunks.push(
        <Chunk
          key={`${shownView}${wraps}-${start}`}
          rows={rows}
          start={start}
          draw={draw}
          observe={observe}
          active={hasActive ? active : -1}
          activeSide={hasActive ? cursor!.side : "new"}
          from={hasSelection ? from : -1}
          to={hasSelection ? to : -1}
          side={side}
          current={current >= start && current <= last ? current : -1}
        />
      )
    }
  }

  const label = path ? `${labels.diff}: ${path}` : labels.diff
  const total = file.additions + file.deletions
  const green = total ? Math.round((file.additions / Math.max(total, 5)) * 5) : 0
  const red = total ? Math.min(5 - green, Math.round((file.deletions / Math.max(total, 5)) * 5)) : 0

  return (
    <div
      ref={(node) => {
        rootRef.current = node
        if (typeof ref === "function") return ref(node)
        if (ref) ref.current = node
      }}
      data-slot="diff-view"
      data-view={shownView}
      data-status={file.status}
      data-collapsed={collapsed || undefined}
      className={cn("relative min-w-0 overflow-clip rounded-(--diff-radius,var(--radius)) border border-(--diff-line,var(--line)) bg-(--diff-bg,var(--surface)) text-ink", className)}
      style={style}
      {...props}
      onKeyDown={(event) => {
        callerKeyDown?.(event)
        if (!event.defaultPrevented) onKeyDown(event)
      }}
      onClick={(event) => {
        callerClick?.(event)
        if (!event.defaultPrevented) onClick(event)
      }}
      onPointerDown={(event) => {
        callerPointerDown?.(event)
        if (!event.defaultPrevented) onPointerDown(event)
      }}
    >
      {header === false ? null : (header ?? (path ? (
        <div
          ref={headerRef}
          data-slot="diff-header"
          className={cn(
            "flex min-h-(--diff-header-height,40px) items-center gap-2 bg-(--diff-header-bg,var(--surface)) px-2 text-[length:var(--diff-header-font-size,12px)]",
            !collapsed && "border-b border-(--diff-line,var(--line))",
            stickyHeader && !boxed && "sticky top-(--diff-header-top,0px) z-10"
          )}
        >
          <button
            type="button"
            data-slot="diff-fold"
            aria-expanded={!collapsed}
            aria-label={`${collapsed ? labels.unfold : labels.fold}: ${path}`}
            onClick={fold}
            className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-ink-2 hover:bg-hover hover:text-ink focus-ring [&_svg]:size-4"
          >
            <ChevronDownIcon play="none" className={cn("transition-transform duration-(--motion-fast) motion-reduce:transition-none", collapsed && "-rotate-90")} />
          </button>
          {headerStart}
          <span data-slot="diff-path" dir="ltr" title={fromPath ? `${fromPath} → ${path}` : path} className="min-w-0 truncate font-mono">
            {fromPath && fromPath !== path ? <span className="text-ink-2">{fromPath} → </span> : null}
            {path}
          </span>
          <CopyButton value={path} label={labels.copyPath} className="shrink-0" />
          <span data-slot="diff-stats" className="ms-auto flex shrink-0 items-center gap-1.5 font-mono tabular-nums">
            <span className="sr-only">{labels.stats(file.additions, file.deletions)}</span>
            <span aria-hidden className="text-(--diff-add-ink,var(--ok-ink))">+{file.additions}</span>
            <span aria-hidden className="text-(--diff-del-ink,var(--danger-ink))">−{file.deletions}</span>
            <span aria-hidden className="flex gap-px max-sm:hidden">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className={cn("size-2 rounded-[2px]", i < green ? "bg-ok" : i < green + red ? "bg-danger" : "bg-fill")} />
              ))}
            </span>
          </span>
          {headerActions}
        </div>
      ) : null))}
      {collapsed ? null : note ? (
        <div data-slot="diff-note" className="flex flex-col items-center gap-2 px-4 py-6 text-center text-[length:var(--fs-ui)] text-ink-2">
          {note}
          {held && !isBinary ? (
            <button type="button" onClick={() => setLoaded(true)} className="h-(--control) cursor-pointer rounded-full border border-line bg-surface px-3.5 font-medium text-ink hover:bg-hover focus-ring">
              {labels.load}
            </button>
          ) : null}
        </div>
      ) : (
        <div
          ref={gridRef}
          role="grid"
          dir="ltr"
          tabIndex={0}
          data-slot="diff-body"
          aria-label={label}
          aria-describedby={`${id}-help`}
          aria-rowcount={rows.length}
          aria-colcount={shownView === "split" ? 4 : 3}
          aria-multiselectable={!!onComment}
          aria-activedescendant={active >= 0 ? `${id}-r${active}` : undefined}
          onFocus={(event) => {
            if (event.target !== event.currentTarget || cursor || !event.currentTarget.matches(":focus-visible")) return
            const first = Math.max(0, rows.findIndex((row) => row.kind === "line"))
            setCursor({ index: first, side: sideOf(rows[first], "new") })
          }}
          onBlur={(event) => {
            if (event.relatedTarget) inNote.current = gridRef.current!.contains(event.relatedTarget) && event.relatedTarget !== gridRef.current
          }}
          onFocusCapture={(event) => {
            inNote.current = !!(event.target as Element).closest("[data-slot=diff-annotation]")
          }}
          onPointerOver={onPointerOver}
          className={cn(
            "group/grid relative font-mono text-[length:var(--diff-font-size,12px)] leading-(--diff-line-height,20px) [font-family:var(--diff-font,var(--font-mono,ui-monospace,monospace))] [tab-size:var(--diff-tab-size,4)] focus-ring-inset",
            "data-[pick=new]:[&_[data-slot=diff-code][data-side=old]]:select-none data-[pick=old]:[&_[data-slot=diff-code][data-side=new]]:select-none",
            drag && "select-none",
            boxed ? "overflow-auto" : wraps ? undefined : "overflow-x-auto overflow-y-hidden"
          )}
          style={{ maxHeight, ["--diff-gutter" as string]: `var(--diff-gutter-width, calc(${digits}ch + 16px))` }}
        >
          <div
            role="presentation"
            data-slot="diff-rows"
            className="w-full"
            style={wraps ? undefined : { minWidth: `calc(${lineNumbers ? "var(--diff-gutter) * 2 + " : ""}${chars}ch + 48px)` }}
          >
            {chunks}
          </div>
        </div>
      )}
      <span id={`${id}-help`} hidden>
        {labels.help}
      </span>
      <span role="status" className="sr-only">
        {said}
      </span>
    </div>
  )
}

export {
  DiffView,
  DIFF_LABELS,
  parsePatch,
  splitPatch,
  diffTexts,
  diffStats,
  type DiffViewProps,
  type DiffFile,
  type DiffHunk,
  type DiffLine,
  type DiffSide,
  type DiffRange,
  type DiffCommentRange,
  type DiffAnnotation,
  type DiffLabels,
}
