import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

it("hands out the box around a table that scrolls", () => {
  const box = createRef<HTMLDivElement>();
  render(
    <Table containerRef={box} containerProps={{ tabIndex: 0, role: "region", "aria-label": "Invoices", className: "max-h-80" }}>
      <TableHeader sticky>
        <TableRow>
          <TableHead>Number</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>INV-1</TableCell>
        </TableRow>
      </TableBody>
    </Table>,
  );
  expect(box.current).toBe(screen.getByRole("region", { name: "Invoices" }));
  expect(box.current?.tabIndex).toBe(0);
  expect(box.current?.querySelector("table")).not.toBeNull();
  expect(box.current?.className).toContain("overflow-x-auto");
});

it("hands out the viewport of a scroll area", () => {
  const viewport = createRef<HTMLDivElement>();
  render(<ScrollArea viewportRef={viewport}>Text</ScrollArea>);
  expect(viewport.current?.dataset.slot).toBe("scroll-area-viewport");
});
