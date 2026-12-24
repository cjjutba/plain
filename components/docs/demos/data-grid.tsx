"use client";

import { useState } from "react";

import { KeyIcon } from "@/components/icons/key";
import { Button } from "@/components/ui/button";
import { countChanges, DataGrid, type GridChanges, type GridColumn } from "@/components/ui/data-grid";

type Order = { id: number; customer: string; status: string; total: number; paid: boolean; note: string | null; placed: string };

const NAMES = ["Ada Fern", "Bo Quill", "Cleo Marsh", "Dov Alder", "Enya Frost", "Finn Cobb", "Gia Reed", "Hal Birch"];
const STATES = ["new", "packed", "shipped", "returned"];

const ORDERS: Order[] = Array.from({ length: 40 }, (_, i) => ({
  id: 1001 + i,
  customer: NAMES[(i * 3) % NAMES.length],
  status: STATES[(i * 7) % STATES.length],
  total: 24 + ((i * 137) % 900),
  paid: i % 4 !== 1,
  note: i % 5 === 0 ? "Leave at the side door" : i % 7 === 0 ? "" : null,
  placed: `2026-03-${String(1 + (i % 28)).padStart(2, "0")}`,
}));

const COLUMNS: GridColumn<Order>[] = [
  { id: "id", type: "number", typeLabel: "int8", width: 92, editable: false, icon: <KeyIcon /> },
  { id: "customer", type: "text", width: 150 },
  { id: "status", type: "enum", options: STATES, width: 120 },
  { id: "total", type: "number", typeLabel: "numeric", width: 120 },
  { id: "paid", type: "boolean", typeLabel: "bool", width: 100 },
  { id: "note", type: "text", nullable: true, width: 200 },
  { id: "placed", type: "date", width: 140 },
];

export default function DataGridDemo() {
  const [rows, setRows] = useState(ORDERS);
  const [changes, setChanges] = useState<GridChanges>({ "1002": { status: "shipped" }, "1003": { total: 480 } });
  const count = countChanges(changes);

  function save() {
    setRows((now) => now.map((row) => ({ ...row, ...(changes[row.id] as Partial<Order> | undefined) })));
    setChanges({});
  }

  return (
    <DataGrid
      aria-label="Orders"
      className="w-full max-w-[700px] rounded-(--card-radius) [--grid-max-height:22rem] [--grid-row:36px]"
      columns={COLUMNS}
      rows={rows}
      rowId={(row) => String(row.id)}
      changes={changes}
      onChangesChange={setChanges}
      selectable
      footer={({ rows: total, ticked }) => (
        <>
          <span className="tabular-nums">
            {total} rows{ticked ? `, ${ticked} selected` : ""}
          </span>
          <span className="ms-auto tabular-nums">{count ? `${count} ${count === 1 ? "change" : "changes"}` : "Type in a cell to change it"}</span>
          <Button type="button" variant="ghost" size="sm" disabled={!count} onClick={() => setChanges({})}>
            Discard
          </Button>
          <Button type="button" size="sm" disabled={!count} onClick={save}>
            Save
          </Button>
        </>
      )}
    />
  );
}
