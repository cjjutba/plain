"use client";

import { ApricotTableScreen, type ApricotTableScreenProps } from "@/components/screens/apricot-table-screen";
import { toast } from "@/components/ui/toast";

import { drawFile, NO_PIECES, NOTES, PEOPLE, TABLES, TODAY } from "../samples/apricot-table-screen";
import { Asked, later, useViews } from "./shared";

const VIEWS = [
  { value: "main", label: "Every piece" },
  { value: "record", label: "An open record" },
  { value: "cells", label: "Selected cells" },
  { value: "column", label: "Making a field" },
  { value: "filter", label: "Filtered and sorted" },
  { value: "grouped", label: "Grouped by stage" },
  { value: "kanban", label: "Kanban" },
  { value: "gallery", label: "Gallery" },
  { value: "orders", label: "420 orders" },
  { value: "find", label: "Find in the view" },
  { value: "empty", label: "Nothing yet" },
  { value: "start", label: "A new workbook" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Did not load" },
];

const STARTS: Record<string, Partial<ApricotTableScreenProps>> = {
  record: { defaultRecord: "piece-1" },
  cells: { defaultCells: { from: { record: "piece-2", field: "started" }, to: { record: "piece-7", field: "stock" } } },
  column: { defaultPanel: "addField" },
  filter: { defaultView: "restock", defaultPanel: "filter" },
  grouped: { defaultView: "stages" },
  kanban: { defaultView: "board" },
  gallery: { defaultView: "cards" },
  orders: { defaultTable: "orders" },
  find: { defaultPanel: "find" },
  empty: { tables: NO_PIECES },
  start: { tables: [] },
  loading: { loading: true },
  error: { error: "The studio's data did not answer in time. Your changes are safe." },
};

const go = (href: string) => toast(href === "#" ? "That page is part of your app" : `Your app opens ${href} here`, { id: "apricot-demo" });

function ApricotTableScreenDemo() {
  const { view, picked, picker } = useViews(VIEWS, "bottom");
  return (
    <>
      <ApricotTableScreen
        key={picked}
        tables={TABLES}
        people={PEOPLE}
        me="jo"
        workbookName="Acme Ceramics Winter Collection"
        today={TODAY}
        sections={[
          { label: "Data", href: "#", current: true },
          { label: "Rules", href: "/rules" },
          { label: "Pages", href: "/pages" },
          { label: "Forms", href: "/forms" },
        ]}
        plan={{ label: "Trial: 12 days left", href: "/plans" }}
        launch={{ label: "Open the app", href: "/apps/studio" }}
        accountLinks={[
          { label: "Account", href: "/settings" },
          { label: "Plans and billing", href: "/plans" },
        ]}
        notes={NOTES}
        renderFile={drawFile}
        hrefFor={({ table, view, record }) => `/workbooks/ceramics/${table}/${view}${record ? `/${record}` : ""}`}
        onNavigate={go}
        onRetry={() => toast("Your app loads the workbook again here", { id: "apricot-demo" })}
        onUpdateRecords={async () => {
          await later();
        }}
        onCreateRecords={async () => {
          await later();
        }}
        onDeleteRecords={() => later()}
        onMoveRecords={() => later()}
        onFieldsChange={() => later()}
        onViewsChange={() => later(300)}
        onCreateTable={() => later()}
        onRenameTable={() => later()}
        onDeleteTable={() => later()}
        /* Renaming the workbook fails on purpose, to show a save that goes back. */
        onRenameWorkbook={async () => {
          await later();
          return { error: "Only the owner can rename this workbook." };
        }}
        onComment={async () => {
          await later();
        }}
        onDeleteComment={() => later()}
        onAttach={async (files) => {
          await later();
          return files.map((file, n) => ({ id: `${file.name}-${file.lastModified}-${n}`, name: file.name, type: file.type, url: URL.createObjectURL(file) }));
        }}
        onInvite={() => later()}
        onReadNotes={() => later()}
        onSignOut={() => toast("You would be signed out now", { id: "apricot-demo" })}
        {...STARTS[view]}
      />
      {picker}
    </>
  );
}

export default function ApricotTableScreenPreview() {
  return (
    <Asked>
      <ApricotTableScreenDemo />
    </Asked>
  );
}
