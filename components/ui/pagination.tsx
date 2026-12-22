import * as React from "react"
import { Slot } from "radix-ui"

import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { MoreIcon } from "@/components/icons/more"
import { cn } from "@/lib/utils"

const linkClasses =
  "inline-flex h-control min-w-(--control) items-center justify-center gap-1 rounded-lg px-2 text-[length:var(--fs-ui)] text-ink-2 tabular-nums transition-colors duration-(--motion-fast) ease-plain outline-none hover:bg-hover hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/25 aria-disabled:pointer-events-none aria-disabled:opacity-45 data-[active=true]:bg-fill data-[active=true]:font-medium data-[active=true]:text-ink [&_svg]:size-4"

/* Page links for a list that is split across pages. */
function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="Pagination"
      data-slot="pagination"
      className={cn("flex w-full justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="pagination-content" className={cn("flex items-center gap-1", className)} {...props} />
}

function PaginationItem(props: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

function PaginationLink({
  className,
  isActive = false,
  asChild = false,
  ...props
}: React.ComponentProps<"a"> & {
  isActive?: boolean
  /** Render the child instead, a router Link for example. */
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"

  return (
    <Comp
      data-slot="pagination-link"
      data-active={isActive}
      aria-current={isActive ? "page" : undefined}
      className={cn(linkClasses, className)}
      {...props}
    />
  )
}

function PaginationPrevious({ className, children, ...props }: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink data-slot="pagination-previous" className={cn("pr-3 pl-2", className)} {...props}>
      <ChevronLeftIcon />
      {children ?? "Previous"}
    </PaginationLink>
  )
}

function PaginationNext({ className, children, ...props }: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink data-slot="pagination-next" className={cn("pr-2 pl-3", className)} {...props}>
      {children ?? "Next"}
      <ChevronRightIcon />
    </PaginationLink>
  )
}

function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn("flex size-control items-center justify-center text-ink-3", className)}
      {...props}
    >
      <MoreIcon className="size-4" />
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}
