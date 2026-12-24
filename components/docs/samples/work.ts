/*
 * The made-up issues, projects and events the demos show. They stand in for
 * your database, and never ship with a block or a screen.
 */
import type { BoardCard, BoardColumn } from "@/components/blocks/board";
import type { CommentEntry } from "@/components/blocks/comments";
import type { Detail } from "@/components/blocks/detail-panel";
import type { Issue } from "@/components/blocks/issue-table";
import type { TeamEvent } from "@/components/screens/calendar-screen";
import type { SubTask } from "@/components/screens/issue-detail-screen";
import type { IssueComment } from "@/components/screens/issues-screen";
import type { Project } from "@/components/screens/projects-screen";

/** The person who is signed in, and the day it is. */
export const ME = "Jo Rivera";
export const TODAY = "2026-12-22";

export const BOARD_COLUMNS: BoardColumn[] = [
  { id: "backlog", title: "Backlog" },
  { id: "next", title: "Next" },
  { id: "progress", title: "In progress", limit: 2 },
  { id: "done", title: "Done" },
];

export const BOARD_CARDS: BoardCard[] = [
  { id: "1", column: "backlog", code: "WEB-31", title: "Search across the docs and the changelog", tag: "Docs", who: "Priya Nair" },
  { id: "2", column: "backlog", code: "WEB-28", title: "Dutch and German versions of the pricing page", tag: "Content" },
  { id: "3", column: "backlog", code: "WEB-24", title: "Customer stories", tag: "Content", who: "Maya Chen" },
  { id: "4", column: "next", code: "WEB-35", title: "Redirect the old blog links", tag: "Launch", who: "Tomas Silva", dueLabel: "Jan 22" },
  { id: "5", column: "next", code: "WEB-33", title: "Pictures for the product page, in light and dark", tag: "Design", who: "Maya Chen", dueLabel: "Jan 15" },
  { id: "6", column: "progress", code: "WEB-34", title: "Pricing table that fits on a phone", tag: "Design", who: "Jo Rivera", dueLabel: "Dec 30" },
  { id: "7", column: "progress", code: "WEB-29", title: "Move the docs to the new layout", tag: "Docs", who: "Priya Nair", dueLabel: "Jan 8" },
  { id: "8", column: "progress", code: "WEB-27", title: "Home page loads in under a second", tag: "Launch", who: "Jonas Weber" },
  { id: "9", column: "done", code: "WEB-22", title: "New logo in the header and the footer", tag: "Design", who: "Maya Chen" },
  { id: "10", column: "done", code: "WEB-19", title: "Pick the launch date", tag: "Launch", who: "Jo Rivera" },
];

export const CONVERSATION: CommentEntry[] = [
  { id: "1", who: "Maya Chen", text: "I can reproduce it with an empty workspace. The date range comes back null.", time: "Yesterday" },
  { id: "2", who: "Jonas Weber", did: "moved it to In progress", time: "3h ago" },
  { id: "3", who: "Jo Rivera", text: "An empty file is fine. Can it go out this week?", time: "1h ago" },
];

/* The list, the board and the page of an issue share these. */
export const ISSUES: Issue[] = [
  { id: "PLN-142", title: "Export fails for accounts with no invoices", status: "open", assignee: "Jo Rivera", updated: "2026-12-21", text: "The date range comes back null when the workspace has no invoices yet, and the export stops with a 500.\n\nIt should give an empty file with the column names in it." },
  { id: "PLN-141", title: "Audit log shows UTC for every viewer", status: "progress", assignee: "Tomas Silva", updated: "2026-12-21", text: "Show the time in the reader's own time zone. Keep UTC in the CSV export." },
  { id: "PLN-139", title: "Webhook retries stop after the third try", status: "open", assignee: "Jo Rivera", updated: "2026-12-20", text: "The docs promise five tries. Either retry five times or fix the page." },
  { id: "PLN-137", title: "Seat count lags behind invites", status: "progress", assignee: "Jonas Weber", updated: "2026-12-19", text: "Accepting an invite does not change the seat count until the next day." },
  { id: "PLN-133", title: "Dark mode flashes on first load", status: "done", assignee: "Maya Chen", updated: "2026-12-18", text: "The page paints light for a moment before the saved mode is read." },
  { id: "PLN-130", title: "CSV import drops the last row", status: "done", assignee: "Priya Nair", updated: "2026-12-16", text: "Only when the file does not end with a line break." },
  { id: "PLN-128", title: "Search ignores archived projects", status: "open", assignee: "Jo Rivera", updated: "2026-12-15", text: "Include them at the end of the results, with a mark that says archived." },
  { id: "PLN-124", title: "Password reset link opens twice", status: "done", assignee: "Jonas Weber", updated: "2026-12-12", text: "Some mail apps open every link to check it, which uses up the reset link before the person clicks." },
  { id: "PLN-121", title: "Sort order resets after an edit", status: "open", assignee: "Maya Chen", updated: "2026-12-11", text: "Sort by assignee, change a status, and the list goes back to the default order." },
  { id: "PLN-118", title: "Avatar upload rejects PNG files", status: "progress", assignee: "Priya Nair", updated: "2026-12-09", text: "Files saved from a phone have the extension in capitals, and the check is case sensitive." },
];

export const COMMENTS: IssueComment[] = [
  { id: "1", issue: "PLN-142", who: "Maya Chen", text: "I can reproduce it with an empty workspace.", time: "2h ago" },
  { id: "2", issue: "PLN-142", who: "Jo Rivera", text: "An empty file is fine. Can it go out this week?", time: "1h ago" },
  { id: "3", issue: "PLN-139", who: "Priya Nair", text: "Could we make the number of tries a setting?", time: "Yesterday" },
];

const PEOPLE = ["Jo Rivera", "Jonas Weber", "Maya Chen", "Priya Nair", "Tomas Silva"].map((name) => ({ value: name, label: name }));
/** What the page of an issue knows and the list does not. */
export const ISSUE: Detail = {
  id: "PLN-142",
  title: "Export fails for accounts with no invoices",
  text: "The date range comes back null when the workspace has no invoices yet, and the export stops with a 500.\n\nIt should give an empty file with the column names in it.",
  fields: [
    {
      id: "status",
      label: "Status",
      value: "open",
      options: [
        { value: "open", label: "Open" },
        { value: "progress", label: "In progress" },
        { value: "done", label: "Done" },
      ],
    },
    {
      id: "priority",
      label: "Priority",
      value: "high",
      options: [
        { value: "low", label: "Low" },
        { value: "medium", label: "Medium" },
        { value: "high", label: "High" },
      ],
    },
    { id: "assignee", label: "Assignee", value: "Jo Rivera", options: PEOPLE },
    { id: "project", label: "Project", value: "Billing" },
    { id: "due", label: "Due", value: "2026-12-23", mono: true },
    { id: "created", label: "Created", value: "2026-12-17", mono: true },
  ],
};

export const TASKS: SubTask[] = [
  { id: "1", title: "Return the column names when there are no rows", done: true },
  { id: "2", title: "Use the whole month when the range is empty" },
  { id: "3", title: "Say in the dialog that the file will be empty" },
];

export const HISTORY: CommentEntry[] = [
  { id: "1", who: "Maya Chen", did: "opened this issue", time: "Dec 17" },
  { id: "2", who: "Maya Chen", text: "I can reproduce it with an empty workspace. The date range comes back null.", time: "2h ago" },
  { id: "3", who: "Maya Chen", did: "assigned it to Jo Rivera", time: "2h ago" },
  { id: "4", who: "Jo Rivera", text: "An empty file is fine. Can it go out this week?", time: "1h ago" },
];

export const PROJECTS: Project[] = [
  { id: "website-redesign", name: "Website redesign", text: "New pages for the product, pricing and the docs, before the launch in February.", status: "active", lead: "Maya Chen", people: ["Maya Chen", "Jo Rivera", "Tomas Silva", "Priya Nair", "Jonas Weber"], done: 18, total: 24, due: "2027-02-02", href: "/projects/website-redesign" },
  { id: "billing", name: "Billing", text: "Exports, failed cards and seat counts that are right on the same day.", status: "active", lead: "Jo Rivera", people: ["Jo Rivera", "Jonas Weber"], done: 9, total: 21, due: "2027-01-22", href: "/projects/billing" },
  { id: "webhooks", name: "Webhooks", text: "Five tries, a log of each one, and a button to send it again.", status: "active", lead: "Priya Nair", people: ["Priya Nair", "Jo Rivera", "Maya Chen"], done: 4, total: 16, due: "2027-03-12", href: "/projects/webhooks" },
  { id: "audit-log", name: "Audit log", text: "Who changed what, in the reader's own time zone.", status: "active", lead: "Tomas Silva", people: ["Tomas Silva"], done: 7, total: 8, due: "2026-12-30", href: "/projects/audit-log" },
  { id: "mobile-app", name: "Mobile app", text: "Read the inbox and answer from a phone. Waits for the new API.", status: "paused", lead: "Jonas Weber", people: ["Jonas Weber", "Maya Chen"], done: 3, total: 30, href: "/projects/mobile-app" },
  { id: "dark-mode", name: "Dark mode", text: "Every page in dark, with no flash on the first load.", status: "done", lead: "Maya Chen", people: ["Maya Chen", "Priya Nair"], done: 12, total: 12, due: "2026-12-18", href: "/projects/dark-mode" },
];

export const EVENTS: TeamEvent[] = [
  { id: "1", title: "Planning", start: "2026-12-07T10:00", end: "2026-12-07T11:00", kind: "meeting", where: "Room 2", who: ["Jo Rivera", "Maya Chen", "Priya Nair", "Tomas Silva"] },
  { id: "2", title: "Design review", start: "2026-12-10T14:00", end: "2026-12-10T15:00", kind: "meeting", where: "Video call", who: ["Maya Chen", "Jo Rivera"] },
  { id: "3", title: "Priya away", start: "2026-12-14", end: "2026-12-16", kind: "off", who: ["Priya Nair"] },
  { id: "4", title: "Dark mode", start: "2026-12-18", end: "2026-12-18", kind: "release", text: "Every page in dark, with no flash on the first load.", href: "/projects/dark-mode" },
  { id: "5", title: "Planning", start: "2026-12-21T10:00", end: "2026-12-21T11:00", kind: "meeting", where: "Room 2", who: ["Jo Rivera", "Maya Chen", "Priya Nair", "Tomas Silva"], text: "The last one this year. Bring what you want to finish before the 24th." },
  { id: "6", title: "Webhook retries", start: "2026-12-22", end: "2026-12-22", kind: "due", who: ["Jo Rivera"], href: "/issues/PLN-139" },
  { id: "7", title: "Stand-up", start: "2026-12-22T09:30", end: "2026-12-22T09:45", kind: "meeting", where: "Video call", who: ["Jo Rivera", "Jonas Weber", "Maya Chen"] },
  { id: "8", title: "Call with Northwind", start: "2026-12-22T13:00", end: "2026-12-22T14:00", kind: "meeting", where: "Video call", who: ["Jo Rivera", "Jonas Weber"], text: "Their card was declined twice. Ask if they want to pay by invoice from January." },
  { id: "9", title: "Billing exports", start: "2026-12-22T13:30", end: "2026-12-22T15:00", kind: "meeting", where: "Room 2", who: ["Maya Chen", "Priya Nair"] },
  { id: "10", title: "Export fix", start: "2026-12-23", end: "2026-12-23", kind: "due", who: ["Jo Rivera"], href: "/issues/PLN-142" },
  { id: "11", title: "One to one", start: "2026-12-23T11:00", end: "2026-12-23T11:30", kind: "meeting", where: "Room 1", who: ["Jo Rivera", "Maya Chen"] },
  { id: "12", title: "Office closed", start: "2026-12-24", end: "2026-12-27", kind: "off" },
  { id: "13", title: "Audit log", start: "2026-12-30", end: "2026-12-30", kind: "release", text: "Who changed what, in the reader's own time zone.", href: "/projects/audit-log" },
  { id: "14", title: "Launch rehearsal", start: "2027-01-06T15:00", end: "2027-01-06T16:30", kind: "meeting", where: "Room 2", who: ["Maya Chen", "Tomas Silva", "Jo Rivera"] },
];
