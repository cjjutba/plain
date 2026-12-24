"use client";

import { BOARDS, EVENT_INFO, EVENTS, ME, NOTES, NOW, PEOPLE, PROPERTIES, REPORTS, USERS } from "@/components/docs/samples/violet-analytics-screen";
import { VioletAnalyticsScreen, type VioletAnalyticsScreenProps } from "@/components/screens/violet-analytics-screen";
import { toast } from "@/components/ui/toast";

import { Asked, later, useViews, useWide } from "./shared";

const VIEWS = [
  { value: "main", label: "Report" },
  { value: "compare", label: "Compare" },
  { value: "chart-menu", label: "Chart types" },
  { value: "metric", label: "Pick an event" },
  { value: "funnel", label: "Funnel" },
  { value: "retention", label: "Retention" },
  { value: "stacked", label: "Stacked by month" },
  { value: "bars", label: "Bars" },
  { value: "board", label: "Board" },
  { value: "home", label: "Home" },
  { value: "events", label: "Events" },
  { value: "empty", label: "Empty" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Error" },
];

/** What each view starts with. */
const STARTS: Record<string, Partial<VioletAnalyticsScreenProps>> = {
  compare: { defaultPage: { at: "report", id: "active" } },
  "chart-menu": { defaultOpen: "chart-menu" },
  metric: { defaultOpen: "metric" },
  funnel: { defaultPage: { at: "report", id: "paid" } },
  retention: { defaultPage: { at: "report", id: "return" } },
  stacked: { defaultPage: { at: "report", id: "revenue" } },
  bars: { defaultPage: { at: "report", id: "repairs" } },
  board: { defaultPage: { at: "board", id: "core" } },
  home: { defaultPage: { at: "home" } },
  events: { defaultPage: { at: "events" } },
  empty: { events: [], users: [], eventInfo: [], properties: [], defaultReports: [], defaultBoards: [], defaultNotes: [], defaultPage: { at: "home" } },
  loading: { loading: true },
  error: { error: "The server did not answer. Your reports are safe.", defaultPage: { at: "home" } },
};

/** The mark of the demo: a plain ring with a dot in it. */
const mark = (
  <svg viewBox="0 0 16 16" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="8" cy="8" r="5.5" />
    <circle cx="8" cy="8" r="1.75" fill="currentColor" stroke="none" />
  </svg>
);

function VioletAnalyticsScreenDemo() {
  const wide = useWide();
  const { view, picked, picker } = useViews(VIEWS, wide === false ? "above-bar" : "bottom-right");
  return (
    <>
      <VioletAnalyticsScreen
        key={picked}
        events={EVENTS}
        users={USERS}
        eventInfo={EVENT_INFO}
        properties={PROPERTIES}
        groups={[{ property: "Workshop", label: "Workshops" }]}
        defaultReports={REPORTS}
        defaultBoards={BOARDS}
        defaultNotes={NOTES}
        people={PEOPLE}
        me={ME}
        now={NOW}
        project="Acme"
        projectNote="Sample data"
        appName="Plain"
        logo={mark}
        upgradeHref="/plans"
        setupHref="/setup"
        defaultPage={{ at: "report", id: "growth" }}
        linkTo={(page) => `/view/violet-analytics-screen?view=${"id" in page ? page.id : page.at}`}
        onNavigate={(href) => toast(`Your app opens ${href} here`)}
        onSignOut={() => toast("Sign the person out here")}
        onRetry={() => toast("Load the numbers again here")}
        onCreateReport={() => later(600)}
        onUpdateReport={async (id) => {
          await later(600);
          /* Saving "Bookings by repair" fails on purpose, to show that your changes stay on screen. */
          if (id === "repairs") return { error: "Ines has this report locked." };
        }}
        onDeleteReport={() => later(400)}
        onCreateBoard={() => later(600)}
        onUpdateBoard={() => later(400)}
        onDeleteBoard={() => later(400)}
        onCreateNote={() => later(500)}
        onUpdateNote={() => later(500)}
        onDeleteNote={() => later(400)}
        {...STARTS[view]}
      />
      {picker}
    </>
  );
}

export default function VioletAnalyticsScreenPreview() {
  return (
    <Asked>
      <VioletAnalyticsScreenDemo />
    </Asked>
  );
}
