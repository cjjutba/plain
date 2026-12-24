"use client";

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

type Props = { label: string; shortcut?: string; open: boolean; onOpenChange: (open: boolean) => void };

/**
 * The tooltip of a sun or moon button. look.tsx loads it when the pair is first
 * pointed at or focused. It goes inside the button and covers it, so the button
 * itself stays where it is, with its focus, when this arrives.
 */
export function ModeTip({ label, shortcut, open, onOpenChange }: Props) {
  return (
    <TooltipProvider>
      <Tooltip open={open} onOpenChange={onOpenChange}>
        <TooltipTrigger asChild>
          <span aria-hidden className="absolute inset-0 rounded-[inherit]" />
        </TooltipTrigger>
        {/* It is drawn at the end of the page, but React sends its clicks up to the button. */}
        <TooltipContent shortcut={shortcut} onClick={(e) => e.stopPropagation()}>
          {label}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
