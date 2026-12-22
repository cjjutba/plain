"use client";

import { Kbd, KbdGroup } from "@/components/ui/kbd";

export default function KbdDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-ink-2">
        Press{" "}
        <KbdGroup className="mx-0.5 align-middle">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>{" "}
        to search
      </p>
      <div className="flex items-center gap-1.5">
        {["Esc", "Tab", "⇧", "↵", "D"].map((k) => (
          <Kbd key={k}>{k}</Kbd>
        ))}
      </div>
    </div>
  );
}
