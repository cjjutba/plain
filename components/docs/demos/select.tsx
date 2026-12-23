"use client";

import { CircleCheckIcon } from "@/components/icons/circle-check";
import { CircleDashedIcon } from "@/components/icons/circle-dashed";
import { CircleDotIcon } from "@/components/icons/circle-dot";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SelectDemo() {
  return (
    <div className="grid w-full max-w-[240px] gap-1.5">
      <Label>Status</Label>
      <Select defaultValue="progress">
        <SelectTrigger className="w-full" aria-label="Status">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="backlog">
            <CircleDashedIcon className="text-ink-3!" />
            Backlog
          </SelectItem>
          <SelectItem value="progress">
            <CircleDotIcon className="text-warn-ink!" />
            In progress
          </SelectItem>
          <SelectItem value="done">
            <CircleCheckIcon className="text-ok-ink!" />
            Done
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
