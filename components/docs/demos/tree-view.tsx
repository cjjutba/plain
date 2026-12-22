"use client";

import { FileTextIcon } from "@/components/icons/file-text";
import { FolderIcon } from "@/components/icons/folder";
import { FolderOpenIcon } from "@/components/icons/folder-open";
import { type TreeNode, TreeView } from "@/components/ui/tree-view";

const FILES: TreeNode[] = [
  {
    id: "app",
    label: "app",
    icon: <FolderIcon />,
    children: [
      { id: "app/layout", label: "layout.tsx", icon: <FileTextIcon /> },
      { id: "app/page", label: "page.tsx", icon: <FileTextIcon /> },
    ],
  },
  {
    id: "components",
    label: "components",
    icon: <FolderOpenIcon />,
    children: [
      {
        id: "components/ui",
        label: "ui",
        icon: <FolderOpenIcon />,
        children: [
          { id: "ui/button", label: "button.tsx", icon: <FileTextIcon /> },
          { id: "ui/dialog", label: "dialog.tsx", icon: <FileTextIcon /> },
        ],
      },
    ],
  },
  { id: "package", label: "package.json", icon: <FileTextIcon /> },
];

export default function TreeViewDemo() {
  return (
    <TreeView
      aria-label="Files"
      items={FILES}
      defaultExpanded={["components", "components/ui"]}
      defaultSelected="ui/button"
      className="max-w-[260px] rounded-xl border border-line bg-surface p-1.5 shadow-card"
    />
  );
}
