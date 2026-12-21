"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      orientation={orientation}
      className={cn("group/tabs flex gap-4 data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  )
}

/*
 * pill: separate pills, the active one in ink. The default, for view
 *       switchers above lists.
 * segmented: one grey track, the active segment raised. For small settings
 *       like Light / Dark.
 * line: text with an underline on the active tab. For page sections.
 */
const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:items-stretch",
  {
    variants: {
      variant: {
        pill: "gap-1.5",
        segmented: "gap-0.5 rounded-[12px] bg-fill p-[3px]",
        line: "gap-5 border-b border-line group-data-[orientation=vertical]/tabs:border-b-0",
      },
    },
    defaultVariants: {
      variant: "pill",
    },
  }
)

function TabsList({
  className,
  variant = "pill",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex items-center justify-center gap-1.5 text-[length:var(--fs-ui)] font-medium whitespace-nowrap text-ink-2 transition-[background-color,color,box-shadow] outline-none hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/25 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        /* pill */
        "group-data-[variant=pill]/tabs-list:h-control group-data-[variant=pill]/tabs-list:rounded-pill group-data-[variant=pill]/tabs-list:bg-fill group-data-[variant=pill]/tabs-list:px-3.5 group-data-[variant=pill]/tabs-list:data-[state=active]:bg-ink group-data-[variant=pill]/tabs-list:data-[state=active]:text-page",
        /* segmented */
        "group-data-[variant=segmented]/tabs-list:h-[calc(var(--control)-6px)] group-data-[variant=segmented]/tabs-list:rounded-[9px] group-data-[variant=segmented]/tabs-list:px-3 group-data-[variant=segmented]/tabs-list:data-[state=active]:bg-nav-on group-data-[variant=segmented]/tabs-list:data-[state=active]:text-ink group-data-[variant=segmented]/tabs-list:data-[state=active]:shadow-nav",
        /* line */
        "group-data-[variant=line]/tabs-list:-mb-px group-data-[variant=line]/tabs-list:h-control group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:border-b-2 group-data-[variant=line]/tabs-list:border-transparent group-data-[variant=line]/tabs-list:data-[state=active]:border-ink group-data-[variant=line]/tabs-list:data-[state=active]:text-ink",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
