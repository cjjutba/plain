"use client"

import { useState } from "react"

import { BracesIcon } from "@/components/icons/braces"
import { FileCodeIcon } from "@/components/icons/file-code"
import { FileTextIcon } from "@/components/icons/file-text"
import { FolderIcon } from "@/components/icons/folder"
import { FolderOpenIcon } from "@/components/icons/folder-open"
import { Button } from "@/components/ui/button"
import { TreeView, type TreeNode } from "@/components/ui/tree-view"

export function OpenFile() {
  const [expanded, setExpanded] = useState(["src"])
  const folder = (id: string) => (expanded.includes(id) ? <FolderOpenIcon /> : <FolderIcon />)
  const files: TreeNode[] = [
    {
      id: "src",
      label: "src",
      icon: folder("src"),
      children: [
        { id: "src/index.ts", label: "index.ts", icon: <FileCodeIcon /> },
        { id: "src/router.ts", label: "router.ts", icon: <FileCodeIcon /> },
      ],
    },
    {
      id: "tests",
      label: "tests",
      icon: folder("tests"),
      children: [{ id: "tests/router.test.ts", label: "router.test.ts", icon: <FileCodeIcon /> }],
    },
    { id: "package.json", label: "package.json", icon: <BracesIcon /> },
    { id: "README.md", label: "README.md", icon: <FileTextIcon /> },
  ]
  const [open, setOpen] = useState("src/router.ts")

  return (
    <div className="flex w-full max-w-lg items-start gap-4">
      <TreeView
        aria-label="Project files"
        items={files}
        expanded={expanded}
        onExpandedChange={setExpanded}
        selected={open}
        onSelectedChange={setOpen}
        className="w-52 shrink-0 rounded-xl border border-line bg-surface p-1.5 shadow-card"
      />
      <p className="pt-2 text-[13px] text-ink-2">
        Editing <span className="font-mono text-ink">{open}</span>
      </p>
    </div>
  )
}

export function ExpandAll() {
  const topics: TreeNode[] = [
    {
      id: "start",
      label: "Getting started",
      children: [
        { id: "start/install", label: "Install the CLI" },
        { id: "start/project", label: "Create your first project" },
      ],
    },
    {
      id: "billing",
      label: "Billing",
      children: [
        { id: "billing/invoices", label: "Download an invoice" },
        { id: "billing/plans", label: "Change your plan" },
        { id: "billing/refunds", label: "Ask for a refund" },
      ],
    },
    {
      id: "team",
      label: "Team",
      children: [
        { id: "team/invite", label: "Invite people" },
        {
          id: "team/roles",
          label: "Roles",
          children: [
            { id: "team/roles/admin", label: "Admin" },
            { id: "team/roles/member", label: "Member" },
          ],
        },
      ],
    },
  ]
  const branches = ["start", "billing", "team", "team/roles"]
  const [expanded, setExpanded] = useState(["billing"])
  const [topic, setTopic] = useState("billing/invoices")

  return (
    <div className="grid w-full max-w-xs gap-3">
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => setExpanded(branches)}>
          Expand all
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setExpanded([])}>
          Collapse all
        </Button>
      </div>
      <TreeView
        aria-label="Help topics"
        items={topics}
        expanded={expanded}
        onExpandedChange={setExpanded}
        selected={topic}
        onSelectedChange={setTopic}
        className="rounded-xl border border-line bg-surface p-1.5 shadow-card"
      />
    </div>
  )
}
