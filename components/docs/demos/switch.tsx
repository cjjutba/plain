"use client";

import { useId } from "react";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function SwitchDemo() {
  const id = useId();
  const rows = [
    { label: "Email digest", hint: "Every Monday at 9:00", on: true },
    { label: "Mentions", hint: "When someone tags you", on: false },
  ];
  return (
    <div className="w-full max-w-[280px]">
      {rows.map((r, n) => (
        <div key={r.label} className="flex items-center justify-between gap-4 border-b border-line py-3 last:border-b-0">
          <div>
            <Label htmlFor={`${id}-${n}`}>{r.label}</Label>
            <p className="mt-1 text-[12.5px] text-ink-2">{r.hint}</p>
          </div>
          <Switch id={`${id}-${n}`} defaultChecked={r.on} />
        </div>
      ))}
    </div>
  );
}
