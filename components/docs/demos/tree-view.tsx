"use client";

import { useState } from "react";

import { FileTextIcon } from "@/components/icons/file-text";
import { FolderIcon } from "@/components/icons/folder";
import { FolderOpenIcon } from "@/components/icons/folder-open";
import { type TreeNode, TreeView } from "@/components/ui/tree-view";

const files = (expanded: string[]): TreeNode[] => {
  const folder = (id: string) => (expanded.includes(id) ? <FolderOpenIcon /> : <FolderIcon />);
  return [
    {
      id: "app",
      label: "app",
      icon: folder("app"),
      children: [
        { id: "app/layout", label: "layout.tsx", icon: <FileTextIcon /> },
        { id: "app/page", label: "page.tsx", icon: <FileTextIcon /> },
      ],
    },
    {
      id: "components",
      label: "components",
      icon: folder("components"),
      children: [
        {
          id: "components/ui",
          label: "ui",
          icon: folder("components/ui"),
          children: [
            { id: "ui/button", label: "button.tsx", icon: <FileTextIcon /> },
            { id: "ui/dialog", label: "dialog.tsx", icon: <FileTextIcon /> },
          ],
        },
      ],
    },
    { id: "package", label: "package.json", icon: <FileTextIcon /> },
  ];
};

export default function TreeViewDemo() {
  const [expanded, setExpanded] = useState(["components", "components/ui"]);
  return (
    <TreeView
      aria-label="Files"
      items={files(expanded)}
      expanded={expanded}
      onExpandedChange={setExpanded}
      defaultSelected="ui/button"
      className="max-w-[260px] rounded-xl border border-line bg-surface p-1.5 shadow-card"
    />
  );
}
