"use client";

import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { INVOICES, TONE, usd } from "./shared";

export default function TableDemo() {
  return (
    <div className="w-full max-w-[420px] rounded-xl border border-line bg-surface px-1 pb-1 shadow-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Invoice</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {INVOICES.slice(0, 4).map((row) => (
            <TableRow key={row.id}>
              <TableCell className="font-mono text-[12.5px] text-ink-2">{row.id}</TableCell>
              <TableCell className="font-medium">{row.customer}</TableCell>
              <TableCell>
                <Badge variant={TONE[row.status]}>{row.status}</Badge>
              </TableCell>
              <TableCell className="text-right tabular-nums">{usd.format(row.amount)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
