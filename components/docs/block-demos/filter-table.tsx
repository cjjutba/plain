"use client";

import { FilterTable } from "@/components/blocks/filter-table";

import { OnPage } from "./shared";

export default function FilterTablePreview() {
  return (
    <OnPage className="max-w-[1040px]">
      <FilterTable />
    </OnPage>
  );
}
