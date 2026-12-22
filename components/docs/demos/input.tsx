"use client";

import { useId } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function InputDemo() {
  const id = useId();
  return (
    <div className="grid w-full max-w-[280px] gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor={`${id}-name`}>Project name</Label>
        <Input id={`${id}-name`} defaultValue="Website redesign" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor={`${id}-mail`}>Billing email</Label>
        <Input id={`${id}-mail`} type="email" defaultValue="billing@acme" aria-invalid aria-describedby={`${id}-err`} />
        <p id={`${id}-err`} className="text-[12.5px] text-danger-ink">
          Enter a full email address.
        </p>
      </div>
    </div>
  );
}
