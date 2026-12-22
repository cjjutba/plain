import * as React from "react"

import { cn } from "@/lib/utils"

/*
 * A plain data table. Rows are split by a hairline, the header is small
 * grey text with no fill, and the row height follows the density. Wide
 * tables scroll sideways inside their own box. That box is also what a sticky
 * header sticks to, so give it a height with containerProps for one.
 */
function Table({
  className,
  containerProps,
  containerRef,
  ...props
}: React.ComponentProps<"table"> & {
  /** Props for the box that scrolls: a max height, a tabIndex, a name. */
  containerProps?: React.ComponentProps<"div">
  /** The box that scrolls. */
  containerRef?: React.Ref<HTMLDivElement>
}) {
  return (
    <div
      ref={containerRef}
      data-slot="table-container"
      {...containerProps}
      className={cn("relative w-full overflow-x-auto focus-ring-inset", containerProps?.className)}
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom border-collapse text-start text-[length:var(--fs-ui)] text-ink", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({
  className,
  sticky = false,
  ...props
}: React.ComponentProps<"thead"> & {
  /** Keeps the header in view while the box around the table scrolls. Give that box a height. */
  sticky?: boolean
}) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "[&_tr]:hover:bg-transparent",
        /* The line under a sticky header is drawn by its cells: a collapsed border stays behind with the rows. */
        sticky ? "sticky top-0 z-10 bg-surface [&_tr]:border-0 [&_th]:shadow-[inset_0_-1px_0_var(--line)]" : "[&_tr]:border-b [&_tr]:border-line",
        className
      )}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t border-line font-medium [&>tr]:last:border-b-0 [&>tr]:hover:bg-transparent", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b border-line transition-colors duration-(--motion-fast) ease-plain hover:bg-hover/60 data-[state=selected]:bg-brand/6",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-9 px-3 text-start align-middle text-[12.5px] font-normal whitespace-nowrap text-ink-2 [&:has([role=checkbox])]:w-px [&:has([role=checkbox])]:pe-0",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn("h-(--row) px-3 align-middle [&:has([role=checkbox])]:w-px [&:has([role=checkbox])]:pe-0", className)}
      {...props}
    />
  )
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return (
    <caption data-slot="table-caption" className={cn("mt-3 text-[13px] text-ink-2", className)} {...props} />
  )
}

export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow }
