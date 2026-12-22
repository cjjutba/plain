"use client";

import { DatePicker } from "@/components/ui/date-picker";
import { Label } from "@/components/ui/label";

export default function DatePickerDemo() {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor="date-due">Due date</Label>
      <DatePicker id="date-due" defaultValue={new Date(2026, 11, 24)} />
      <p className="text-[13px] text-ink-2">Closes once you pick a day.</p>
    </div>
  );
}
