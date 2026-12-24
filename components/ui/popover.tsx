"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { PortalHost, usePortalHost } from "@/components/ui/portal-container"

function Popover(props: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger(props: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverAnchor(props: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

function PopoverClose(props: React.ComponentProps<typeof PopoverPrimitive.Close>) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />
}

/** No larger than the space left on the screen. Past that it scrolls. A Combobox list opened inside it is drawn in it, as in a dialog. */
function PopoverContent({
  className,
  align = "center",
  sideOffset = 6,
  collisionPadding = 8,
  children,
  ref,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  const { host, ...content } = usePortalHost(ref, props)

  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn(
          "z-50 max-h-(--radix-popover-content-available-height) w-72 max-w-(--radix-popover-content-available-width) overflow-x-hidden overflow-y-auto origin-(--radix-popover-content-transform-origin) rounded-xl border border-line bg-popover p-4 text-[length:var(--fs-ui)] text-popover-foreground wrap-break-word shadow-(--elev-pop) [--avatar-ring:var(--popover)] outline-none transition-none ease-plain data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:duration-(--motion-base) data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98] data-[state=closed]:duration-(--motion-fast) motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-exit-scale:1]!",
          className
        )}
        {...props}
        {...content}
      >
        <PortalHost value={host}>{children}</PortalHost>
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
}

export { Popover, PopoverAnchor, PopoverClose, PopoverContent, PopoverTrigger }
