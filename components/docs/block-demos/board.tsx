"use client";

import { Board } from "@/components/blocks/board";
import { toast } from "@/components/ui/toast";

import { later } from "./shared";

export default function BoardPreview() {
  return (
    <main className="flex h-dvh flex-col bg-page">
      <Board onMove={() => later(300)} onOpen={() => toast("Open the card here")} className="min-h-0 flex-1 p-4 sm:p-6" />
    </main>
  );
}
