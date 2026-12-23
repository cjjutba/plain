"use client";

import { useId } from "react";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function TextareaDemo() {
  const id = useId();
  return (
    <div className="grid w-full max-w-[280px] gap-1.5">
      <Label htmlFor={id}>Description</Label>
      <Textarea id={id} placeholder="What is this project for?" className="min-h-24" />
      <p className="text-[12.5px] text-ink-2">It grows as you type.</p>
    </div>
  );
}
