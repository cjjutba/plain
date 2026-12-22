"use client";

import { useState } from "react";

import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";

export default function PaginationDemo() {
  const [page, setPage] = useState(2);
  const last = 12;
  const go = (to: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    setPage(Math.min(last, Math.max(1, to)));
  };
  const near = [page - 1, page, page + 1].filter((n) => n > 1 && n < last);
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" disabled={page === 1} onClick={go(page - 1)} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive={page === 1} aria-label="Page 1" onClick={go(1)}>
            1
          </PaginationLink>
        </PaginationItem>
        {near[0] > 2 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}
        {near.map((n) => (
          <PaginationItem key={n}>
            <PaginationLink href="#" isActive={page === n} aria-label={`Page ${n}`} onClick={go(n)}>
              {n}
            </PaginationLink>
          </PaginationItem>
        ))}
        {near[near.length - 1] < last - 1 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}
        <PaginationItem>
          <PaginationLink href="#" isActive={page === last} aria-label={`Page ${last}`} onClick={go(last)}>
            {last}
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" disabled={page === last} onClick={go(page + 1)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
