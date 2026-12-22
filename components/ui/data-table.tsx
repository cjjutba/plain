"use client"

import * as React from "react"

import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type DataTableColumn<T> = {
  /** Unique within the table. */
  id: string
  header: React.ReactNode
  /** The plain value: what sorting and the filter read, and what shows when there is no `cell`. */
  value: (row: T) => string | number
  /** What the cell shows, when it is more than the value. `shown` is every row that is left, in the order it is sorted. */
  cell?: (row: T, shown: T[]) => React.ReactNode
  sortable?: boolean
  align?: "left" | "right"
  className?: string
}

type DataTableLabels = {
  selectAll: string
  /** The name of a row's checkbox. `row` is what `rowLabel` gives. */
  selectRow: (row: string) => string
  previousPage: string
  nextPage: string
  /** Which rows are on the page. All three are 0 when there are none. */
  range: (from: number, to: number, total: number) => string
  selected: (count: number) => string
}

const english: DataTableLabels = {
  selectAll: "Select all rows on this page",
  selectRow: (row) => `Select ${row}`,
  previousPage: "Previous page",
  nextPage: "Next page",
  range: (from, to, total) => (total === 0 ? "0 rows" : `${from} to ${to} of ${total}`),
  selected: (count) => `${count} selected`,
}

/* Reads the numbers in a text as numbers, so INV-2 comes before INV-10. */
const byText = new Intl.Collator(undefined, { numeric: true })

type Sort = { id: string; dir: "asc" | "desc" } | null

/*
 * A table that sorts, filters, pages and selects on its own. Give it rows
 * and columns. It keeps everything in memory, which is fine up to a few
 * thousand rows. Past that, sort and page on the server and use Table.
 */
function DataTable<T>({
  className,
  columns,
  rows,
  rowId,
  filter = "",
  pageSize = 10,
  selectable = false,
  selected,
  onSelectionChange,
  empty = "Nothing matches.",
  rowLabel = (row) => String(columns[0]?.value(row) ?? ""),
  labels,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  columns: DataTableColumn<T>[]
  rows: T[]
  rowId: (row: T) => string
  /** Rows are kept when any column's value contains this text. */
  filter?: string
  pageSize?: number
  /** Adds a checkbox column. */
  selectable?: boolean
  /** The ticked row ids, when you control them. */
  selected?: string[]
  onSelectionChange?: (ids: string[]) => void
  /** Shown when no row is left. */
  empty?: React.ReactNode
  /** What a row is called, for its checkbox. The first column's value unless you say otherwise. */
  rowLabel?: (row: T) => string
  /** The words it says itself, for another language. Leave out any you keep. */
  labels?: Partial<DataTableLabels>
}) {
  const words = { ...english, ...labels }
  const [sort, setSort] = React.useState<Sort>(null)
  const [page, setPage] = React.useState(0)
  const [own, setOwn] = React.useState<string[]>([])
  const picked = selected ?? own

  /* The best matches are on the first page. */
  const [searched, setSearched] = React.useState(filter)
  if (filter !== searched) {
    setSearched(filter)
    setPage(0)
  }

  const shown = React.useMemo(() => {
    const needle = filter.trim().toLowerCase()
    const kept = needle
      ? rows.filter((row) => columns.some((c) => String(c.value(row)).toLowerCase().includes(needle)))
      : [...rows]
    const column = sort && columns.find((c) => c.id === sort.id)
    if (column) {
      kept.sort((a, b) => {
        const x = column.value(a)
        const y = column.value(b)
        const order = typeof x === "number" && typeof y === "number" ? x - y : byText.compare(String(x), String(y))
        return sort.dir === "asc" ? order : -order
      })
    }
    return kept
  }, [rows, columns, filter, sort])

  const pages = Math.max(1, Math.ceil(shown.length / pageSize))
  const at = Math.min(page, pages - 1)
  const visible = shown.slice(at * pageSize, at * pageSize + pageSize)
  const ids = visible.map(rowId)
  const all = ids.length > 0 && ids.every((id) => picked.includes(id))
  const some = ids.some((id) => picked.includes(id))

  function pick(next: string[]) {
    setOwn(next)
    onSelectionChange?.(next)
  }

  function cycle(id: string) {
    setPage(0)
    setSort((s) => (s?.id !== id ? { id, dir: "asc" } : s.dir === "asc" ? { id, dir: "desc" } : null))
  }

  return (
    <div data-slot="data-table" className={cn("flex w-full min-w-0 flex-col", className)} {...props}>
      {/* The name belongs to the table. A plain box around it is not read. */}
      <Table aria-label={label} aria-labelledby={labelledBy} aria-describedby={describedBy}>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {selectable && (
              <TableHead>
                <Checkbox
                  aria-label={words.selectAll}
                  checked={all ? true : some ? "indeterminate" : false}
                  onCheckedChange={(on) => pick(on ? [...new Set([...picked, ...ids])] : picked.filter((id) => !ids.includes(id)))}
                />
              </TableHead>
            )}
            {columns.map((c) => {
              const dir = sort?.id === c.id ? sort.dir : undefined
              return (
                <TableHead
                  key={c.id}
                  aria-sort={dir === "asc" ? "ascending" : dir === "desc" ? "descending" : undefined}
                  className={cn(c.align === "right" && "text-end", c.className)}
                >
                  {c.sortable ? (
                    <button
                      type="button"
                      onClick={() => cycle(c.id)}
                      className={cn(
                        "-mx-1.5 inline-flex h-7 items-center gap-1 rounded-md px-1.5 transition-colors duration-(--motion-fast) ease-plain hover:text-ink focus-ring",
                        dir && "text-ink"
                      )}
                    >
                      {c.header}
                      {/* One arrow that turns between ascending and descending. */}
                      {dir ? (
                        <ArrowUpIcon
                          className={cn(
                            "size-3 transition-[rotate] duration-(--motion-base) ease-spring animate-in fade-in-0 zoom-in-50 motion-reduce:transition-none motion-reduce:[--tw-enter-scale:1]!",
                            dir === "desc" && "rotate-180"
                          )}
                        />
                      ) : (
                        <ChevronsUpDownIcon className="size-3 opacity-60 animate-in fade-in-0 duration-(--motion-base)" />
                      )}
                    </button>
                  ) : (
                    c.header
                  )}
                </TableHead>
              )
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((row) => {
            const id = rowId(row)
            const on = picked.includes(id)
            return (
              <TableRow key={id} data-state={on ? "selected" : undefined}>
                {selectable && (
                  <TableCell>
                    <Checkbox
                      aria-label={words.selectRow(rowLabel(row))}
                      checked={on}
                      onCheckedChange={(next) => pick(next ? [...picked, id] : picked.filter((p) => p !== id))}
                    />
                  </TableCell>
                )}
                {columns.map((c) => (
                  <TableCell key={c.id} className={cn(c.align === "right" && "text-end tabular-nums", c.className)}>
                    {c.cell ? c.cell(row, shown) : c.value(row)}
                  </TableCell>
                ))}
              </TableRow>
            )
          })}
          {visible.length === 0 && (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={columns.length + (selectable ? 1 : 0)} className="h-24 text-center text-ink-2">
                {empty}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className="flex items-center gap-2 border-t border-line px-3 pt-2.5 text-[13px] text-ink-2">
        <span aria-live="polite" className="flex flex-wrap gap-x-3 tabular-nums">
          <span>{words.range(shown.length && at * pageSize + 1, at * pageSize + visible.length, shown.length)}</span>
          {selectable && picked.length > 0 && <span className="text-ink">{words.selected(picked.length)}</span>}
        </span>
        <div className="ms-auto flex items-center gap-1">
          {/* aria-disabled and not disabled, so the button keeps its focus on the last page. */}
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={words.previousPage}
            aria-disabled={at === 0 || undefined}
            onClick={() => setPage(Math.max(0, at - 1))}
          >
            <ChevronLeftIcon className="rtl:-scale-x-100" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={words.nextPage}
            aria-disabled={at >= pages - 1 || undefined}
            onClick={() => setPage(Math.min(pages - 1, at + 1))}
          >
            <ChevronRightIcon className="rtl:-scale-x-100" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export { DataTable, type DataTableColumn, type DataTableLabels }
