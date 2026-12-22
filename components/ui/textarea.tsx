import * as React from "react"

import { cn } from "@/lib/utils"
import { fieldClasses } from "@/components/ui/input"

/* It grows with the text. A browser that cannot do that gets the resize handle. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        fieldClasses,
        "flex field-sizing-content min-h-20 resize-y px-3 py-2 leading-relaxed supports-[field-sizing:content]:resize-none",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
