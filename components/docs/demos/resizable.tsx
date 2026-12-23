"use client";

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

export default function ResizableDemo() {
  return (
    <div className="h-[220px] w-full max-w-[420px] overflow-hidden rounded-xl border border-line bg-surface text-[13.5px] text-ink-2 shadow-card">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="32%" minSize="20%" className="grid place-items-center bg-canvas">
          Sidebar
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize sidebar" />
        <ResizablePanel>
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize="62%" minSize="25%" className="grid place-items-center">
              Editor
            </ResizablePanel>
            <ResizableHandle aria-label="Resize terminal" />
            <ResizablePanel minSize="20%" className="grid place-items-center">
              Terminal
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
