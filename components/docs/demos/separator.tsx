"use client";

import { Separator } from "@/components/ui/separator";

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-[300px]">
      <p className="font-medium">Website redesign</p>
      <p className="mt-1 text-ink-2">Due on the 14th.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-3 text-ink-2">
        <span>Updated today</span>
        <Separator orientation="vertical" />
        <span>48 issues</span>
        <Separator orientation="vertical" />
        <span>6 people</span>
      </div>
    </div>
  );
}
