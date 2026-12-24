"use client";

import { CALENDARS, EVENTS, LISTS, ME, NOW, PEOPLE, TODOS, ZONES } from "@/components/docs/samples/pastel-calendar-screen";
import { CalendarIcon } from "@/components/icons/calendar";
import { FileTextIcon } from "@/components/icons/file-text";
import { PastelCalendarScreen, type PastelCalendarScreenProps } from "@/components/screens/pastel-calendar-screen";
import { toast } from "@/components/ui/toast";

import { Asked, later, useViews } from "./shared";

const VIEWS = [
  { value: "main", label: "Main" },
  { value: "event", label: "An event" },
  { value: "write", label: "In plain words" },
  { value: "todo", label: "A todo" },
  { value: "plan", label: "Plan a todo" },
  { value: "calendars", label: "Calendars" },
  { value: "search", label: "Search" },
  { value: "day", label: "Day" },
  { value: "month", label: "Month" },
  { value: "list", label: "List" },
  { value: "empty", label: "Empty" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Error" },
];

const STARTS: Record<string, PastelCalendarScreenProps> = {
  event: { defaultOpen: "brief-wed" },
  write: { defaultWords: "Lunch with Kofi fri 1pm at Noodle corner" },
  todo: { defaultTodo: "t-update" },
  plan: { defaultSelected: ["t-lamp"], defaultWindow: "schedule" },
  calendars: { defaultWindow: "calendars" },
  search: { defaultWindow: "search" },
  day: { defaultMode: "day", defaultDate: "2026-12-17" },
  month: { defaultMode: "month" },
  list: { defaultMode: "agenda" },
  empty: { events: [], todos: [] },
  loading: { loading: true, events: [], todos: [] },
  error: { error: "The server did not answer. Your events are safe, nothing was lost.", events: [], todos: [] },
};

function Mark() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 text-ink" aria-hidden>
      <rect width="24" height="24" rx="7" fill="currentColor" />
      <path d="M6 15a6 6 0 0 1 12 0z" className="fill-page" />
    </svg>
  );
}

function PastelCalendarScreenDemo() {
  const { view, picked, picker } = useViews(VIEWS, "bottom-right");
  return (
    <>
      <PastelCalendarScreen
        key={`${view}-${picked}`}
        appName="Acme"
        logo={<Mark />}
        me={ME}
        people={PEOPLE}
        events={EVENTS}
        todos={TODOS}
        lists={LISTS}
        calendars={CALENDARS}
        zone="New York"
        zones={ZONES}
        now={NOW}
        pages={[
          { label: "Notes", href: "/notes", icon: <FileTextIcon /> },
          { label: "Calendar", href: "/calendar", icon: <CalendarIcon variant="solid" /> },
        ]}
        currentHref="/calendar"
        settingsHref="/settings"
        onNavigate={(href) => href !== "/calendar" && toast(`This goes to ${href}`)}
        onCreateEvent={() => later(400)}
        onUpdateEvent={async (id) => {
          await later(500);
          /* This one fails on purpose, to show how a change is taken back: move the board review. */
          if (id === "board") return { error: "Only Omar can change the board review." };
        }}
        onDeleteEvent={() => later(400)}
        onCreateTodo={() => later(400)}
        onUpdateTodo={() => later(400)}
        onDeleteTodo={() => later(400)}
        onUpdateCalendar={() => later(300)}
        onCreateList={() => later(400)}
        onMeet={() => toast("This starts a call")}
        onSignOut={() => toast("This signs out")}
        onRetry={() => toast("This loads the calendar again")}
        {...STARTS[view]}
      />
      {picker}
    </>
  );
}

export default function PastelCalendarScreenPreview() {
  return (
    <Asked>
      <PastelCalendarScreenDemo />
    </Asked>
  );
}
