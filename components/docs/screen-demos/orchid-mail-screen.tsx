"use client";

import { CLEARED, LABELS, ME, NOW, PEOPLE, SNIPPETS, SPLITS, THREADS, ZONE } from "@/components/docs/samples/orchid-mail-screen";
import { OrchidMailScreen, type OrchidMailScreenProps } from "@/components/screens/orchid-mail-screen";
import { toast } from "@/components/ui/toast";

import { Asked, later, useViews, useWide } from "./shared";

const VIEWS = [
  { value: "main", label: "Inbox" },
  { value: "open", label: "Conversation" },
  { value: "reply", label: "Answer" },
  { value: "command", label: "Commands" },
  { value: "remind", label: "Remind me" },
  { value: "selected", label: "Several selected" },
  { value: "compose", label: "New message" },
  { value: "search", label: "Search" },
  { value: "folders", label: "Folders" },
  { value: "shortcuts", label: "Shortcuts" },
  { value: "zero", label: "Inbox zero" },
  { value: "empty", label: "Empty" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Error" },
];

/** What each view starts with. */
const STARTS: Record<string, Partial<OrchidMailScreenProps>> = {
  open: { defaultOpenId: "tower" },
  reply: { defaultOpenId: "tower", defaultOpen: "reply", defaultSettings: { hints: true } },
  command: { defaultOpen: "command" },
  remind: { defaultOpen: "remind" },
  selected: { defaultSelected: ["ladder", "yard", "larch"], defaultSettings: { hints: true } },
  compose: { defaultOpen: "compose" },
  search: { defaultSearch: "slide" },
  folders: { defaultOpen: "menu" },
  shortcuts: { defaultOpen: "shortcuts" },
  /* Late enough in the day for the sun to go down. */
  zero: { defaultThreads: CLEARED, now: "2026-12-23T16:52:00-05:00" },
  empty: { defaultThreads: [] },
  loading: { defaultThreads: [], loading: true },
  error: { defaultThreads: [], error: "The server did not answer. Your mail is safe." },
};

/** The mark of the demo: a plain ring with a dot in it. */
const mark = (
  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="8" cy="8" r="5.5" />
    <circle cx="8" cy="8" r="1.75" fill="currentColor" stroke="none" />
  </svg>
);

function OrchidMailScreenDemo() {
  const wide = useWide();
  const { view, picked, picker } = useViews(VIEWS, wide === false ? "above-bar" : "top");
  return (
    <>
      <OrchidMailScreen
        key={picked}
        me={ME}
        defaultThreads={THREADS}
        people={PEOPLE}
        labels={LABELS}
        splits={SPLITS}
        defaultSplit="important"
        snippets={SNIPPETS}
        now={NOW}
        timeZone={ZONE}
        appName="Plain"
        logo={mark}
        workspace="Acme"
        calendarHref="/calendar"
        onNavigate={(href) => toast(`Your app opens ${href} here`)}
        onInvite={() => toast("Open your invite form here")}
        onRetry={() => toast("Load the mail again here")}
        onUpdate={() => later(500)}
        onCreate={() => later(500)}
        onCreateLabel={() => later(500)}
        onAttach={async (file) => {
          await later();
          return { id: `${file.name}-${file.size}`, name: file.name, size: `${Math.max(1, Math.round(file.size / 1024))} KB` };
        }}
        onSend={async (mail) => {
          await later(600);
          /* A message to Tomas fails on purpose, to show that nothing you wrote is lost. */
          if (mail.to.includes("tomas@lindqvist-timber.example")) return { error: "The mailbox of Tomas is full." };
        }}
        {...STARTS[view]}
      />
      {picker}
    </>
  );
}

export default function OrchidMailScreenPreview() {
  return (
    <Asked>
      <OrchidMailScreenDemo />
    </Asked>
  );
}
