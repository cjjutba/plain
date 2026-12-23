"use client";

import { useId } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function CheckboxDemo() {
  const id = useId();
  const rows: { label: string; checked: boolean | "indeterminate"; disabled?: boolean }[] = [
    { label: "Design review", checked: true },
    { label: "Write the changelog", checked: "indeterminate" },
    { label: "Ship to production", checked: false },
    { label: "Archive the branch", checked: false, disabled: true },
  ];
  return (
    <div className="grid gap-3">
      {rows.map((r, n) => (
        <div key={r.label} className="flex items-center gap-2.5">
          <Checkbox id={`${id}-${n}`} defaultChecked={r.checked} disabled={r.disabled} />
          <Label htmlFor={`${id}-${n}`}>{r.label}</Label>
        </div>
      ))}
    </div>
  );
}
