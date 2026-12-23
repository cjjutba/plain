"use client"

import { useState } from "react"

import { ArchiveIcon } from "@/components/icons/archive"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable, type DataTableColumn } from "@/components/ui/data-table"
import { SearchField } from "@/components/ui/search-field"

export function BulkActions() {
  type Issue = { id: string; title: string; assignee: string; points: number }

  const columns: DataTableColumn<Issue>[] = [
    {
      id: "id",
      header: "Issue",
      value: (r) => r.id,
      cell: (r) => <span className="font-mono text-[12.5px] whitespace-nowrap text-ink-2">{r.id}</span>,
      sortable: true,
    },
    { id: "title", header: "Title", value: (r) => r.title, sortable: true },
    { id: "assignee", header: "Assignee", value: (r) => r.assignee, sortable: true },
    { id: "points", header: "Points", value: (r) => r.points, align: "right", sortable: true },
  ]
  const [rows, setRows] = useState<Issue[]>([
    { id: "PLN-142", title: "Export fails for accounts with no invoices", assignee: "Maya Chen", points: 3 },
    { id: "PLN-141", title: "Audit log shows UTC for every viewer", assignee: "Tomas Rivera", points: 2 },
    { id: "PLN-139", title: "Webhook retries stop after the third try", assignee: "Priya Nair", points: 5 },
    { id: "PLN-137", title: "Seat count lags behind invites", assignee: "Jonas Weber", points: 3 },
    { id: "PLN-133", title: "Dark mode flashes on first load", assignee: "Maya Chen", points: 1 },
    { id: "PLN-130", title: "CSV import drops the last row", assignee: "Priya Nair", points: 2 },
  ])
  const [selected, setSelected] = useState<string[]>([])

  function archive() {
    setRows((all) => all.filter((row) => !selected.includes(row.id)))
    setSelected([])
  }

  return (
    <div className="w-full max-w-xl rounded-card border border-line bg-surface p-2 pb-2.5 shadow-card">
      <div className="flex items-center gap-2 px-1 pb-2">
        <Button size="sm" variant="outline" disabled={selected.length === 0} onClick={archive}>
          <ArchiveIcon />
          {selected.length > 0 ? `Archive ${selected.length}` : "Archive"}
        </Button>
      </div>
      {/* A new key resets the table's own selection, sort and page. */}
      <DataTable
        aria-label="Issues"
        key={rows.length}
        columns={columns}
        rows={rows}
        rowId={(r) => r.id}
        pageSize={4}
        selectable
        onSelectionChange={setSelected}
      />
    </div>
  )
}

export function CellsAndValues() {
  type Asset = { name: string; kb: number; modified: string }

  const size = (kb: number) => (kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`)
  const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
  const columns: DataTableColumn<Asset>[] = [
    {
      id: "name",
      header: "File",
      value: (r) => r.name,
      cell: (r) => <span className="font-mono text-[12.5px]">{r.name}</span>,
      sortable: true,
    },
    { id: "size", header: "Size", value: (r) => r.kb, cell: (r) => size(r.kb), align: "right", sortable: true },
    {
      id: "modified",
      header: "Modified",
      value: (r) => r.modified,
      cell: (r) => day.format(new Date(r.modified)),
      sortable: true,
    },
  ]
  const assets: Asset[] = [
    { name: "logo-dark.svg", kb: 12, modified: "2026-12-18" },
    { name: "hero-video.mp4", kb: 48200, modified: "2026-12-02" },
    { name: "pricing.pdf", kb: 860, modified: "2026-11-27" },
    { name: "favicon.ico", kb: 4, modified: "2026-10-09" },
    { name: "report-q3.xlsx", kb: 2150, modified: "2026-10-01" },
  ]
  const [query, setQuery] = useState("")

  return (
    <div className="w-full max-w-md rounded-card border border-line bg-surface p-2 pb-2.5 shadow-card">
      <SearchField
        value={query}
        onValueChange={setQuery}
        placeholder="Filter files"
        aria-label="Filter files"
        className="mb-1"
      />
      <DataTable aria-label="Files" columns={columns} rows={assets} rowId={(r) => r.name} filter={query} pageSize={5} />
    </div>
  )
}

export function NoMatches() {
  type Deploy = { id: string; branch: string; env: string; status: "Ready" | "Building" | "Failed" }

  const tone = { Ready: "ok", Building: "warn", Failed: "danger" } as const
  const columns: DataTableColumn<Deploy>[] = [
    {
      id: "id",
      header: "Deploy",
      value: (r) => r.id,
      cell: (r) => <span className="font-mono text-[12.5px] text-ink-2">{r.id}</span>,
      sortable: true,
    },
    { id: "branch", header: "Branch", value: (r) => r.branch, sortable: true },
    { id: "env", header: "Environment", value: (r) => r.env },
    {
      id: "status",
      header: "Status",
      value: (r) => r.status,
      cell: (r) => <Badge variant={tone[r.status]}>{r.status}</Badge>,
    },
  ]
  const deploys: Deploy[] = [
    { id: "dpl_8f2a", branch: "main", env: "Production", status: "Ready" },
    { id: "dpl_8f29", branch: "fix/csv-currency", env: "Preview", status: "Ready" },
    { id: "dpl_8f28", branch: "feat/audit-filters", env: "Preview", status: "Building" },
    { id: "dpl_8f27", branch: "main", env: "Production", status: "Failed" },
  ]
  const [query, setQuery] = useState("staging")

  return (
    <div className="w-full max-w-lg rounded-card border border-line bg-surface p-2 pb-2.5 shadow-card">
      <SearchField
        value={query}
        onValueChange={setQuery}
        placeholder="Filter deploys"
        aria-label="Filter deploys"
        className="mb-1"
      />
      <DataTable
        aria-label="Deploys"
        columns={columns}
        rows={deploys}
        rowId={(r) => r.id}
        filter={query}
        pageSize={4}
        empty={
          <div className="grid justify-items-center gap-2 py-2">
            <p>{`No deploys match "${query}".`}</p>
            <Button size="sm" variant="outline" onClick={() => setQuery("")}>
              Clear filter
            </Button>
          </div>
        }
      />
    </div>
  )
}
