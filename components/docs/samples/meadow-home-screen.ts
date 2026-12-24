import type {
  HomeActivity,
  HomeBookmark,
  HomeCheer,
  HomeColumn,
  HomeComment,
  HomeCurve,
  HomeEvent,
  HomeFile,
  HomeList,
  HomeMessage,
  HomeNews,
  HomePerson,
  HomeProgress,
  HomeProject,
  HomeQuestion,
  HomeTalk,
  HomeTodo,
} from "@/components/screens/meadow-home-screen";

/* Acme, a small studio that builds playgrounds. All of it is made up. */

/** A Tuesday in June, late in the morning in Lisbon. */
export const NOW = "2026-06-09T09:40:00Z";
export const ZONE = "Europe/Lisbon";

export const ME: HomePerson = { id: "jo", name: "Jo Rivera", role: "Studio lead" };
export const PEOPLE: HomePerson[] = [
  ME,
  { id: "amara", name: "Amara Okafor", role: "Site manager" },
  { id: "tomasz", name: "Tomasz Lewandowski", role: "Structural engineer" },
  { id: "mei", name: "Mei Lin Tan", role: "Play designer" },
  { id: "luca", name: "Luca Ferrante", role: "Welder" },
  { id: "priya", name: "Priya Raman", role: "Money and permits" },
  { id: "sven", name: "Sven Haugen", role: "Carpenter" },
  { id: "fatima", name: "Fatima El Amrani", role: "Landscape" },
  { id: "kofi", name: "Kofi Mensah", role: "Clients" },
  { id: "ines", name: "Inês Duarte", role: "Photos and words" },
];

export const PROJECTS: HomeProject[] = [
  {
    id: "harbour",
    name: "Harbour Park rebuild",
    about: "New climbing ship, soft ground and shade by the first week of August.",
    client: "City of Seavale",
    hue: "blue",
    people: ["jo", "amara", "tomasz", "mei", "luca", "priya", "fatima"],
    starred: true,
    visitedAt: "2026-06-09T08:55:00Z",
    starts: "2026-04-06",
    ends: "2026-08-07",
    tools: ["messages", "todos", "files", "chat", "schedule", "cards", "questions"],
  },
  { id: "willow", name: "Willow Street School", about: "A quiet corner and a loud corner, one fence.", client: "Willow Street School", hue: "yellow", people: ["jo", "mei", "sven", "kofi"], starred: true, visitedAt: "2026-06-08T15:10:00Z", starts: "2026-05-11", ends: "2026-07-24", tools: ["messages", "todos", "files", "schedule"] },
  { id: "slide", name: "The big slide", about: "Nine metres, one bend, no bolts inside.", hue: "orange", people: ["tomasz", "luca", "jo"], starred: true, visitedAt: "2026-06-05T13:00:00Z", tools: ["messages", "todos", "chat", "files"] },
  { id: "acme", name: "Acme HQ", about: "News, holidays, and who has the van.", hue: "green", people: PEOPLE.map((p) => p.id), everyone: true, starred: true, visitedAt: "2026-06-09T08:05:00Z", tools: ["messages", "chat", "schedule", "questions", "files"] },
  { id: "catalogue", name: "Spring catalogue", about: "Forty pages, printed and online.", hue: "pink", people: ["ines", "mei", "kofi", "jo"], visitedAt: "2026-06-08T10:20:00Z", tools: ["messages", "todos", "files"] },
  { id: "workshop", name: "Workshop move", about: "Out of the old hall before the lease ends.", hue: "teal", people: ["sven", "luca", "jo", "priya"], visitedAt: "2026-06-04T16:45:00Z", starts: "2026-06-01", ends: "2026-09-30", tools: ["todos", "chat", "schedule"] },
  { id: "tender", name: "Old Mill Green tender", about: "Numbers and drawings are due on June 26.", client: "Old Mill Green council", people: ["priya", "jo", "mei"], tools: ["todos", "files", "messages"] },
  { id: "website", name: "Website", about: "New photos, fewer words.", hue: "purple", people: ["ines", "jo"], tools: ["todos", "messages", "files"] },
  { id: "fair", name: "Summer fair", about: "Our stand, the test swing, and the ice cream.", hue: "red", people: ["kofi", "fatima", "ines", "sven", "jo"], tools: ["messages", "todos", "schedule", "chat"] },
];

export const LISTS: HomeList[] = [
  { id: "ground", projectId: "harbour", name: "Ground and drainage", hue: "green", onCurve: true },
  { id: "ship", projectId: "harbour", name: "Climbing ship", hue: "blue", onCurve: true },
  { id: "shade", projectId: "harbour", name: "Shade sails", hue: "orange", onCurve: true },
  { id: "papers", projectId: "harbour", name: "Permits and safety", hue: "red", onCurve: true },
  { id: "opening", projectId: "harbour", name: "Opening day", hue: "purple" },
  { id: "corners", projectId: "willow", name: "Two corners", hue: "yellow", onCurve: true },
  { id: "fence", projectId: "willow", name: "The fence", hue: "teal", onCurve: true },
  { id: "bend", projectId: "slide", name: "The bend", hue: "orange", onCurve: true },
  { id: "pages", projectId: "catalogue", name: "Pages 12 to 40", hue: "pink", onCurve: true },
  { id: "boxes", projectId: "workshop", name: "Before the lorry comes", hue: "teal" },
  { id: "bid", projectId: "tender", name: "What the council wants to see", hue: "blue" },
  { id: "words", projectId: "website", name: "New words", hue: "purple" },
  { id: "stand", projectId: "fair", name: "The stand", hue: "red" },
];

const amaraDid = { by: "amara", at: "2026-06-08T14:20:00Z" };

/** Ticking this one off fails on purpose, in the demo. */
export const STUCK = "permit";

export const TODOS: HomeTodo[] = [
  { id: "levels", listId: "ground", title: "Check the levels along the sea wall", people: ["jo", "amara"], due: "2026-06-09", by: "amara", next: true, notes: "The old ground sinks **4 cm** towards the wall.\n\n- Measure every 2 metres\n- Write the numbers on the plan, not on a separate sheet" },
  { id: "gravel", listId: "ground", title: "Order 14 tonnes of gravel", people: ["amara"], due: "2026-06-11", by: "jo" },
  { id: "drain", listId: "ground", title: "Clear the drain behind the swings", people: ["fatima"], by: "amara" },
  { id: "rubber", listId: "ground", title: "Pick the colours of the soft ground", people: ["mei", "fatima"], due: "2026-06-16", by: "jo" },
  { id: "dig", listId: "ground", title: "Dig out the old sandpit", people: ["amara"], done: amaraDid, by: "jo" },
  { id: "tests", listId: "ground", title: "Send soil to the lab", people: ["fatima"], done: { by: "fatima", at: "2026-06-03T09:00:00Z" }, by: "jo" },
  { id: "mast", listId: "ship", title: "Sign off the mast drawing", people: ["jo"], due: "2026-06-10", by: "tomasz", next: true },
  { id: "ropes", listId: "ship", title: "Ask for ropes that do not burn hands", people: ["mei"], by: "jo" },
  { id: "hull", listId: "ship", title: "Weld the ribs of the hull", people: ["luca"], due: "2026-06-19", by: "tomasz" },
  { id: "port", listId: "ship", title: "Decide how many portholes", people: ["mei", "jo"], by: "mei" },
  { id: "load", listId: "ship", title: "Load test with sandbags", people: ["tomasz", "luca"], due: "2026-06-24", by: "tomasz" },
  { id: "model", listId: "ship", title: "Build the paper model", people: ["mei"], done: { by: "mei", at: "2026-05-28T11:00:00Z" }, by: "mei" },
  { id: "posts", listId: "shade", title: "Move the two posts out of the path", people: ["tomasz"], due: "2026-06-15", by: "fatima" },
  { id: "cloth", listId: "shade", title: "Compare three kinds of cloth", people: ["fatima"], by: "jo" },
  { id: "wind", listId: "shade", title: "Work out the wind load", people: ["tomasz"], by: "tomasz" },
  { id: STUCK, listId: "papers", title: "Send the permit form to the council", people: ["jo", "priya"], due: "2026-06-12", by: "priya" },
  { id: "signs", listId: "papers", title: "Put up the building site signs", people: ["amara"], due: "2026-06-10", by: "priya" },
  { id: "inspect", listId: "papers", title: "Book the safety inspector", people: ["priya"], by: "jo" },
  { id: "insurance", listId: "papers", title: "Renew the site insurance", people: ["priya"], done: { by: "priya", at: "2026-06-01T10:00:00Z" }, by: "jo" },
  { id: "band", listId: "opening", title: "Ask the school band", people: ["kofi"], by: "jo" },
  { id: "ribbon", listId: "opening", title: "Find very big scissors", people: ["ines"], by: "mei" },
  { id: "sketch", listId: "corners", title: "Draw the quiet corner with a roof", people: ["mei", "jo"], due: "2026-06-17", by: "kofi" },
  { id: "chalk", listId: "corners", title: "Ask the children what loud means", people: ["kofi"], due: "2026-06-11", by: "mei" },
  { id: "bench", listId: "corners", title: "Build one bench as a test", people: ["sven"], by: "jo" },
  { id: "gate", listId: "fence", title: "Choose a gate that shuts slowly", people: ["jo"], by: "sven" },
  { id: "wood", listId: "fence", title: "Order larch for 60 metres of fence", people: ["sven"], due: "2026-06-18", by: "sven" },
  { id: "curve", listId: "bend", title: "Try the bend with a full size mock up", people: ["luca", "tomasz"], due: "2026-06-22", by: "jo" },
  { id: "weld", listId: "bend", title: "Hide the last weld", people: ["luca"], by: "tomasz" },
  { id: "proof", listId: "pages", title: "Read the last proof", people: ["jo"], due: "2026-06-12", by: "ines" },
  { id: "photos", listId: "pages", title: "Swap the photo on page 19", people: ["ines"], by: "mei" },
  { id: "lift", listId: "boxes", title: "Sell the old lift or give it away", people: ["sven"], by: "jo" },
  { id: "labels", listId: "boxes", title: "Label everything that has a plug", people: ["luca"], due: "2026-06-30", by: "sven" },
  { id: "price", listId: "bid", title: "Check the price of the timber", people: ["jo"], due: "2026-06-15", by: "priya" },
  { id: "plan", listId: "bid", title: "One drawing that says it all", people: ["mei"], due: "2026-06-23", by: "jo" },
  { id: "about", listId: "words", title: "Say what we do in one sentence", people: ["ines"], by: "jo" },
  { id: "swing", listId: "stand", title: "Test the test swing", people: ["sven", "jo"], by: "kofi" },
];

export const MESSAGES: HomeMessage[] = [
  {
    id: "ship-news",
    projectId: "harbour",
    title: "The ship gets a real mast",
    kind: "Announcement",
    by: "mei",
    at: "2026-06-08T13:32:00Z",
    text: "Good news from Monday's visit. The city said yes to the tall version, so children can climb up to a **lookout at 3.2 metres** and see the ferries come in.\n\nWhat changes for us:\n\n- The mast stands on its own base, not on the hull\n- Tomasz makes a new drawing, Jo signs it off by Wednesday\n- The ropes go to the outside, so nobody gets stuck between them\n\nIt adds about a week of welding. We still open in the first week of August, because the ground is ahead of plan.\n\nThe paper model is on my desk. Come and put your fingers through the portholes.",
  },
  { id: "ground-question", projectId: "harbour", title: "Green or blue ground?", kind: "Question", by: "fatima", at: "2026-06-05T09:15:00Z", text: "The soft ground comes in both. Blue looks like the sea, green hides the leaves. I lean towards blue with green islands. What do you think?" },
  { id: "neighbours", projectId: "harbour", title: "What the neighbours asked us", kind: "Update", by: "amara", at: "2026-06-02T16:40:00Z", text: "Eleven people came to the open hour. They want no work before 8:00, a way through for prams, and a bench that looks at the water. All three are possible." },
  { id: "week-20", projectId: "harbour", title: "Where we stand after five weeks", kind: "Update", by: "jo", at: "2026-05-11T08:30:00Z", text: "The old ground is out, the soil is clean, and nothing surprised us but the drain." },
  { id: "school-visit", projectId: "willow", title: "What the children drew for us", kind: "Update", by: "kofi", at: "2026-06-08T09:20:00Z", text: "Forty drawings, thirty one of them with a dragon. I put the best ones in the files." },
  { id: "bend-idea", projectId: "slide", title: "One bend or two?", kind: "Question", by: "luca", at: "2026-06-04T10:05:00Z", text: "Two bends are slower but prettier. One bend is what we can weld without a seam." },
  { id: "holidays", projectId: "acme", title: "Who is away this summer", kind: "Announcement", by: "priya", at: "2026-06-09T07:45:00Z", text: "Please put your days in the schedule by Friday. We need two people with a key at all times." },
  { id: "van", projectId: "acme", title: "The van has new tyres", kind: "Announcement", by: "sven", at: "2026-06-03T07:30:00Z", text: "And it no longer smells of varnish. Please keep it that way." },
  { id: "cover", projectId: "catalogue", title: "The cover, two ways", kind: "Idea", by: "ines", at: "2026-06-08T10:00:00Z", text: "One with the ship, one with an empty swing. The swing is quieter and I like it more." },
];

export const COMMENTS: HomeComment[] = [
  { id: "c1", on: "ship-news", by: "tomasz", at: "2026-06-08T14:05:00Z", text: "The drawing is ready. The base is wider than I hoped, 1.8 metres, but it stays under the soft ground, so nobody will see it." },
  { id: "c2", on: "ship-news", by: "luca", at: "2026-06-08T15:21:00Z", text: "A week is right if the steel comes on the 15th. Can we order it today?" },
  { id: "c3", on: "ship-news", by: "jo", at: "2026-06-08T15:40:00Z", text: "Ordered. It comes on Monday morning, please be there at 7:30." },
  { id: "c4", on: "ship-news", by: "amara", at: "2026-06-09T08:12:00Z", text: "I keep the path along the wall free for the lorry. No parking there from Sunday evening." },
  { id: "c5", on: "ground-question", by: "mei", at: "2026-06-05T10:00:00Z", text: "Blue, with one green island for the ship to land on." },
  { id: "c6", on: "ground-question", by: "jo", at: "2026-06-05T11:30:00Z", text: "I am with Mei Lin." },
  { id: "c7", on: "levels", by: "amara", at: "2026-06-08T16:10:00Z", text: "I marked the first ten points with chalk. The rain may take them tonight, so the photo is in the files." },
  { id: "c8", on: "levels", by: "tomasz", at: "2026-06-09T07:20:00Z", text: "Anything over 5 cm, call me before you fill it." },
  { id: "c9", on: "school-visit", by: "mei", at: "2026-06-08T11:00:00Z", text: "The dragon stays." },
  { id: "c10", on: "neighbours", by: "priya", at: "2026-06-03T08:10:00Z", text: "I told the council about the 8:00 start." },
  { id: "h1", on: "harbour", by: "amara", at: "2026-06-08T15:58:00Z", text: "Gate code changed, ask me for it" },
  { id: "h2", on: "harbour", by: "luca", at: "2026-06-08T16:04:00Z", text: "Who has the long level?" },
  { id: "h3", on: "harbour", by: "amara", at: "2026-06-09T08:31:00Z", text: "It is in the van, behind the cones" },
  { id: "h4", on: "harbour", by: "luca", at: "2026-06-09T08:33:00Z", text: "Found it. Also found your lunch" },
  { id: "h5", on: "harbour", by: "jo", at: "2026-06-09T08:41:00Z", text: "I am there at two. Leave some lunch" },
  { id: "a1", on: "acme", by: "ines", at: "2026-06-09T08:02:00Z", text: "Coffee machine works again ☕" },
  { id: "q1", on: "lookback", by: "mei", at: "2026-06-05T15:10:00Z", text: "The paper model. Three children stopped at the window to look at it." },
  { id: "q2", on: "lookback", by: "luca", at: "2026-06-05T15:32:00Z", text: "The first rib came out straight." },
  { id: "t1", on: "talk-amara", by: "jo", at: "2026-06-09T08:44:00Z", text: "Do you need anything from the workshop?" },
  { id: "t2", on: "talk-amara", by: "amara", at: "2026-06-09T09:18:00Z", text: "Two more cones and the blue rope please. And could you bring the plan with the old pipes on it? The one we have stops at the wall." },
  { id: "t3", on: "talk-priya", by: "priya", at: "2026-06-08T12:30:00Z", text: "The council wants the form by Friday, on paper." },
  { id: "t4", on: "talk-priya", by: "jo", at: "2026-06-08T12:41:00Z", text: "Of course they do. I will walk it over." },
  { id: "t5", on: "talk-shop", by: "sven", at: "2026-06-05T14:00:00Z", text: "Lorry is booked for the 30th of September." },
];

export const CHEERS: HomeCheer[] = [
  { id: "b1", on: "ship-news", by: "amara", text: "👏👏" },
  { id: "b2", on: "ship-news", by: "kofi", text: "Land ahoy!" },
  { id: "b3", on: "ship-news", by: "fatima", text: "🎉" },
  { id: "b4", on: "c1", by: "mei", text: "Perfect" },
  { id: "b5", on: "c3", by: "luca", text: "👍 7:30" },
  { id: "b6", on: "c9", by: "kofi", text: "🐉" },
];

export const EVENTS: HomeEvent[] = [
  { id: "e0", projectId: "harbour", title: "Open hour for the neighbours", day: "2026-06-02", from: "17:00", to: "18:00", people: ["amara", "jo"] },
  { id: "e1", projectId: "acme", title: "Tuesday round, standing up", day: "2026-06-09", from: "11:15", to: "11:30", people: PEOPLE.map((p) => p.id) },
  { id: "e2", projectId: "harbour", title: "Walk the site with Amara", day: "2026-06-09", from: "14:00", to: "15:30", people: ["jo", "amara", "tomasz"] },
  { id: "e3", projectId: "harbour", title: "Mast drawing, last look", day: "2026-06-10", from: "10:00", to: "10:45", people: ["jo", "tomasz", "mei"] },
  { id: "e4", projectId: "willow", title: "Morning with class 3B", day: "2026-06-11", from: "09:00", to: "11:00", people: ["kofi", "mei", "jo"] },
  { id: "e5", projectId: "catalogue", title: "Proof goes to the printer", day: "2026-06-12", people: ["ines", "jo"] },
  { id: "e6", projectId: "harbour", title: "Steel arrives", day: "2026-06-15", from: "07:30", to: "08:30", people: ["luca", "amara", "jo"] },
  { id: "e7", projectId: "acme", title: "Fatima is away", day: "2026-06-18", people: ["fatima"] },
  { id: "e8", projectId: "fair", title: "Pick our spot at the fair", day: "2026-06-19", from: "16:00", to: "17:00", people: ["kofi", "jo", "ines"] },
  { id: "e9", projectId: "harbour", title: "Load test with sandbags", day: "2026-06-24", from: "09:00", to: "12:00", people: ["tomasz", "luca", "jo"] },
  { id: "e10", projectId: "tender", title: "Old Mill Green closes at noon", day: "2026-06-26", from: "12:00", people: ["priya", "jo"] },
  { id: "e11", projectId: "acme", title: "Summer dinner by the water", day: "2026-07-03", from: "19:00", people: PEOPLE.map((p) => p.id) },
  { id: "e12", projectId: "harbour", title: "Soft ground goes down", day: "2026-07-13", people: ["fatima", "amara", "jo"] },
];

export const FILES: HomeFile[] = [
  { id: "f1", projectId: "harbour", name: "Drawings", kind: "folder", info: "12 things", hue: "blue" },
  { id: "f2", projectId: "harbour", name: "Site photos", kind: "folder", info: "86 things", hue: "yellow" },
  { id: "f3", projectId: "harbour", name: "What the city asked for", kind: "document", info: "Kofi, Apr 6" },
  { id: "f4", projectId: "harbour", name: "Costs so far", kind: "sheet", info: "Priya, Jun 5" },
  { id: "f5", projectId: "harbour", name: "Chalk marks", kind: "picture", info: "Amara, Jun 8" },
  { id: "f6", projectId: "harbour", name: "Rope notes", kind: "document", info: "Mei Lin, Jun 4" },
  { id: "f7", projectId: "willow", name: "Drawings by class 3B", kind: "folder", info: "40 things", hue: "yellow" },
  { id: "f8", projectId: "catalogue", name: "Proof 4", kind: "document", info: "Inês, Jun 8" },
];

export const COLUMNS: HomeColumn[] = [
  { id: "k1", projectId: "harbour", name: "To look at", count: 3 },
  { id: "k2", projectId: "harbour", name: "Next up", hue: "yellow", count: 5 },
  { id: "k3", projectId: "harbour", name: "In the workshop", hue: "blue", count: 4 },
  { id: "k4", projectId: "harbour", name: "On site", hue: "green", count: 2 },
];

export const QUESTIONS: HomeQuestion[] = [
  { id: "lookback", projectId: "harbour", text: "What went well this week?", when: "Every Friday at 16:00" },
  { id: "safe", projectId: "harbour", text: "Did you see anything unsafe?", when: "Every day at 17:00" },
  { id: "books", projectId: "acme", text: "What are you reading?", when: "Every first Monday" },
];

export const CURVES: HomeCurve[] = [
  { id: "v1", projectId: "harbour", by: "jo", at: "2026-05-25T09:00:00Z", spots: { ground: 40, ship: 12, shade: 4, papers: 30 } },
  { id: "v2", projectId: "harbour", by: "amara", at: "2026-06-05T14:30:00Z", spots: { ground: 74, ship: 41, shade: 15, papers: 57 }, note: "The ground is ahead of plan. The ship waits for the mast." },
  { id: "v3", projectId: "willow", by: "mei", at: "2026-06-05T10:00:00Z", spots: { corners: 28, fence: 61 } },
  { id: "v4", projectId: "slide", by: "luca", at: "2026-06-02T10:00:00Z", spots: { bend: 46 } },
];

export const PROGRESS: HomeProgress[] = [
  { id: "p1", projectId: "harbour", by: "jo", at: "2026-05-11T08:40:00Z", value: 22, mood: "good", note: "The old ground is out. Nothing surprised us but the drain." },
  { id: "p2", projectId: "harbour", by: "jo", at: "2026-05-26T09:00:00Z", value: 34, mood: "risk", note: "We wait for the city to say yes or no to the tall mast." },
  { id: "p3", projectId: "harbour", by: "amara", at: "2026-06-08T14:30:00Z", value: 46, mood: "good", note: "They said yes. The ground is a week ahead, so the extra welding fits." },
  { id: "p4", projectId: "willow", by: "kofi", at: "2026-06-05T12:00:00Z", value: 30, mood: "good" },
  { id: "p5", projectId: "workshop", by: "sven", at: "2026-06-04T12:00:00Z", value: 12, mood: "risk", note: "Nobody wants the lift." },
];

export const TALKS: HomeTalk[] = [
  { id: "talk-amara", people: ["amara"], unread: 1 },
  { id: "talk-priya", people: ["priya"] },
  { id: "talk-shop", people: ["sven", "luca"] },
];

export const NEWS: HomeNews[] = [
  { id: "n1", kind: "message", title: "Who is away this summer", text: "Please put your days in the schedule by Friday. We need two people with a key at all times.", by: "priya", at: "2026-06-09T07:45:00Z", projectId: "acme", place: { page: "message", id: "holidays" } },
  { id: "n2", kind: "comment", title: "The ship gets a real mast", text: "I keep the path along the wall free for the lorry. No parking there from Sunday evening.", by: "amara", at: "2026-06-09T08:12:00Z", projectId: "harbour", count: 2, place: { page: "message", id: "ship-news" } },
  { id: "n3", kind: "todo", title: "Sign off the mast drawing", text: "Given to you, for Wednesday", by: "tomasz", at: "2026-06-08T14:06:00Z", projectId: "harbour", place: { page: "todo", id: "mast" } },
  { id: "n4", kind: "comment", title: "Check the levels along the sea wall", text: "Anything over 5 cm, call me before you fill it.", by: "tomasz", at: "2026-06-09T07:20:00Z", projectId: "harbour", place: { page: "todo", id: "levels" } },
  { id: "n5", kind: "message", title: "What the children drew for us", text: "Forty drawings, thirty one of them with a dragon.", by: "kofi", at: "2026-06-08T09:20:00Z", projectId: "willow", read: true, place: { page: "message", id: "school-visit" } },
  { id: "n6", kind: "event", title: "Steel arrives, June 15 at 7:30am", by: "luca", at: "2026-06-08T15:50:00Z", projectId: "harbour", read: true, place: { page: "schedule", id: "harbour" } },
  { id: "n7", kind: "message", title: "The cover, two ways", text: "One with the ship, one with an empty swing.", by: "ines", at: "2026-06-08T10:00:00Z", projectId: "catalogue", read: true, place: { page: "message", id: "cover" } },
];

export const BOOKMARKS: HomeBookmark[] = [{ id: "ship-news", at: "2026-06-08T16:00:00Z" }, { id: "price", at: "2026-06-05T09:00:00Z" }, { id: "tender" }];

export const NOTES = "Ask Sven about larch or oak for the bench\n\nBring for the site: long level, boots, the plan with the old pipes\n\nIdea: a swing for grown ups. Nobody ever builds those.";

export const ACTIVITY: HomeActivity[] = [
  { id: "a01", by: "luca", at: "2026-06-09T08:33:00Z", projectId: "harbour", kind: "chat", did: "wrote in", what: "Chat", place: { page: "chat", id: "harbour" } },
  { id: "a02", by: "amara", at: "2026-06-09T08:12:00Z", projectId: "harbour", kind: "comment", did: "commented on", what: "The ship gets a real mast", place: { page: "message", id: "ship-news" } },
  { id: "a03", by: "priya", at: "2026-06-09T07:45:00Z", projectId: "acme", kind: "message", did: "posted a message:", what: "Who is away this summer", place: { page: "message", id: "holidays" } },
  { id: "a04", by: "tomasz", at: "2026-06-09T07:20:00Z", projectId: "harbour", kind: "comment", did: "commented on", what: "Check the levels along the sea wall", place: { page: "todo", id: "levels" } },
  { id: "a05", by: "luca", at: "2026-06-08T15:50:00Z", projectId: "harbour", kind: "event", did: "scheduled", what: "Steel arrives", place: { page: "schedule", id: "harbour" } },
  { id: "a06", by: "jo", at: "2026-06-08T15:40:00Z", projectId: "harbour", kind: "comment", did: "commented on", what: "The ship gets a real mast", place: { page: "message", id: "ship-news" } },
  { id: "a07", by: "amara", at: "2026-06-08T14:30:00Z", projectId: "harbour", kind: "progress", did: "said how far along it is:", what: "46%, on track", place: { page: "project", id: "harbour" } },
  { id: "a08", by: "amara", at: "2026-06-08T14:20:00Z", projectId: "harbour", kind: "done", did: "finished", what: "Dig out the old sandpit", place: { page: "todo", id: "dig" } },
  { id: "a09", by: "mei", at: "2026-06-08T13:32:00Z", projectId: "harbour", kind: "message", did: "posted a message:", what: "The ship gets a real mast", place: { page: "message", id: "ship-news" } },
  { id: "a10", by: "ines", at: "2026-06-08T10:00:00Z", projectId: "catalogue", kind: "message", did: "posted a message:", what: "The cover, two ways", place: { page: "message", id: "cover" } },
  { id: "a11", by: "kofi", at: "2026-06-08T09:20:00Z", projectId: "willow", kind: "message", did: "posted a message:", what: "What the children drew for us", place: { page: "message", id: "school-visit" } },
  { id: "a12", by: "jo", at: "2026-06-05T16:12:00Z", projectId: "tender", kind: "todo", did: "added a to-do:", what: "One drawing that says it all", place: { page: "todo", id: "plan" } },
  { id: "a13", by: "amara", at: "2026-06-05T14:30:00Z", projectId: "harbour", kind: "curve", did: "moved the dots of", what: "Work lists", place: { page: "todos", id: "harbour" } },
  { id: "a14", by: "jo", at: "2026-06-05T11:30:00Z", projectId: "harbour", kind: "comment", did: "commented on", what: "Green or blue ground?", place: { page: "message", id: "ground-question" } },
  { id: "a15", by: "fatima", at: "2026-06-05T09:15:00Z", projectId: "harbour", kind: "message", did: "posted a message:", what: "Green or blue ground?", place: { page: "message", id: "ground-question" } },
  { id: "a16", by: "mei", at: "2026-06-04T13:00:00Z", projectId: "harbour", kind: "file", did: "added a paper:", what: "Rope notes" },
  { id: "a17", by: "sven", at: "2026-06-04T12:00:00Z", projectId: "workshop", kind: "progress", did: "said how far along it is:", what: "12%, some risk", place: { page: "project", id: "workshop" } },
];
