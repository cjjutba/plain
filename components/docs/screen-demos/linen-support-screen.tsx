"use client";

import { answer, ATTRIBUTES, CONVERSATIONS, CUSTOMERS, MACROS, ME, NOW, PEOPLE, TAGS, TEAMS, VIEWS as SAVED_VIEWS, ZONE } from "@/components/docs/samples/linen-support-screen";
import { BookOpenIcon } from "@/components/icons/book-open";
import { InboxIcon } from "@/components/icons/inbox";
import { LineChartIcon } from "@/components/icons/line-chart";
import { MegaphoneIcon } from "@/components/icons/megaphone";
import { SparklesIcon } from "@/components/icons/sparkles";
import { UsersIcon } from "@/components/icons/users";
import { LinenSupportScreen, type LinenSupportScreenProps } from "@/components/screens/linen-support-screen";
import { toast } from "@/components/ui/toast";

import { Asked, later, useViews, useWide } from "./shared";

const VIEWS = [
  { value: "main", label: "Inbox" },
  { value: "note", label: "Note for the team" },
  { value: "macros", label: "Ready answers" },
  { value: "send", label: "Send and more" },
  { value: "commands", label: "Commands" },
  { value: "assistant", label: "Assistant" },
  { value: "selected", label: "Several ticked" },
  { value: "table", label: "Table" },
  { value: "search", label: "Search" },
  { value: "dashboard", label: "Dashboard" },
  { value: "new", label: "New conversation" },
  { value: "empty", label: "Empty" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Error" },
];

/** What each view starts with. */
const STARTS: Record<string, Partial<LinenSupportScreenProps>> = {
  note: { defaultOpenId: "ines-pump", defaultOpen: "note", defaultDraft: "@Wanjiru Kamau she planted the basil on day one. Is that a problem for the roots?" },
  macros: { defaultOpenId: "ines-pump", defaultOpen: "macros" },
  send: { defaultOpenId: "ines-pump", defaultOpen: "send-menu", defaultDraft: "Glad it runs! Planting early is fine, the day of waiting only lets the soil settle. Enjoy the basil 🌿" },
  commands: { defaultOpenId: "ines-pump", defaultOpen: "commands" },
  assistant: { defaultOpenId: "ines-pump", defaultTab: "assistant", defaultQuestion: "What happened so far?" },
  selected: { defaultSelected: ["haruto-lamp", "samuel-late", "noor-pause"] },
  table: { defaultLayout: "table", defaultOpenId: null },
  search: { defaultPage: "search", defaultSearch: "pump" },
  dashboard: { defaultPage: "dashboard" },
  new: { defaultPage: "new" },
  empty: { defaultConversations: [] },
  loading: { defaultConversations: [], loading: true },
  error: { defaultConversations: [], error: "The server did not answer. Nothing is lost." },
};

/** The mark of the demo: a plain half circle over a line. */
const mark = (
  <svg viewBox="0 0 16 16" className="size-5" fill="currentColor" aria-hidden="true">
    <path d="M2 8.5a6 6 0 0 1 12 0Z" />
    <rect x="2" y="10.5" width="12" height="2.5" rx="1.25" />
  </svg>
);

const APPS = [
  { label: "Assistant", href: "/assistant", icon: <SparklesIcon variant="solid" /> },
  { label: "Inbox", here: true, icon: <InboxIcon variant="solid" /> },
  { label: "Articles", href: "/articles", icon: <BookOpenIcon variant="solid" /> },
  { label: "Reports", href: "/reports", icon: <LineChartIcon /> },
  { label: "Messages", href: "/messages", icon: <MegaphoneIcon variant="solid" /> },
  { label: "Customers", href: "/customers", icon: <UsersIcon variant="solid" /> },
];

function LinenSupportScreenDemo() {
  /* On a phone the write box is at the bottom. On a wide window the details are at the right, and their end is mostly empty. */
  const wide = useWide();
  const { view, picked, picker } = useViews(VIEWS, wide === false ? "above-bar" : "bottom-right");
  return (
    <>
      <LinenSupportScreen
        key={picked}
        me={ME}
        defaultConversations={CONVERSATIONS}
        customers={CUSTOMERS}
        people={PEOPLE}
        teams={TEAMS}
        views={SAVED_VIEWS}
        macros={MACROS}
        tags={TAGS}
        attributes={ATTRIBUTES}
        replying={{ "haruto-lamp": "priya" }}
        now={NOW}
        timeZone={ZONE}
        apps={APPS}
        appName="Plain"
        logo={mark}
        settingsHref="/settings"
        onNavigate={(href) => toast(`Your app opens ${href} here`)}
        onRetry={() => toast("Load the conversations again here")}
        onUpdate={() => later(500)}
        onSend={async (id) => {
          await later(700);
          /* An answer to Mateus fails on purpose, to show that nothing you wrote is lost. */
          if (id === "mateus-voice") return { error: "His number does not take messages." };
        }}
        onCreate={() => later(500)}
        onDeleteNote={() => later(400)}
        onUpdateCustomer={() => later(400)}
        onCreateView={() => later(400)}
        onAwayChange={() => later(300)}
        onAttach={async (file) => {
          await later();
          return { id: `${file.name}-${file.size}`, name: file.name, size: `${Math.max(1, Math.round(file.size / 1024))} KB` };
        }}
        onAsk={async (question, conversation) => {
          await later(1400);
          return answer(question, conversation);
        }}
        {...STARTS[view]}
      />
      {picker}
    </>
  );
}

export default function LinenSupportScreenPreview() {
  return (
    <Asked>
      <LinenSupportScreenDemo />
    </Asked>
  );
}
