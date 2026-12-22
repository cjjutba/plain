"use client"

import { useState } from "react"
import { usePanelRef } from "react-resizable-panels"

import { Button } from "@/components/ui/button"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

export function CollapsibleSidebar() {
  const sidebar = usePanelRef()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="grid w-full max-w-md gap-3">
      <Button
        size="sm"
        variant="outline"
        className="justify-self-start"
        onClick={() => (collapsed ? sidebar.current?.expand() : sidebar.current?.collapse())}
      >
        {collapsed ? "Show sidebar" : "Hide sidebar"}
      </Button>
      <div className="h-[200px] overflow-hidden rounded-xl border border-line bg-surface text-[13.5px] text-ink-2 shadow-card">
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel
            panelRef={sidebar}
            defaultSize="32%"
            minSize="20%"
            collapsible
            onResize={() => setCollapsed(sidebar.current?.isCollapsed() ?? false)}
            className="bg-canvas p-3"
          >
            <p className="font-medium text-ink">Projects</p>
            <p className="mt-2">acme-web</p>
            <p>acme-api</p>
            <p>docs</p>
          </ResizablePanel>
          <ResizableHandle aria-label="Resize sidebar" withHandle />
          <ResizablePanel className="p-3">
            <p className="font-medium text-ink">acme-web</p>
            <p className="mt-2">Drag the handle all the way left and the sidebar closes.</p>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}

export function PixelLimits() {
  const files = ["index.ts", "router.ts", "session.ts", "schema.ts"]

  return (
    <div className="h-[180px] w-full max-w-md overflow-hidden rounded-xl border border-line bg-surface text-[13.5px] text-ink-2 shadow-card">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize={160} minSize={120} maxSize={240} className="bg-canvas p-3">
          <p className="font-medium text-ink">Files</p>
          <ul className="mt-2 grid gap-1 font-mono text-[12.5px]">
            {files.map((file) => (
              <li key={file}>{file}</li>
            ))}
          </ul>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize file list" />
        <ResizablePanel minSize={160} className="p-3">
          <p className="font-medium text-ink">router.ts</p>
          <p className="mt-2">The file list stays between 120 and 240 pixels wide.</p>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

export function Inbox() {
  const messages = [
    { from: "Northwind", subject: "Invoice INV-2041 is overdue" },
    { from: "Acme", subject: "Re: renewal terms" },
    { from: "Globex", subject: "Webhook retries" },
  ]

  return (
    <div className="h-[220px] w-full max-w-xl overflow-hidden rounded-xl border border-line bg-surface text-[13.5px] text-ink-2 shadow-card">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="22%" minSize="15%" className="bg-canvas p-3">
          <p className="font-medium text-ink">Inbox</p>
          <p className="mt-2">Starred</p>
          <p>Sent</p>
          <p>Archive</p>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize folders" />
        <ResizablePanel defaultSize="34%" minSize="25%" className="overflow-auto">
          <ul>
            {messages.map((message) => (
              <li key={message.subject} className="border-b border-line px-3 py-2.5">
                <p className="font-medium text-ink">{message.from}</p>
                <p className="truncate">{message.subject}</p>
              </li>
            ))}
          </ul>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize message list" withHandle />
        <ResizablePanel minSize="30%" className="p-3">
          <p className="font-medium text-ink">Invoice INV-2041 is overdue</p>
          <p className="mt-2">Hi, the December invoice for $2,400 is 5 days past due. Can you confirm when it will be paid?</p>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
