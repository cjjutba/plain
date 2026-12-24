"use client";

import * as Sample from "@/components/docs/samples/meadow-home-screen";
import { MeadowHomeScreen, type MeadowHomeScreenProps } from "@/components/screens/meadow-home-screen";
import { toast } from "@/components/ui/toast";

import { Asked, later, useViews, useWide } from "./shared";

const VIEWS = [
  { value: "main", label: "Home" },
  { value: "jump", label: "Jump" },
  { value: "project", label: "A project" },
  { value: "todos", label: "Work lists" },
  { value: "todo", label: "A to-do" },
  { value: "message", label: "A message" },
  { value: "progress", label: "Progress" },
  { value: "new", label: "New project" },
  { value: "schedule", label: "Schedule" },
  { value: "chat", label: "Chat" },
  { value: "tasks", label: "My tasks" },
  { value: "events", label: "My events" },
  { value: "news", label: "News" },
  { value: "nothing", label: "Nothing found" },
  { value: "empty", label: "First day" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Error" },
];

/** Somebody who starts today: no projects, nothing written, nothing to do. */
const EMPTY: Partial<MeadowHomeScreenProps> = {
  defaultProjects: [],
  defaultLists: [],
  defaultTodos: [],
  defaultMessages: [],
  defaultComments: [],
  defaultCheers: [],
  defaultEvents: [],
  defaultCurves: [],
  defaultProgress: [],
  defaultNews: [],
  defaultTalks: [],
  defaultBookmarks: [],
  defaultNotes: "",
  activity: [],
  files: [],
  columns: [],
  questions: [],
};

/** What each view starts with. */
const STARTS: Record<string, Partial<MeadowHomeScreenProps>> = {
  jump: { defaultOpen: "jump" },
  project: { defaultPlace: { page: "project", id: "harbour" } },
  todos: { defaultPlace: { page: "todos", id: "harbour" } },
  todo: { defaultPlace: { page: "todo", id: "levels" } },
  message: { defaultPlace: { page: "message", id: "ship-news" } },
  progress: { defaultPlace: { page: "project", id: "harbour" }, defaultOpen: "progress" },
  new: { defaultOpen: "new-project" },
  schedule: { defaultPlace: { page: "schedule", id: "harbour" } },
  chat: { defaultPlace: { page: "chat", id: "harbour" } },
  tasks: { defaultMine: "tasks" },
  events: { defaultMine: "events" },
  news: { defaultOpen: "news" },
  nothing: { defaultOpen: "jump", defaultSearch: "trampoline" },
  empty: EMPTY,
  loading: { ...EMPTY, loading: true },
  error: { ...EMPTY, error: "The server did not answer. Nothing is lost, your work is safe." },
};

/** The mark of the demo: a plain half circle over a line. */
const mark = (
  <svg viewBox="0 0 16 16" className="size-5" fill="currentColor" aria-hidden="true">
    <path d="M2 8.5a6 6 0 0 1 12 0Z" />
    <rect x="2" y="10.5" width="12" height="2.5" rx="1.25" />
  </svg>
);

const saved = () => later();

function MeadowHomeScreenDemo() {
  /* The bar at the bottom is full, on a phone and on a wide window. */
  const wide = useWide();
  const { view, picked, picker } = useViews(VIEWS, wide === false ? "above-bar" : "top-right");
  return (
    <>
      <MeadowHomeScreen
        key={picked}
        me={Sample.ME}
        people={Sample.PEOPLE}
        defaultProjects={Sample.PROJECTS}
        defaultLists={Sample.LISTS}
        defaultTodos={Sample.TODOS}
        defaultMessages={Sample.MESSAGES}
        defaultComments={Sample.COMMENTS}
        defaultCheers={Sample.CHEERS}
        defaultEvents={Sample.EVENTS}
        defaultCurves={Sample.CURVES}
        defaultProgress={Sample.PROGRESS}
        defaultNews={Sample.NEWS}
        defaultTalks={Sample.TALKS}
        defaultBookmarks={Sample.BOOKMARKS}
        defaultNotes={Sample.NOTES}
        activity={Sample.ACTIVITY}
        files={Sample.FILES}
        columns={Sample.COLUMNS}
        questions={Sample.QUESTIONS}
        now={Sample.NOW}
        timeZone={Sample.ZONE}
        company="Acme"
        appName="Plain"
        logo={mark}
        inviteHref="/invite"
        toolHref={(project, tool) => `/${project}/${tool}`}
        links={[
          { label: "Your profile", href: "/profile" },
          { label: "Settings", href: "/settings" },
        ]}
        onNavigate={(href) => toast(`Your app opens ${href} here`)}
        onRetry={() => toast("Your app loads the projects again here")}
        onCreateProject={saved}
        onUpdateProject={saved}
        onOrderProjects={saved}
        onCreateList={saved}
        onUpdateList={saved}
        onCreateTodo={saved}
        onUpdateTodo={async (id, values) => {
          await later();
          /* Fails on purpose: ticking off the permit form goes back and says why. */
          if (id === Sample.STUCK && values.done) return { error: "The permit is not in yet. The council has to stamp it first." };
        }}
        onDeleteTodo={saved}
        onOrderTodos={saved}
        onCreateMessage={saved}
        onUpdateMessage={saved}
        onComment={saved}
        onUpdateComment={saved}
        onDeleteComment={saved}
        onCheer={saved}
        onDeleteCheer={saved}
        onCreateEvent={saved}
        onMoveCurve={saved}
        onProgress={saved}
        onReadNews={saved}
        onReadTalk={saved}
        onCreateTalk={saved}
        onBookmark={saved}
        onSaveNotes={saved}
        onTintChange={() => {}}
        {...STARTS[view]}
      />
      {picker}
    </>
  );
}

export default function MeadowHomeScreenPreview() {
  return (
    <Asked>
      <MeadowHomeScreenDemo />
    </Asked>
  );
}
