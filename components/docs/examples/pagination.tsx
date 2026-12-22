"use client"

import { useState, type MouseEvent } from "react"

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

export function UnderAList() {
  const invoices = [
    { id: "INV-2041", customer: "Northwind", amount: "$2,400" },
    { id: "INV-2040", customer: "Acme", amount: "$960" },
    { id: "INV-2039", customer: "Globex", amount: "$5,120" },
    { id: "INV-2038", customer: "Initech", amount: "$340" },
    { id: "INV-2037", customer: "Umbrella", amount: "$1,280" },
    { id: "INV-2036", customer: "Hooli", amount: "$720" },
    { id: "INV-2035", customer: "Stark", amount: "$8,800" },
    { id: "INV-2034", customer: "Wayne", amount: "$430" },
    { id: "INV-2033", customer: "Soylent", amount: "$150" },
  ]
  const size = 3
  const pages = Math.ceil(invoices.length / size)
  const [page, setPage] = useState(1)

  function go(to: number) {
    return (event: MouseEvent) => {
      event.preventDefault()
      setPage(Math.min(pages, Math.max(1, to)))
    }
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <ul className="divide-y divide-line-soft rounded-card border border-line bg-surface px-4 shadow-card">
        {invoices.slice((page - 1) * size, page * size).map((invoice) => (
          <li key={invoice.id} className="flex h-row items-center gap-3">
            <span className="font-mono text-[13px]">{invoice.id}</span>
            <span className="flex-1 text-ink-2">{invoice.customer}</span>
            <span className="tabular-nums">{invoice.amount}</span>
          </li>
        ))}
      </ul>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" aria-disabled={page === 1} onClick={go(page - 1)} />
          </PaginationItem>
          {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
            <PaginationItem key={number}>
              <PaginationLink href="#" isActive={page === number} aria-label={`Page ${number}`} onClick={go(number)}>
                {number}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext href="#" aria-disabled={page === pages} onClick={go(page + 1)} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function OlderAndNewer() {
  const releases = [
    { version: "2.4", date: "Dec 16" },
    { version: "2.3", date: "Nov 28" },
    { version: "2.2", date: "Nov 4" },
    { version: "2.1", date: "Oct 14" },
  ]
  const [index, setIndex] = useState(0)

  function go(to: number) {
    return (event: MouseEvent) => {
      event.preventDefault()
      setIndex(Math.min(releases.length - 1, Math.max(0, to)))
    }
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="rounded-card border border-line bg-surface p-4 shadow-card">
        <p className="font-medium">Version {releases[index].version}</p>
        <p className="text-ink-2">Released on {releases[index].date}</p>
      </div>
      <Pagination aria-label="Release notes">
        <PaginationContent className="w-full justify-between">
          <PaginationItem>
            <PaginationPrevious href="#" aria-disabled={index === releases.length - 1} onClick={go(index + 1)}>
              Older
            </PaginationPrevious>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" aria-disabled={index === 0} onClick={go(index - 1)}>
              Newer
            </PaginationNext>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function WithSummary() {
  const total = 96
  const size = 10
  const pages = Math.ceil(total / size)
  const [page, setPage] = useState(1)

  function go(to: number) {
    return (event: MouseEvent) => {
      event.preventDefault()
      setPage(Math.min(pages, Math.max(1, to)))
    }
  }

  return (
    <div className="flex w-full max-w-lg items-center justify-between gap-4">
      <p className="text-ink-2 tabular-nums">
        {(page - 1) * size + 1} to {Math.min(page * size, total)} of {total} issues
      </p>
      <Pagination className="w-auto">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" className="px-2" aria-disabled={page === 1} onClick={go(page - 1)}>
              <span className="sr-only">Previous page</span>
            </PaginationPrevious>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" className="px-2" aria-disabled={page === pages} onClick={go(page + 1)}>
              <span className="sr-only">Next page</span>
            </PaginationNext>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}
