"use client";

import { IssueTable } from "@/components/blocks/issue-table";

import { ISSUES } from "../samples/work";
import { later, OnPage } from "./shared";

export default function IssueTablePreview() {
  return (
    <OnPage className="max-w-[1040px]">
      <IssueTable defaultIssues={ISSUES} onUpdate={() => later(300)} onDelete={() => later(300)} onRestore={() => later(300)} />
    </OnPage>
  );
}
