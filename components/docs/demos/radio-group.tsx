"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const PLANS = [
  ["starter", "Starter", "3 projects, 1 seat"],
  ["team", "Team", "Unlimited projects, 10 seats"],
  ["business", "Business", "SSO and audit log"],
];

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="team" aria-label="Plan" className="w-full max-w-[280px] gap-3.5">
      {PLANS.map(([value, title, text]) => (
        <div key={value} className="flex items-start gap-3">
          <RadioGroupItem value={value} id={`plan-${value}`} className="mt-0.5" />
          <div className="grid gap-1">
            <Label htmlFor={`plan-${value}`}>{title}</Label>
            <p className="text-[13px] text-ink-2">{text}</p>
          </div>
        </div>
      ))}
    </RadioGroup>
  );
}
