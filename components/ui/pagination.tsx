import * as React from "react"
import { Slot } from "radix-ui"

import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { MoreIcon } from "@/components/icons/more"
import { cn } from "@/lib/utils"

const linkClasses =
  "inline-flex h-(--control) min-w-(--control) items-center justify-center gap-1 rounded-lg px-2 text-[length:var(--fs-ui)] text-ink-2 tabular-nums transition-colors duration-(--motion-fast) ease-plain hover:bg-hover hover:text-ink focus-ring aria-disabled:pointer-events-none aria-disabled:opacity-45 data-[active=true]:bg-fill data-[active=true]:font-medium data-[active=true]:text-ink [&_svg]:size-4 rtl:[&_svg]:-scale-x-100"

type LinkProps = React.ComponentProps<"a"> & {
  isActive?: boolean
  /** Render the child instead, a router Link for example. */
  asChild?: boolean
  /** There is nowhere to go: drawn grey, and neither a click nor Enter follows it. */
  disabled?: boolean
}

/* aria-disabled alone only stops the pointer, so it counts as disabled too. */
function isOff({ disabled, "aria-disabled": aria }: LinkProps) {
  return disabled ?? (aria === true || aria === "true")
}

/* What the link says, without the router Link around it, which would still go somewhere. */
function inside(children: React.ReactNode) {
  return React.isValidElement<{ children?: React.ReactNode }>(children) ? children.props.children : children
}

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
  return <ul data-slot="pagination-content" className={cn("flex flex-wrap items-center justify-center gap-1", className)} {...props} />
}

function PaginationItem(props: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

function PaginationLink({ className, isActive = false, asChild = false, disabled, children, ...props }: LinkProps) {
  const shared = {
    "data-slot": "pagination-link",
    "data-active": isActive,
    "aria-current": isActive ? ("page" as const) : undefined,
    className: cn(linkClasses, className),
    ...props,
  }

  /* An anchor without an address goes nowhere for a click or a key. It keeps its tab stop, so the
     focus of someone who just reached the last page stays where it was. */
  if (isOff({ disabled, ...props })) {
    return (
      <a role="link" tabIndex={0} {...shared} aria-disabled href={undefined} onClick={undefined}>
        {asChild ? inside(children) : children}
      </a>
    )
  }

  const Comp = asChild ? Slot.Root : "a"
  return (
    <Comp {...shared} aria-disabled={undefined}>
      {children}
    </Comp>
  )
}

function PaginationPrevious({ className, asChild = false, children, ...props }: LinkProps) {
  const off = isOff(props)

  return (
    <PaginationLink data-slot="pagination-previous" className={cn("ps-2 pe-3", className)} asChild={asChild && !off} {...props}>
      <ChevronLeftIcon />
      <Slot.Slottable>{off && asChild ? inside(children) : (children ?? "Previous")}</Slot.Slottable>
    </PaginationLink>
  )
}

function PaginationNext({ className, asChild = false, children, ...props }: LinkProps) {
  const off = isOff(props)

  return (
    <PaginationLink data-slot="pagination-next" className={cn("ps-3 pe-2", className)} asChild={asChild && !off} {...props}>
      <Slot.Slottable>{off && asChild ? inside(children) : (children ?? "Next")}</Slot.Slottable>
      <ChevronRightIcon />
    </PaginationLink>
  )
}

function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn("flex size-(--control) items-center justify-center text-ink-3", className)}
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
