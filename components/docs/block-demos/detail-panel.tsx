"use client";

import { useEffect, useState } from "react";

import { type Detail, DetailPanel } from "@/components/blocks/detail-panel";

import { later } from "./shared";

const STATUSES = [
  { value: "todo", label: "To do" },
  { value: "doing", label: "In progress" },
  { value: "done", label: "Done" },
];

const PEOPLE = [
  { value: "maya", label: "Maya Chen" },
  { value: "jonas", label: "Jonas Weber" },
  { value: "priya", label: "Priya Nair" },
];

function issue(id: string, title: string, text: string, status: string, owner: string, due: string): Detail {
  return {
    id,
    title,
    text,
    fields: [
      { id: "status", label: "Status", value: status, options: STATUSES },
      { id: "owner", label: "Owner", value: owner, options: PEOPLE },
      { id: "due", label: "Due", value: due, mono: true },
    ],
  };
}

const ISSUES = [
  issue("PLN-42", "Export fails for accounts with no invoices", "The date range comes back null when the workspace is empty, and the export stops with a 500.", "doing", "maya", "2027-01-08"),
  issue("PLN-41", "Webhook retries stop after the third try", "We promise five in the docs. Either retry five times or fix the page.", "todo", "priya", "2027-01-12"),
  issue("PLN-40", "Seat count lags behind invites", "Accepting an invite does not update the count until the next day.", "done", "jonas", "2026-12-21"),
  issue("PLN-39", "Dark mode flashes on first load", "The page paints light for a moment before the saved mode is read.", "done", "maya", "2026-12-18"),
];

export default function DetailPanelDemo() {
  const [issues, setIssues] = useState(ISSUES);
  /* Open on a wide window only, so a phone starts on the list and not on a sheet. */
  const [openId, setOpenId] = useState<string | null>(null);
  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) queueMicrotask(() => setOpenId("PLN-42"));
  }, []);
  const at = issues.findIndex((i) => i.id === openId);
  return (
    <div className="flex h-dvh bg-page text-[length:var(--fs-ui)]">
      <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6">
        <h1 className="px-2 text-[17px] font-semibold tracking-[-0.015em]">Issues</h1>
        <ul className="mt-4">
          {issues.map((i) => (
            <li key={i.id} className="border-b border-line-soft">
              <button
                type="button"
                aria-current={i.id === openId || undefined}
                onClick={() => setOpenId(i.id)}
                className="flex w-full items-center gap-4 rounded-lg px-2 py-3 text-left outline-none hover:bg-hover focus-visible:bg-hover aria-[current=true]:bg-hover"
              >
                <span className="shrink-0 font-mono text-[12px] text-ink-2">{i.id}</span>
                <span className="min-w-0 flex-1 truncate font-medium">{i.title}</span>
                <span className="shrink-0 text-[13px] text-ink-2 max-sm:hidden">
                  {STATUSES.find((s) => s.value === i.fields[0].value)?.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </main>
      <DetailPanel
        item={issues[at] ?? null}
        onClose={() => setOpenId(null)}
        onPrevious={at > 0 ? () => setOpenId(issues[at - 1].id) : undefined}
        onNext={at < issues.length - 1 ? () => setOpenId(issues[at + 1].id) : undefined}
        onChange={async (itemId, fieldId, value) => {
          await later(300);
          setIssues((all) =>
            all.map((i) => (i.id === itemId ? { ...i, fields: i.fields.map((f) => (f.id === fieldId ? { ...f, value } : f)) } : i))
          );
        }}
      />
    </div>
  );
}
