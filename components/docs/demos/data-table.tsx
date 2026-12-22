"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { SearchField } from "@/components/ui/search-field";

import { type Invoice, INVOICES, TONE, usd } from "./shared";

const COLUMNS: DataTableColumn<Invoice>[] = [
  { id: "customer", header: "Customer", value: (r) => r.customer, sortable: true, cell: (r) => <span className="font-medium">{r.customer}</span> },
  { id: "status", header: "Status", value: (r) => r.status, sortable: true, cell: (r) => <Badge variant={TONE[r.status]}>{r.status}</Badge> },
  { id: "amount", header: "Amount", value: (r) => r.amount, sortable: true, align: "right", cell: (r) => usd.format(r.amount) },
];

export default function DataTableDemo() {
  const [query, setQuery] = useState("");
  return (
    <div className="w-full max-w-[420px] rounded-xl border border-line bg-surface p-2 pb-2.5 shadow-card">
      <SearchField value={query} onValueChange={setQuery} placeholder="Filter invoices" aria-label="Filter invoices" className="mb-1" />
      <DataTable aria-label="Invoices" rowLabel={(r) => r.customer} columns={COLUMNS} rows={INVOICES} rowId={(r) => r.id} filter={query} pageSize={4} selectable />
    </div>
  );
}
