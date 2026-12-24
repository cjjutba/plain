"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"

import { SearchIcon } from "@/components/icons/search"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

function Command({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-[inherit] bg-popover text-[length:var(--fs-ui)] text-popover-foreground",
        className
      )}
      {...props}
    />
  )
}

/**
 * The command menu in a dialog. Open it from a search button or ⌘K. Every prop
 * of Command goes through, so shouldFilter={false} works for results a server
 * has already searched.
 */
function CommandDialog({
  open,
  defaultOpen,
  onOpenChange,
  modal,
  title = "Command menu",
  description = "Search for a page or an action.",
  children,
  className,
  ...command
}: Pick<React.ComponentProps<typeof Dialog>, "open" | "defaultOpen" | "onOpenChange" | "modal"> &
  Omit<React.ComponentProps<typeof Command>, "title"> & {
    /** The name of the dialog and of its search field, for screen readers. */
    title?: string
    /** Read after the title. */
    description?: string
    /** On the dialog's card. */
    className?: string
  }) {
  return (
    <Dialog open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange} modal={modal}>
      <DialogContent
        showCloseButton={false}
        className={cn("top-[18%] mt-0 max-h-[calc(82dvh-1rem)] gap-0 overflow-hidden rounded-[14px] p-0 sm:max-w-[560px]", className)}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Command label={title} {...command}>{children}</Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot="command-input-wrapper" className="flex h-12 items-center gap-2.5 border-b border-line px-4">
      <SearchIcon className="size-4 shrink-0 text-ink-3" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "h-full w-full min-w-0 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-3 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        /* cmdk measures the results into --cmdk-list-height, so the list grows and shrinks as you type.
           It leaves out the padding, which is the 0.5rem. */
        "h-[calc(var(--cmdk-list-height)+0.5rem)] max-h-[340px] scroll-py-1 overflow-x-hidden overflow-y-auto p-1 outline-none transition-[height] duration-(--motion-base) ease-plain motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn("py-8 text-center text-ink-2", className)}
      {...props}
    />
  )
}

function CommandGroup({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "overflow-hidden text-ink [&_[cmdk-group-heading]]:wrap-anywhere [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pt-2.5 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:text-[12px] [&_[cmdk-group-heading]]:text-ink-2",
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("-mx-1 my-1 h-px bg-line", className)}
      {...props}
    />
  )
}

function CommandItem({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "relative flex min-h-9 cursor-default items-center gap-2.5 rounded-lg px-2 py-1.5 text-ink outline-none select-none wrap-anywhere *:wrap-break-word data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-45 data-[selected=true]:bg-hover data-[selected=true]:outline-hidden [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-ink-2 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn("ms-auto shrink-0 font-mono text-[11.5px] text-ink-2 [unicode-bidi:plaintext]", className)}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
}
