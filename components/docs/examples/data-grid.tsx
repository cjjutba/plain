"use client"

import { useState } from "react"

import { KeyIcon } from "@/components/icons/key"
import { Button } from "@/components/ui/button"
import { ContextMenuItem } from "@/components/ui/context-menu"
import { countChanges, DataGrid, findInGrid, type GridCell, type GridChanges, type GridColumn, type GridSort } from "@/components/ui/data-grid"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"

export function PendingChanges() {
  type Plant = { id: string; name: string; light: string; water: number; note: string | null }
  const plants: Plant[] = [
    { id: "1", name: "Fern", light: "shade", water: 3, note: "Mist the leaves" },
    { id: "2", name: "Aloe", light: "sun", water: 14, note: null },
    { id: "3", name: "Pothos", light: "part", water: 7, note: "" },
  ]
  const columns: GridColumn<Plant>[] = [
    { id: "name", type: "text", width: 120 },
    { id: "light", type: "enum", options: ["sun", "part", "shade"], width: 120 },
    { id: "water", type: "number", typeLabel: "days", width: 120 },
    { id: "note", type: "text", nullable: true, width: 180 },
  ]
  const [rows, setRows] = useState(plants)
  const [changes, setChanges] = useState<GridChanges>({})
  const count = countChanges(changes)

  return (
    <div className="grid w-full max-w-xl gap-2">
      <DataGrid aria-label="Plants" columns={columns} rows={rows} rowId={(r) => r.id} changes={changes} onChangesChange={setChanges} />
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" size="sm" disabled={!count} onClick={() => setChanges({})}>
          Discard
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={!count}
          onClick={() => {
            setRows(rows.map((r) => ({ ...r, ...changes[r.id] })))
            setChanges({})
          }}
        >
          Save {count || ""}
        </Button>
      </div>
    </div>
  )
}

export function SaveAtOnce() {
  type Seat = { id: string; guest: string; table: number }
  const columns: GridColumn<Seat>[] = [
    { id: "guest", type: "text", width: 200 },
    { id: "table", type: "number", width: 120 },
  ]
  const [rows, setRows] = useState<Seat[]>([
    { id: "a", guest: "Ada Fern", table: 2 },
    { id: "b", guest: "Bo Quill", table: 5 },
  ])

  return (
    <DataGrid
      aria-label="Seating"
      className="w-full max-w-sm"
      columns={columns}
      rows={rows}
      rowId={(r) => r.id}
      footer="There are eight tables. Try table 9."
      onSave={async (edits) => {
        await new Promise((done) => setTimeout(done, 500))
        if (edits.some((e) => e.columnId === "table" && Number(e.value) > 8)) return { error: "There is no such table." }
        setRows((now) => now.map((r) => edits.reduce((row, e) => (e.rowId === row.id ? { ...row, [e.columnId]: e.value } : row), r)))
      }}
    />
  )
}

export function ManyRows() {
  type Reading = { id: number; sensor: string; value: number; ok: boolean; taken: string }
  const [rows] = useState<Reading[]>(() =>
    Array.from({ length: 10000 }, (_, i) => ({
      id: i + 1,
      sensor: `probe-${(i % 24) + 1}`,
      value: (i * 37) % 1000,
      ok: i % 11 !== 0,
      taken: `2026-04-${String(1 + (i % 28)).padStart(2, "0")}`,
    }))
  )
  const columns: GridColumn<Reading>[] = [
    { id: "id", type: "number", width: 110, editable: false },
    { id: "sensor", type: "text", width: 130 },
    { id: "value", type: "number", width: 120 },
    { id: "ok", type: "boolean", width: 100 },
    { id: "taken", type: "date", width: 130 },
  ]
  const [query, setQuery] = useState("")
  const [at, setAt] = useState<GridCell | null>(null)
  const [sort, setSort] = useState<GridSort>(null)
  const sorted = sort
    ? [...rows].sort((a, b) => {
        const key = sort.columnId as keyof Reading
        return (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0) * (sort.direction === "asc" ? 1 : -1)
      })
    : rows
  const found = findInGrid(sorted, columns, (r) => String(r.id), query)

  function next() {
    const now = found.findIndex((f) => f.rowId === at?.rowId && f.columnId === at.columnId)
    if (found.length) setAt(found[(now + 1) % found.length])
  }

  return (
    <div className="grid w-full max-w-2xl gap-2">
      <form
        className="flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          next()
        }}
      >
        <Input aria-label="Find" placeholder="Find, then press Enter" value={query} onChange={(e) => setQuery(e.target.value)} className="max-w-56" />
        <span className="text-[13px] text-ink-2 tabular-nums">{query ? `${found.length} found` : ""}</span>
      </form>
      <DataGrid
        aria-label="Readings"
        className="[--grid-max-height:20rem]"
        columns={columns}
        rows={sorted}
        rowId={(r) => String(r.id)}
        query={query}
        activeCell={at}
        onActiveCellChange={setAt}
        sort={sort}
        onSortChange={setSort}
        selectable
      />
    </div>
  )
}

export function AnotherLook() {
  type Track = { id: string; title: string; album: string; tags: string[]; meta: object }
  const tracks: Track[] = [
    { id: "t1", title: "Low tide", album: "Harbour", tags: ["calm"], meta: { bpm: 72 } },
    { id: "t2", title: "Switchback", album: "Ridge", tags: ["drive", "loud"], meta: { bpm: 128 } },
    { id: "t3", title: "Paper boats", album: "Harbour", tags: [], meta: { bpm: 90, live: true } },
  ]
  const [picked, setPicked] = useState("Press the arrow in an album cell")
  const columns: GridColumn<Track>[] = [
    { id: "title", type: "text", width: 140, icon: <KeyIcon /> },
    { id: "album", type: "text", typeLabel: "fk", width: 130, action: { label: "Open album", onPress: ({ value }) => setPicked(`Album: ${value}`) } },
    { id: "tags", type: "array", typeLabel: "text[]", width: 150 },
    { id: "meta", type: "json", typeLabel: "jsonb", width: 200 },
  ]

  return (
    <DataGrid
      aria-label="Tracks"
      className="w-full max-w-2xl [--grid-bg:var(--page)] [--grid-head-bg:var(--fill)] [--grid-font-family:var(--font-mono,monospace)] [--grid-font:12px] [--grid-row:30px]"
      columns={columns}
      rows={tracks}
      rowId={(r) => r.id}
      footer={picked}
      columnMenu={(id) => <DropdownMenuItem onSelect={() => setPicked(`Column: ${id}`)}>Pick {id}</DropdownMenuItem>}
      cellMenu={({ rowId }) => <ContextMenuItem onSelect={() => setPicked(`Row: ${rowId}`)}>Pick this row</ContextMenuItem>}
    />
  )
}
