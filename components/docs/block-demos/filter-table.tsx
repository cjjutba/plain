"use client";

import { FilterTable } from "@/components/blocks/filter-table";

import { ISSUES } from "../samples/work";
import { later, OnPage } from "./shared";

export default function FilterTablePreview() {
  return (
    <OnPage className="max-w-[1040px]">
      <FilterTable defaultIssues={ISSUES} onUpdate={() => later(300)} onDelete={() => later(300)} onRestore={() => later(300)} />
    </OnPage>
  );
}
