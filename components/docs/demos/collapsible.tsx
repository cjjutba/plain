"use client";

import { useId } from "react";

import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function CollapsibleDemo() {
  const id = useId();
  return (
    <Collapsible className="w-full max-w-[300px] rounded-xl border border-line bg-surface shadow-card">
      <div className="flex items-center justify-between gap-3 py-2 pr-2 pl-4">
        <p className="font-medium">Advanced</p>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label="Show advanced settings">
            <ChevronsUpDownIcon />
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <div className="grid gap-3 border-t border-line px-4 py-3.5">
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor={`${id}-a`}>Auto-archive after 30 days</Label>
            <Switch id={`${id}-a`} size="sm" defaultChecked />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor={`${id}-b`}>Allow guest comments</Label>
            <Switch id={`${id}-b`} size="sm" />
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
