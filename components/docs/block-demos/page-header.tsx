"use client";

import { useState } from "react";

import { IssueTable } from "@/components/blocks/issue-table";
import { PageHeader } from "@/components/blocks/page-header";
import { ArchiveIcon } from "@/components/icons/archive";
import { PlusIcon } from "@/components/icons/plus";
import { ShareIcon } from "@/components/icons/share";
import { TrashIcon } from "@/components/icons/trash";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/toast";

import { ISSUES } from "../samples/work";
import { later, OnPage } from "./shared";

function PageHeaderDemo() {
  const [current, setCurrent] = useState("/issues");
  return (
    <>
      <PageHeader
        title="Website redesign"
        description="New marketing pages and a faster checkout, live by the end of January."
        status={<Badge variant="ok">On track</Badge>}
        back={{ label: "Projects", href: "/projects" }}
        action={{ label: "New issue", icon: <PlusIcon />, onSelect: () => toast("Your main action goes here") }}
        actions={[
          { label: "Share", icon: <ShareIcon />, onSelect: () => toast("Share") },
          { label: "Archive", icon: <ArchiveIcon />, onSelect: () => toast("Archive") },
          { label: "Delete", icon: <TrashIcon />, onSelect: () => toast("Ask first, then delete"), destructive: true },
        ]}
        tabs={[
          { label: "Overview", href: "/overview" },
          { label: "Issues", href: "/issues", count: 12 },
          { label: "Files", href: "/files", count: 4 },
          { label: "Activity", href: "/activity" },
          { label: "Settings", href: "/settings" },
        ]}
        current={current}
        onNavigate={(href) => href !== "/projects" && setCurrent(href)}
      />
      {/* The rest of the page, so the header is seen where it belongs. */}
      <div className="mt-6">
        {current === "/issues" ? (
          <IssueTable defaultIssues={ISSUES} onUpdate={() => later(300)} onDelete={() => later(300)} onRestore={() => later(300)} />
        ) : (
          <p className="py-24 text-center text-ink-2">The rest of your page goes here.</p>
        )}
      </div>
    </>
  );
}

export default function PageHeaderPreview() {
  return (
    <OnPage className="max-w-[1040px]">
      <PageHeaderDemo />
    </OnPage>
  );
}
