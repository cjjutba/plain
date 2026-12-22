"use client";

import { LinkIcon } from "@/components/icons/link";
import { PencilIcon } from "@/components/icons/pencil";
import { StarIcon } from "@/components/icons/star";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function TooltipDemo() {
  return (
    <div className="flex gap-1.5">
      {[
        { icon: <PencilIcon />, label: "Edit", key: "E" },
        { icon: <StarIcon />, label: "Star issue", key: "S" },
        { icon: <LinkIcon />, label: "Copy link", key: "⌘L" },
      ].map((t) => (
        <Tooltip key={t.label}>
          <TooltipTrigger asChild>
            <Button variant="secondary" size="icon" aria-label={t.label}>
              {t.icon}
            </Button>
          </TooltipTrigger>
          <TooltipContent shortcut={t.key}>{t.label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
