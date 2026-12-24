import type { PastelCalendar, PastelEvent, PastelList, PastelPerson, PastelTodo, PastelZone } from "@/components/screens/pastel-calendar-screen";

/* The week of December 13, 2026, at Acme. Jo is the one who looks at it. */

export const NOW = "2026-12-15T10:00";

export const ME: PastelPerson = { id: "jo", name: "Jo Rivera", email: "jo@plain.dev" };

export const PEOPLE: PastelPerson[] = [
  { id: "ines", name: "Ines Duarte", email: "ines@acme.example" },
  { id: "kofi", name: "Kofi Mensah", email: "kofi@acme.example" },
  { id: "mei", name: "Mei Tanabe", email: "mei@acme.example" },
  { id: "omar", name: "Omar Haddad", email: "omar@acme.example" },
  { id: "priya", name: "Priya Nambiar", email: "priya@acme.example" },
  { id: "lukas", name: "Lukas Bergman", email: "lukas@acme.example" },
  { id: "amara", name: "Amara Okoye", email: "amara@acme.example" },
  { id: "tala", name: "Tala Reyes", email: "tala@acme.example" },
];

export const CALENDARS: PastelCalendar[] = [
  { id: "jo", name: "Jo Rivera", tone: "cyan", group: "jo@plain.dev" },
  { id: "team", name: "Acme team", tone: "blue", group: "jo@plain.dev" },
  { id: "one", name: "One to ones", tone: "purple", group: "jo@plain.dev" },
  { id: "product", name: "Product", tone: "indigo", group: "jo@plain.dev" },
  { id: "deadlines", name: "Deadlines", tone: "red", group: "jo@plain.dev" },
  { id: "move", name: "Training", tone: "orange", group: "Personal" },
  { id: "home", name: "Home", tone: "fuchsia", group: "Personal" },
  { id: "launch", name: "Launch", tone: "yellow", group: "Personal" },
  { id: "rooms", name: "Rooms", tone: "pink", group: "Others", readOnly: true },
  { id: "days", name: "Holidays", tone: "teal", group: "Others", readOnly: true },
];

export const LISTS: PastelList[] = [
  { id: "week", name: "This week", tone: "blue" },
  { id: "house", name: "House", tone: "orange" },
  { id: "read", name: "To read", tone: "green" },
];

export const ZONES: PastelZone[] = [
  { name: "London", ahead: 300 },
  { name: "Lagos", ahead: 360 },
  { name: "Manila", ahead: 780 },
];

export const EVENTS: PastelEvent[] = [
  /* What comes back every week. */
  { id: "climb", title: "Climbing", calendar: "move", start: "2026-11-02T14:00", end: "2026-11-02T16:00", repeat: "week", where: "Boulder hall" },
  { id: "climb-wed", title: "Climbing", calendar: "move", start: "2026-11-04T14:00", end: "2026-11-04T16:00", repeat: "week", where: "Boulder hall" },
  { id: "wrap", title: "Team wrap up", calendar: "jo", start: "2026-11-02T17:00", end: "2026-11-02T17:15", repeat: "weekday", answer: "waiting", guests: [{ who: "ines", answer: "going" }, { who: "kofi", answer: "going" }, { who: "jo", answer: "waiting" }] },
  { id: "sync", title: "Team sync", calendar: "jo", start: "2026-11-05T09:30", end: "2026-11-05T10:00", repeat: "week", where: "Room 4", answer: "going", remind: 10, guests: [{ who: "ines", answer: "going" }, { who: "mei", answer: "going" }, { who: "lukas", answer: "waiting" }] },
  { id: "one-ines", title: "Ines and Jo", calendar: "one", start: "2026-11-03T11:00", end: "2026-11-03T11:30", repeat: "week", answer: "going", call: "https://meet.example/ines-jo", guests: [{ who: "ines", answer: "going" }] },
  { id: "dinner", title: "Dinner at the Reyes house", calendar: "home", start: "2026-11-01T18:00", end: "2026-11-01T20:00", repeat: "week" },

  /* This week. */
  { id: "brief-wed", title: "Launch brief with Ines and the web team", calendar: "launch", also: ["jo", "team"], start: "2026-12-16T10:30", end: "2026-12-16T12:30", where: "Harbour room, floor 3", answer: "going", note: "What ships on Friday and who says it where. Bring the new price table.", guests: [{ who: "ines", answer: "going" }, { who: "tala", answer: "waiting" }] },
  { id: "brief-thu", title: "Launch run through", calendar: "launch", also: ["jo", "team"], start: "2026-12-17T10:30", end: "2026-12-17T12:30", where: "Harbour room, floor 3", answer: "going", guests: [{ who: "ines", answer: "going" }, { who: "tala", answer: "going" }, { who: "kofi", answer: "maybe" }] },
  { id: "launch", title: "Launch day, all hands", calendar: "launch", also: ["jo", "team"], start: "2026-12-18T10:30", end: "2026-12-18T12:30", where: "The big hall", answer: "going", remind: 30, guests: PEOPLE.map((person) => ({ who: person.id, answer: "going" as const })) },
  { id: "budget", title: "Budget check", calendar: "deadlines", start: "2026-12-17T10:30", end: "2026-12-17T10:45", where: "Phone" },
  { id: "interview", title: "Interview, support lead", calendar: "team", start: "2026-12-14T09:00", end: "2026-12-14T10:00", answer: "going", private: true, guests: [{ who: "priya", answer: "going" }] },
  { id: "roadmap", title: "Roadmap for spring", calendar: "product", start: "2026-12-14T10:30", end: "2026-12-14T12:00", answer: "going", where: "Room 2", guests: [{ who: "mei", answer: "going" }, { who: "omar", answer: "going" }] },
  { id: "vendor", title: "Vendor call", calendar: "team", start: "2026-12-14T16:15", end: "2026-12-14T16:45", answer: "declined" },
  { id: "focus", title: "Write the release notes", calendar: "jo", start: "2026-12-15T08:15", end: "2026-12-15T09:45", private: true },
  { id: "lunch", title: "Lunch with Tala", calendar: "home", start: "2026-12-15T12:30", end: "2026-12-15T13:30", where: "Noodle corner" },
  { id: "workshop", title: "Pricing workshop", calendar: "product", tone: "cyan", start: "2026-12-15T14:00", end: "2026-12-15T15:45", answer: "maybe", note: "Omar has the numbers from last quarter.", guests: [{ who: "omar", answer: "going" }, { who: "mei", answer: "maybe" }] },
  /* The demo's server says no when this one is changed. */
  { id: "board", title: "Board review", calendar: "team", tone: "indigo", start: "2026-12-17T14:00", end: "2026-12-17T16:00", where: "Room 1", answer: "going", guests: [{ who: "omar", answer: "going" }, { who: "amara", answer: "going" }] },
  { id: "deck", title: "Look over the deck", calendar: "one", start: "2026-12-17T15:00", end: "2026-12-17T15:45", guests: [{ who: "amara", answer: "going" }] },
  { id: "photos", title: "Photos for the team page", calendar: "team", tone: "green", start: "2026-12-18T14:00", end: "2026-12-18T15:00", answer: "going" },
  { id: "handover", title: "Pass on to Lukas", calendar: "one", start: "2026-12-18T14:00", end: "2026-12-18T15:30", answer: "going", guests: [{ who: "lukas", answer: "going" }] },
  { id: "market", title: "Winter market", calendar: "home", tone: "pink", start: "2026-12-19T11:00", end: "2026-12-19T13:00", where: "Old square" },
  { id: "run", title: "Long run", calendar: "move", start: "2026-12-13T09:00", end: "2026-12-13T10:30", done: true },

  /* Whole days. */
  { id: "freeze", title: "Code freeze", calendar: "deadlines", start: "2026-12-17", end: "2026-12-18" },
  { id: "school", title: "Last school day", calendar: "days", start: "2026-12-18", end: "2026-12-18", also: ["rooms"] },
  { id: "eve", title: "Christmas Eve", calendar: "days", start: "2026-12-24", end: "2026-12-24" },
  { id: "xmas", title: "Christmas Day", calendar: "days", start: "2026-12-25", end: "2026-12-25" },
  { id: "newyear", title: "New Year", calendar: "days", start: "2027-01-01", end: "2027-01-01" },
  { id: "porto", title: "Porto with the family", calendar: "home", start: "2026-12-26", end: "2026-12-30" },
  { id: "offsite", title: "Offsite in the hills", calendar: "team", start: "2026-12-02", end: "2026-12-03", answer: "going" },
  { id: "shut", title: "Office closed", calendar: "team", start: "2026-12-28", end: "2026-12-31" },

  /* The weeks around it. */
  { id: "dentist", title: "Dentist", calendar: "home", start: "2026-12-08T08:30", end: "2026-12-08T09:15" },
  { id: "retro", title: "Retro", calendar: "product", start: "2026-12-11T15:00", end: "2026-12-11T16:00", answer: "going" },
  { id: "survey", title: "Survey results", calendar: "product", start: "2026-12-09T13:00", end: "2026-12-09T14:00", answer: "maybe" },
  { id: "party", title: "Winter dinner", calendar: "team", start: "2026-12-21T18:00", end: "2026-12-21T21:00", where: "The boat house", answer: "going" },
  { id: "plan", title: "Plan for January", calendar: "product", start: "2026-12-22T10:00", end: "2026-12-22T11:30", answer: "going" },
  { id: "flight", title: "Flight to Porto", calendar: "home", start: "2026-12-26T07:20", end: "2026-12-26T10:05", private: true },
];

export const TODOS: PastelTodo[] = [
  { id: "t-invite", title: "Send the invites for Friday", start: "2026-12-18" },
  { id: "t-update", title: "Announce the new price page", list: "week", due: "2026-12-15", note: "Ask Ines to read it first." },
  { id: "t-sprint", title: "Design sprint notes", list: "week", start: "2026-12-15T16:00", minutes: 30 },
  { id: "t-content", title: "Check the help pages", list: "week", start: "2026-12-18", steps: [{ id: "s1", title: "Prices", done: true }, { id: "s2", title: "Screenshots" }, { id: "s3", title: "Links" }] },
  { id: "t-lamp", title: "Fix the lamp in the hall", list: "house", minutes: 45 },
  { id: "t-gift", title: "Order the gifts for the team", list: "house", start: "2026-12-14T19:00", minutes: 30 },
  { id: "t-book", title: "A short history of maps", list: "read" },
  { id: "t-done", title: "Book the train to the offsite", done: true },
  { id: "t-done2", title: "Renew the domain", list: "week", done: true },
];
