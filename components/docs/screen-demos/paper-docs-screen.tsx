"use client";

import * as React from "react";

import { PaperDocsScreen, type DocPage, type PaperDocsScreenProps } from "@/components/screens/paper-docs-screen";
import { toast } from "@/components/ui/toast";

import { docPages, ME, MORE_COVERS, NOW, PEOPLE, TEAMS, TEMPLATES } from "../samples/paper-docs-screen";
import { Asked, later, useViews } from "./shared";

const VIEWS = [
  { value: "main", label: "Page" },
  { value: "slash", label: "Block list" },
  { value: "format", label: "Text toolbar" },
  { value: "block-menu", label: "Block menu" },
  { value: "comments", label: "Comments" },
  { value: "database", label: "Database" },
  { value: "share", label: "Share" },
  { value: "page-menu", label: "Page menu" },
  { value: "history", label: "Version history" },
  { value: "search", label: "Search" },
  { value: "new", label: "New page" },
  { value: "empty", label: "No pages yet" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Error" },
];

const PAGES = docPages();
const TALKED = docPages({ comments: true });
const FRESH: DocPage = { id: "fresh", title: "", blocks: [], parent: "fold", space: "workshop", editedAt: NOW, editedBy: ME.id };

const STARTS: Record<string, PaperDocsScreenProps> = {
  slash: { defaultView: "slash" },
  format: { defaultView: "format" },
  "block-menu": { defaultView: "block-menu" },
  comments: { defaultView: "comments", pages: TALKED, unread: ["t-window", "t-paper"] },
  database: { defaultView: "database" },
  share: { defaultView: "share" },
  "page-menu": { defaultView: "page-menu" },
  history: { defaultView: "history" },
  search: { defaultView: "search" },
  new: { pages: [...PAGES, FRESH], defaultPage: "fresh", viewers: [] },
  empty: { pages: [], teams: [], recent: [], unread: [], viewers: [] },
  loading: { pages: [], loading: true },
  error: { pages: [], error: "The server did not answer. Nothing you wrote is lost." },
};

function Mark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 text-ink" aria-hidden>
      <rect width="24" height="24" rx="6" fill="currentColor" />
      <path d="M7 17V7h6l4 4v6z" className="fill-(--page)" />
    </svg>
  );
}

/** The tools are at the bottom on a phone, so the menu of this demo goes to the top. */
function usePhone() {
  return React.useSyncExternalStore(
    (listener) => {
      const query = window.matchMedia("(max-width: 639px)");
      query.addEventListener("change", listener);
      return () => query.removeEventListener("change", listener);
    },
    () => window.matchMedia("(max-width: 639px)").matches,
    () => false
  );
}

function PaperDocsScreenDemo() {
  const [open, setOpen] = React.useState("fold");
  const phone = usePhone();
  const { view, picked, picker } = useViews(VIEWS, phone ? "above-bar" : "bottom-right");
  return (
    <>
      <PaperDocsScreen
        key={`${view}-${picked}`}
        appName="Plain"
        logo={<Mark />}
        workspace={{ name: "Acme" }}
        me={ME}
        people={PEOPLE}
        teams={TEAMS}
        pages={PAGES}
        templates={TEMPLATES}
        covers={MORE_COVERS}
        recent={["fold", "window", "steps", "fair"]}
        unread={["t-window"]}
        viewers={open === "fold" ? ["amara", "kenji"] : []}
        onPageOpen={setOpen}
        now={NOW}
        defaultPage="fold"
        onPageChange={async (id, change) => {
          await later(500);
          /* This one fails on purpose, to show that words are kept and other changes are taken back: the price list. */
          if (id === "prices" && ("blocks" in change || "favorite" in change || "trashed" in change)) return { error: "Only Amara can change the price list." };
        }}
        onPageCreate={() => later(400)}
        onPageMove={() => later(400)}
        onPageDelete={() => later(400)}
        onInvite={() => later(700)}
        onRead={() => {}}
        onSettings={() => toast("This opens your settings")}
        onSignOut={() => toast("This signs you out")}
        onNavigate={(href) => toast(`This goes to ${href}`)}
        onRetry={() => toast("This loads the pages again")}
        {...STARTS[view]}
      />
      {picker}
    </>
  );
}

export default function PaperDocsScreenPreview() {
  return (
    <Asked>
      <PaperDocsScreenDemo />
    </Asked>
  );
}
