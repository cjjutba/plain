import { BellIcon } from "@/components/icons/bell";
import { BookOpenIcon } from "@/components/icons/book-open";
import { CircleDotIcon } from "@/components/icons/circle-dot";
import { CodeIcon } from "@/components/icons/code";
import { GitPullRequestIcon } from "@/components/icons/git-pull-request";
import { HomeIcon } from "@/components/icons/home";
import { InboxIcon } from "@/components/icons/inbox";
import { LineChartIcon } from "@/components/icons/line-chart";
import { MessageIcon } from "@/components/icons/message";
import { PlayIcon } from "@/components/icons/play";
import { SettingsIcon } from "@/components/icons/settings";
import { ShieldIcon } from "@/components/icons/shield";
import { StarIcon } from "@/components/icons/star";
import { TableIcon } from "@/components/icons/table";
import { UserIcon } from "@/components/icons/user";
import type {
  ThreadComment,
  ThreadEvent,
  ThreadIssue,
  ThreadLabel,
  ThreadLink,
  ThreadMilestone,
  ThreadPerson,
  ThreadProject,
  ThreadPull,
  ThreadReply,
  ThreadType,
} from "@/components/screens/thread-issue-screen";

/*
 * Pressroom is a small server that Acme gives away. A shop puts it on an old
 * computer, and every till can print to the label printer. These are its issues
 * two days before Christmas, when shops print the most.
 */
export const NOW = "2026-12-23T10:24:00Z";

/** A small drawn face: a head, some hair and the shoulders. */
function Drawn({ back, skin, hair, coat, long, glasses }: { back: string; skin: string; hair: string; coat: string; long?: boolean; glasses?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden>
      <rect width="32" height="32" fill={back} />
      {long && <path d="M8.5 24V13.5a7.5 7.5 0 0 1 15 0V24Z" fill={hair} />}
      <path d="M4.5 32a11.5 9.5 0 0 1 23 0Z" fill={coat} />
      <path d="M13.4 19h5.2v4.6a2.6 2.6 0 0 1-5.2 0Z" fill={skin} />
      <ellipse cx="16" cy="15.2" rx="5.7" ry="6.6" fill={skin} />
      <path d="M9.8 14.6c-.6-5.2 2.2-8 6.2-8s6.9 2.6 6.2 8c-1-2.6-2.6-3.9-5-4.1-2.7 1.5-5.2 1.8-7.4 4.1Z" fill={hair} />
      {glasses && (
        <g fill="none" stroke="#2b2b2b" strokeWidth=".9">
          <circle cx="13.4" cy="15.6" r="1.9" />
          <circle cx="18.6" cy="15.6" r="1.9" />
        </g>
      )}
    </svg>
  );
}

export const ME: ThreadPerson = {
  id: "jo",
  login: "jorivera",
  name: "Jo Rivera",
  role: "Maintainer",
  avatar: <Drawn back="#f2d7b6" skin="#c98d62" hair="#3a241b" coat="#2f6f62" long />,
};
export const PEOPLE: ThreadPerson[] = [
  ME,
  { id: "tomasz", login: "twilk", name: "Tomasz Wilk", role: "Maintainer", avatar: <Drawn back="#cfe3ee" skin="#eac3a2" hair="#8a5a2b" coat="#33475b" glasses /> },
  { id: "amara", login: "amarao", name: "Amara Okafor", role: "Maintainer", avatar: <Drawn back="#f6cf65" skin="#7a4a2e" hair="#1d1412" coat="#a43d2f" /> },
  { id: "linh", login: "linhdao", name: "Linh Dao", role: "Contributor", avatar: <Drawn back="#dcd3f0" skin="#e8bf98" hair="#1c1b22" coat="#59468f" long /> },
  { id: "mateo", login: "mferrer", name: "Mateo Ferrer", role: "Contributor", avatar: <Drawn back="#c9e6c4" skin="#d9a47a" hair="#40291c" coat="#2b5230" /> },
  { id: "ingrid", login: "solheim", name: "Ingrid Solheim", avatar: <Drawn back="#f3c9c1" skin="#f3d3bb" hair="#d9b36a" coat="#96404c" long glasses /> },
  { id: "kenji", login: "karai", name: "Kenji Arai", avatar: <Drawn back="#d8dde3" skin="#e5bb93" hair="#23262b" coat="#1f2a38" /> },
  { id: "priya", login: "priyan", name: "Priya Nambiar", role: "Contributor", avatar: <Drawn back="#ffd9a8" skin="#a96f48" hair="#20140f" coat="#1c6b86" long /> },
  { id: "bot", login: "pressroom-bot", name: "Pressroom bot", color: "#57606a" },
];

export const LABELS: ThreadLabel[] = [
  { id: "bug", name: "bug", color: "#d73a4a", description: "Something does not work" },
  { id: "printer", name: "printer", color: "#5319e7", description: "How we talk to a printer" },
  { id: "usb", name: "usb", color: "#bfd4f2", description: "Only with a cable" },
  { id: "repeats", name: "can repeat it", color: "#0e8a16", description: "Somebody else saw it too" },
  { id: "needs-info", name: "needs info", color: "#fbca04", description: "Waiting for an answer" },
  { id: "first", name: "good first issue", color: "#7057ff", description: "A kind place to start" },
  { id: "help", name: "help wanted", color: "#008672", description: "We would like a hand" },
  { id: "docs", name: "docs", color: "#0075ca", description: "Words, not code" },
  { id: "idea", name: "idea", color: "#a2eeef", description: "Something new" },
  { id: "templates", name: "templates", color: "#f9d0c4", description: "The label designer" },
  { id: "rush", name: "holiday rush", color: "#b60205", description: "Shops need it before the 24th" },
  { id: "raspberry", name: "small computers", color: "#c5def5", description: "Boards the size of a card" },
];
export const MILESTONES: ThreadMilestone[] = [
  { id: "4.2", title: "4.2", due: "2026-12-21", progress: 82 },
  { id: "4.3", title: "4.3", due: "2027-02-01", progress: 14 },
  { id: "5.0", title: "5.0", progress: 3 },
];
export const TYPES: ThreadType[] = [
  { id: "bug", name: "Bug", color: "#d73a4a", description: "Something that worked, or should" },
  { id: "feature", name: "Feature", color: "#0969da", description: "Something new" },
  { id: "task", name: "Task", color: "#bf8700", description: "A piece of work" },
];
const STATUSES = [
  { id: "todo", name: "To do", color: "#1f883d" },
  { id: "doing", name: "In progress", color: "#bf8700" },
  { id: "review", name: "In review", color: "#0969da" },
  { id: "done", name: "Done", color: "#8250df" },
];
export const PROJECTS: ThreadProject[] = [
  { id: "rush", title: "Holiday rush", statuses: STATUSES },
  { id: "drivers", title: "Printer drivers", statuses: STATUSES },
  { id: "site", title: "New docs site", statuses: STATUSES },
];
export const PULLS: ThreadPull[] = [
  { id: "p489", number: 489, title: "Wait for the ready byte after a printer wakes", state: "open" },
  { id: "p485", number: 485, title: "Keep one queue for each printer", state: "merged" },
  { id: "p476", number: 476, title: "Read the paper width from the printer", state: "merged" },
  { id: "p471", number: 471, title: "Draw bar codes at whole dots", state: "merged" },
  { id: "p463", number: 463, title: "Try a second port when the first is taken", state: "closed" },
  { id: "p491", number: 491, title: "Docs: a page about paper sizes", state: "draft" },
];
export const REPLIES: ThreadReply[] = [
  { id: "log", name: "Ask for the log", body: "Thanks for writing this up. Could you add the log from the moment it went wrong?\n\n```sh\npressroom logs --since 10m\n```\n" },
  { id: "version", name: "Ask for the version", body: "Which version do you run, and which printer is it? `pressroom doctor` prints both.\n" },
  { id: "thanks", name: "Fixed in the next release", body: "Thanks, this is fixed on the main branch and comes with the next release.\n" },
];
export const TEMPLATE = "## Description\n\n\n## Steps to repeat it\n\n1. \n\n## What should happen\n\n\n## What happens\n\n";

const say = (id: string, author: string, at: string, body: string, more: Partial<ThreadComment> = {}): ThreadComment => ({ kind: "comment", id, author, at, body, ...more });
const did = (id: string, by: string, at: string, what: ThreadEvent["what"], more: Partial<ThreadEvent> = {}): ThreadEvent => ({ kind: "event", id, what, by, at, ...more });

const MAIN: ThreadIssue = {
  id: "i482",
  number: 482,
  title: "Labels print twice when the printer wakes from sleep",
  body: `## Description

The first label after a quiet hour comes out two times. The second one has the same number, so a shop that sticks both on ends up with two boxes and one order.

## Steps to repeat it

1. Connect a label printer by USB
2. Leave it alone until its light goes out
3. Print one label from any till
4. Count what comes out

## What should happen

One label, after the second or two the printer needs to wake up.

## What happens

Two labels, always with the same number on them.

## Environment

- Server: Pressroom 4.1.3
- Printer: 4 inch, USB
- Till: any browser

## Priority

High. Shops print the most this week, and nobody has time to compare numbers.

## Before we close this

- [x] Repeat it on a second printer
- [x] Find the byte the printer sends when it is awake
- [ ] Send each label once, also when it wakes slowly
- [ ] Add it to the tests that run at night`,
  state: "open",
  author: "jo",
  at: "2026-12-20T08:12:00Z",
  updatedAt: "2026-12-23T09:58:00Z",
  assignees: ["tomasz", "jo"],
  labels: ["bug", "printer", "usb", "rush"],
  type: "bug",
  milestone: "4.2",
  projects: [{ id: "rush", status: "doing" }],
  subIssues: ["i483", "i484", "i486", "i487"],
  blockedBy: ["i479"],
  pulls: ["p489"],
  news: "all",
  reactions: { up: ["tomasz", "ingrid", "kenji", "priya"], eyes: ["amara"] },
  timeline: [
    did("e1", "jo", "2026-12-20T08:12:00Z", "labels", { added: ["bug", "printer"] }),
    did("e2", "jo", "2026-12-20T08:13:00Z", "type", { added: ["bug"] }),
    say(
      "c1",
      "ingrid",
      "2026-12-20T11:40:00Z",
      `Same here in a flower shop. It only happens in the morning, never between two customers.

I looked at the log, and the job is there **once**:

\`\`\`sh
$ pressroom logs --since 10m
10:02:11  job 8841  till-2  queued
10:02:11  job 8841  printer asleep, waking it
10:02:14  job 8841  no answer after 3000 ms, sending again
10:02:15  job 8841  done
\`\`\`

So we ask, the printer is slow to answer, and we ask again. By then it has both.`,
      { reactions: { up: ["jo", "tomasz", "amara"], heart: ["jo"] } }
    ),
    did("e3", "tomasz", "2026-12-21T07:55:00Z", "assignees", { added: ["tomasz"] }),
    did("e4", "tomasz", "2026-12-21T07:56:00Z", "labels", { added: ["usb", "repeats"] }),
    say(
      "c2",
      "tomasz",
      "2026-12-21T08:20:00Z",
      `Thanks @solheim, that log says it all. We wait a fixed three seconds, and some printers need five.

There is a better way than a longer wait. The printer sends one byte when it is ready:

\`\`\`ts
async function wake(port: Port) {
  await port.write(HELLO)
  // The printer answers 0x11 once, when it is warm.
  const answer = await port.read({ until: 0x11, timeout: 20_000 })
  if (!answer) throw new PrinterAsleep(port.name)
}
\`\`\`

| Printer | Awake after | Sends the byte |
| --- | ---: | :---: |
| 4 inch, USB | 4.8 s | yes |
| 2 inch, USB | 1.9 s | yes |
| 4 inch, network | 6.2 s | no |

The network ones are a job of their own, see #479.`,
      { editedBy: "tomasz", editedAt: "2026-12-21T08:41:00Z", reactions: { up: ["jo", "ingrid"], rocket: ["linh", "priya"] } }
    ),
    did("e5", "jo", "2026-12-21T08:52:00Z", "milestone", { added: ["4.2"] }),
    did("e6", "jo", "2026-12-21T08:53:00Z", "sub-issues", { added: ["i483", "i484", "i486"] }),
    did("e7", "jo", "2026-12-21T08:55:00Z", "blocked", { added: ["i479"] }),
    did("e8", "jo", "2026-12-21T09:30:00Z", "title", { from: "Printer prints two labels in the morning", to: "Labels print twice when the printer wakes from sleep" }),
    say("c3", "kenji", "2026-12-21T13:05:00Z", "Is this the same as the double bar codes in #468?", { hidden: "resolved" }),
    say(
      "c4",
      "jo",
      "2026-12-21T13:20:00Z",
      `No, that one is about how wide the lines are. This one sends the whole label again.

> [!TIP]
> Until this is out, turn sleep off on the printer. Hold the feed button for five seconds, or run \`pressroom printer --no-sleep\`.`,
      { reactions: { up: ["kenji", "ingrid", "mateo"], hooray: ["ingrid"] } }
    ),
    did("e9", "tomasz", "2026-12-22T09:10:00Z", "branch", { to: "482-wait-for-ready-byte" }),
    did("e10", "tomasz", "2026-12-22T15:32:00Z", "commit", { from: "9c41e7a", to: "Wait for the ready byte before the first label" }),
    did("e11", "tomasz", "2026-12-22T15:40:00Z", "pulls", { added: ["p489"] }),
    did("e12", "jo", "2026-12-22T16:02:00Z", "labels", { added: ["rush"], removed: ["repeats"] }),
    did("e13", "jo", "2026-12-22T16:03:00Z", "status", { added: ["rush"], from: "todo", to: "doing" }),
    say(
      "c5",
      "linh",
      "2026-12-23T07:48:00Z",
      `I tried #489 on the printers in our workshop, twenty labels each, with an hour of sleep before every one:

- 4 inch, USB: 20 of 20 once
- 2 inch, USB: 20 of 20 once
- An old one from 2014: 19 of 20, the last one timed out and printed **nothing**

For the old one I would rather have an error at the till than a guess. @jorivera what do you think?`,
      { reactions: { hooray: ["jo", "tomasz"], up: ["amara"] } }
    ),
    say("c6", "jo", "2026-12-23T09:58:00Z", "Agreed, an error is better than a guess. A person can press print again, but nobody can un-stick a label. Let us ship it today if the night tests are green."),
  ],
};

const issue = (number: number, title: string, author: string, at: string, more: Partial<ThreadIssue> = {}): ThreadIssue => ({
  id: `i${number}`,
  number,
  title,
  body: "",
  state: "open",
  author,
  at,
  timeline: [],
  ...more,
});
const closed = (number: number, by: string, at: string, pull?: string): Partial<ThreadIssue> => ({
  state: "closed",
  reason: "completed",
  updatedAt: at,
  pulls: pull ? [pull] : undefined,
  timeline: [did(`x${number}`, by, at, "closed", { reason: "completed", added: pull ? [pull] : undefined })],
});

export const ISSUES: ThreadIssue[] = [
  MAIN,
  issue(492, "Show how many labels are left on the roll", "priya", "2026-12-23T08:31:00Z", {
    body: "The printer knows how long the roll is. We could count down from there and warn at ten.\n\nWould anybody else use this?",
    labels: ["idea", "printer"],
    type: "feature",
    reactions: { up: ["ingrid", "mateo", "kenji", "linh", "jo"] },
    timeline: [say("s1", "mateo", "2026-12-23T09:02:00Z", "Yes please. We ran out on Saturday with eleven people in the shop.")],
  }),
  issue(490, "Till says `offline` for a minute after the server restarts", "mateo", "2026-12-22T19:14:00Z", {
    body: "After an update the tills stay grey until somebody loads the page again.\n\n- [ ] Try again after one second, then two, then four\n- [ ] Say when the next try is",
    labels: ["bug"],
    type: "bug",
    milestone: "4.3",
  }),
  issue(488, "Print a test label from the command line", "kenji", "2026-12-22T12:40:00Z", {
    body: "`pressroom test` would save a walk to the till each time I move a printer.",
    labels: ["idea", "first", "help"],
    type: "feature",
    timeline: [
      say("s2", "amara", "2026-12-22T13:01:00Z", "Good one to start with. The code is in `cli/commands`, and `doctor` is close to what you need."),
      say("s3", "kenji", "2026-12-22T13:22:00Z", "I will have a go at it between the holidays."),
      did("s4", "amara", "2026-12-22T13:25:00Z", "assignees", { added: ["kenji"] }),
    ],
    assignees: ["kenji"],
  }),
  issue(487, "Add the wake up test to the night run", "linh", "2026-12-22T09:20:00Z", { body: "Part of #482. One printer sleeps in the rack already, we only have to print to it.", labels: ["printer"], type: "task", assignees: ["linh"], milestone: "4.2" }),
  issue(486, "Tell the till when a printer does not wake up", "jo", "2026-12-21T08:50:00Z", { body: "Part of #482. A red line with the name of the printer, and a button that tries again.", labels: ["printer"], type: "task", assignees: ["amara", "jo"], milestone: "4.2" }),
  issue(484, "Read the ready byte on USB", "jo", "2026-12-21T08:48:00Z", { body: "Part of #482.", labels: ["printer", "usb"], type: "task", assignees: ["tomasz"], milestone: "4.2", ...closed(484, "tomasz", "2026-12-22T15:40:00Z") }),
  issue(483, "List which printers send a ready byte", "jo", "2026-12-21T08:46:00Z", { body: "Part of #482. The table in the big issue is a start.", labels: ["docs", "printer"], type: "task", assignees: ["linh"], milestone: "4.2", ...closed(483, "linh", "2026-12-22T10:05:00Z") }),
  issue(481, "Bar code is cut off on paper of 50 mm", "ingrid", "2026-12-19T15:06:00Z", {
    body: "The last three lines of the code fall off the paper. The scanner then reads nothing.\n\n1. Make a label of 50 by 30 mm\n2. Put a long bar code on it\n3. Print\n\nWith 58 mm it is fine.",
    labels: ["bug", "templates"],
    type: "bug",
    milestone: "4.3",
    assignees: ["priya"],
    timeline: [say("s5", "priya", "2026-12-19T16:20:00Z", "I can see it. We round the width up, and three lines too many fit on paper only in our heads."), say("s6", "ingrid", "2026-12-19T16:31:00Z", "Ha. Thank you for the quick answer!")],
  }),
  issue(480, "Undo in the label designer forgets the last text", "priya", "2026-12-19T09:12:00Z", { body: "Type, move a box, press undo two times. The box goes back, the text does not.", labels: ["bug", "templates"], type: "bug" }),
  issue(479, "Ask network printers if they are awake", "tomasz", "2026-12-18T14:35:00Z", {
    body: "They do not send a byte, but they answer a status request. We have to poll them, and not too often.",
    labels: ["printer"],
    type: "task",
    milestone: "4.2",
    assignees: ["tomasz"],
    projects: [{ id: "rush", status: "todo" }],
    timeline: [say("s7", "amara", "2026-12-18T15:10:00Z", "Once a second is fine. The slow ones drop the line if you ask faster.")],
  }),
  issue(477, "Weights print with a comma in Poland and a point in Ireland", "amara", "2026-12-17T10:02:00Z", { body: "The scale sends a point. The label should follow the country of the shop.", labels: ["bug", "templates"], type: "bug", assignees: ["amara"], timeline: [say("s8", "tomasz", "2026-12-17T11:44:00Z", "The law in Poland wants the comma, so this one matters.")] }),
  issue(474, "Two tills can take the same order number", "mateo", "2026-12-16T18:21:00Z", { body: "When both press print in the same second, both get the same number.", labels: ["bug", "needs-info"], type: "bug", milestone: "4.3", timeline: [say("s9", "jo", "2026-12-17T08:05:00Z", "Which version is this? We changed how numbers are handed out in 4.1.")] }),
  issue(473, "Say in the docs how to clean the print head", "ingrid", "2026-12-16T09:40:00Z", { body: "White lines in the label are nearly always dust.", labels: ["docs", "first"], type: "task", projects: [{ id: "site", status: "review" }], pulls: ["p491"] }),
  issue(470, "Templates in more than one language", "linh", "2026-12-15T13:18:00Z", { body: "A shop in Brussels needs every label two times, in French and in Dutch.", labels: ["idea", "templates"], type: "feature", milestone: "5.0", reactions: { up: ["amara", "tomasz", "ingrid"], heart: ["amara"] } }),
  issue(468, "Bar code lines are uneven on old printers", "kenji", "2026-12-14T16:52:00Z", { body: "Some lines are two dots wide and should be three.", labels: ["bug", "printer"], type: "bug", assignees: ["priya"], ...closed(468, "priya", "2026-12-18T11:30:00Z", "p471") }),
  issue(466, "Server does not start when port 8080 is taken", "mateo", "2026-12-13T20:07:00Z", { body: "It stops with no words at all.", labels: ["bug"], type: "bug", state: "closed", reason: "not-planned", updatedAt: "2026-12-15T09:00:00Z", timeline: [say("s10", "amara", "2026-12-15T08:58:00Z", "We looked at trying the next port, but then the tills cannot find the server. It now says which program has the port."), did("s11", "amara", "2026-12-15T09:00:00Z", "closed", { reason: "not-planned" })] }),
  issue(464, "Printer list is empty after an update", "ingrid", "2026-12-12T07:44:00Z", { body: "It came back after I pulled the cable.", labels: ["bug", "usb"], type: "bug", state: "closed", reason: "duplicate", duplicateOf: "i455", updatedAt: "2026-12-12T09:12:00Z", timeline: [did("s12", "jo", "2026-12-12T09:12:00Z", "closed", { reason: "duplicate", added: ["i455"] })] }),
  issue(461, "Save a label as a picture", "priya", "2026-12-11T11:26:00Z", { body: "For the web shop, so people see what comes on the box.", labels: ["idea"], type: "feature", milestone: "5.0" }),
  issue(459, "Use less memory on a small computer", "kenji", "2026-12-10T21:15:00Z", { body: "With 512 MB the server is stopped after a day or two.", labels: ["raspberry", "help"], type: "task", timeline: [say("s13", "tomasz", "2026-12-11T07:30:00Z", "The preview keeps every picture it ever drew. That is a good place to look first.")] }),
  issue(458, "Copy a template to another shop", "amara", "2026-12-10T10:10:00Z", { body: "Now people take a photo of the settings and type them again.", labels: ["idea", "templates"], type: "feature", assignees: ["linh"], milestone: "4.3" }),
  issue(455, "USB printers are gone after an update", "tomasz", "2026-12-09T08:33:00Z", { body: "The rule for the cable is not loaded again.", labels: ["bug", "usb"], type: "bug", assignees: ["tomasz"], ...closed(455, "tomasz", "2026-12-13T10:20:00Z", "p485") }),
  issue(452, "A dark look for the till", "linh", "2026-12-08T17:48:00Z", { body: "The screen in our bar is very bright at night.", labels: ["idea"], type: "feature", reactions: { up: ["kenji", "mateo"], down: ["ingrid"] } }),
  issue(449, "Round prices to five cents in Finland", "ingrid", "2026-12-07T12:09:00Z", { body: "Only when people pay in cash.", labels: ["templates"], type: "feature" }),
  issue(447, "Show the name of the till on the job", "mateo", "2026-12-05T15:36:00Z", { body: "So we know who printed forty by mistake.", labels: ["first"], type: "feature", ...closed(447, "mateo", "2026-12-09T14:02:00Z") }),
  issue(444, "Paper width is asked every time", "amara", "2026-12-04T09:21:00Z", { body: "The printer knows it.", labels: ["printer"], type: "task", ...closed(444, "amara", "2026-12-10T08:45:00Z", "p476") }),
  issue(441, "Letters with accents print as boxes", "priya", "2026-12-02T13:55:00Z", { body: "Only in the small letters. The big ones are fine.", labels: ["bug", "templates"], type: "bug", assignees: ["priya"], milestone: "4.3" }),
  issue(438, "Say which printer is out of paper", "kenji", "2026-11-28T08:17:00Z", { body: "There are three on the counter, and the message only says “a printer”.", labels: ["printer", "first"], type: "task" }),
  issue(433, "Print from a phone", "linh", "2026-11-20T19:02:00Z", { body: "The page works, the button is under the keyboard.", labels: ["bug"], type: "bug", assignees: ["mateo"], reactions: { up: ["ingrid", "kenji"] } }),
  issue(429, "Keep the last hundred jobs for a second print", "ingrid", "2026-11-12T10:30:00Z", { body: "A label that fell in the sink is now typed again.", labels: ["idea"], type: "feature", milestone: "4.3" }),
  issue(421, "Move the docs to their own site", "jo", "2026-10-30T14:12:00Z", { body: "One long page is hard to search.", labels: ["docs"], type: "task", assignees: ["jo", "linh"], projects: [{ id: "site", status: "doing" }], subIssues: ["i473"] }),
  issue(408, "Labels with a day to use it by", "amara", "2026-10-02T09:05:00Z", { body: "Bakeries write it by hand.", labels: ["templates"], type: "feature", ...closed(408, "amara", "2026-11-18T16:40:00Z") }),
];

/** One that is closed and locked, for the view of that. */
export const CLOSED: ThreadIssue[] = ISSUES.map((i) =>
  i.id === "i468"
    ? {
        ...i,
        locked: true,
        labels: ["bug", "printer"],
        milestone: "4.2",
        timeline: [
          say("l1", "priya", "2026-12-15T08:41:00Z", "Found it. We scale the whole label as a picture, and a line of 2.5 dots becomes two or three. Bar codes should be drawn at whole dots, and only then put on the label.", { reactions: { up: ["kenji", "jo"] } }),
          did("l2", "priya", "2026-12-15T08:42:00Z", "assignees", { added: ["priya"] }),
          did("l3", "jo", "2026-12-15T09:10:00Z", "milestone", { added: ["4.2"] }),
          did("l4", "priya", "2026-12-17T16:20:00Z", "pulls", { added: ["p471"] }),
          did("l5", "priya", "2026-12-18T11:30:00Z", "closed", { reason: "completed", added: ["p471"] }),
          say("l6", "kenji", "2026-12-18T19:12:00Z", "My scanner reads all of them now, also the old one. Thank you @priyan!", { reactions: { heart: ["priya"] } }),
          did("l7", "jo", "2026-12-20T09:00:00Z", "locked", { reason: "resolved" }),
        ],
      }
    : i
);

export const TABS: ThreadLink[] = [
  { label: "Code", href: "code", icon: <CodeIcon play="none" /> },
  { label: "Issues", href: "issues", icon: <CircleDotIcon play="none" /> },
  { label: "Pull requests", href: "pulls", icon: <GitPullRequestIcon play="none" />, count: 2 },
  { label: "Discussions", href: "discussions", icon: <MessageIcon play="none" /> },
  { label: "Actions", href: "actions", icon: <PlayIcon play="none" /> },
  { label: "Projects", href: "projects", icon: <TableIcon play="none" />, count: 3 },
  { label: "Security and quality", href: "security", icon: <ShieldIcon play="none" /> },
  { label: "Insights", href: "insights", icon: <LineChartIcon play="none" /> },
  { label: "Settings", href: "settings", icon: <SettingsIcon play="none" /> },
];
export const SHORTCUTS: ThreadLink[] = [
  { label: "Your issues", href: "/issues", icon: <CircleDotIcon play="none" /> },
  { label: "Your pull requests", href: "/pulls", icon: <GitPullRequestIcon play="none" /> },
  { label: "Your projects", href: "/repos", icon: <BookOpenIcon play="none" /> },
  { label: "Notifications", href: "/inbox", icon: <InboxIcon play="none" /> },
];
export const LINKS: ThreadLink[] = [
  { label: "Home", href: "/home", icon: <HomeIcon play="none" /> },
  { label: "Issues", href: "/issues", icon: <CircleDotIcon play="none" />, count: 4 },
  { label: "Pull requests", href: "/pulls", icon: <GitPullRequestIcon play="none" />, count: 1 },
  { label: "Projects", href: "/projects", icon: <TableIcon play="none" /> },
  { label: "Discussions", href: "/discussions", icon: <MessageIcon play="none" /> },
  { label: "Notifications", href: "/inbox", icon: <BellIcon play="none" /> },
];
export const ACCOUNT: ThreadLink[] = [
  { label: "Your profile", href: "/jorivera", icon: <UserIcon play="none" /> },
  { label: "Your stars", href: "/stars", icon: <StarIcon play="none" /> },
  { label: "Settings", href: "/settings", icon: <SettingsIcon play="none" /> },
];
export const REPOS: ThreadLink[] = [
  { label: "acme/pressroom", href: "/acme/pressroom" },
  { label: "acme/till", href: "/acme/till" },
  { label: "acme/label-fonts", href: "/acme/label-fonts" },
];
