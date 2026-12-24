import type { MailLabel, MailMessage, MailPerson, MailSnippet, MailThread } from "@/components/screens/orchid-mail-screen";

/*
 * The mail of a small company that builds playgrounds, for the demo of
 * orchid-mail-screen. Everybody and everything in it is made up.
 */

export const NOW = "2026-12-23T15:12:00-05:00";
export const ZONE = "America/New_York";
export const ME: MailPerson = { name: "Jo Rivera", email: "jo@plain.dev", title: "Project lead, Acme", place: "Hudson, New York" };

const PRIYA = "priya.raman@linden-parks.example";
const TOMAS = "tomas@lindqvist-timber.example";
const AMARA = "amara.okafor@acme.example";
const KENJI = "kenji.mori@acme.example";
const LEILA = "leila.haddad@acme.example";
const MATEO = "mateo@brightwater-school.example";
const INGRID = "ingrid.solheim@fallguard.example";
const RUTH = "ruth.abara@northside-nursery.example";
const DAN = "dan.kowalski@acme.example";
const SOFIA = "sofia.marchetti@tilo-rope.example";
const YUSUF = "yusuf.demir@quarry-lane.example";
const HANNAH = "hannah.weiss@cobble-and-co.example";
const NOA = "noa.levi@acme.example";
const COUNCIL = "permits@linden-parks.example";
const BOOKS = "bills@ledgerline.example";
const ROUTES = "tracking@slowfreight.example";

export const PEOPLE: MailPerson[] = [
  { name: "Priya Raman", email: PRIYA, title: "Parks manager, Linden", place: "Linden, New Jersey", about: "Looks after the nine parks in town. Likes a call better than a long mail, and mornings better than afternoons.", links: [{ label: "Linden parks, all projects", href: "#linden" }, { label: "Site photos", href: "#photos" }] },
  { name: "Tomas Lindqvist", email: TOMAS, title: "Timber, Lindqvist and Daughters", place: "Hudson, New York", about: "Cuts the larch and robinia for our towers." },
  { name: "Amara Okafor", email: AMARA, title: "Designer, Acme", place: "Hudson, New York" },
  { name: "Kenji Mori", email: KENJI, title: "Site lead, Acme", place: "On the road" },
  { name: "Leila Haddad", email: LEILA, title: "Office and money, Acme", place: "Hudson, New York" },
  { name: "Mateo Fuentes", email: MATEO, title: "Head teacher, Brightwater School", place: "Kingston, New York", about: "Wants a yard that 240 children can use at once." },
  { name: "Ingrid Solheim", email: INGRID, title: "Safety inspector, Fallguard", place: "Albany, New York", about: "Signs off every playground before it opens." },
  { name: "Ruth Abara", email: RUTH, title: "Northside Nursery", place: "Troy, New York" },
  { name: "Dan Kowalski", email: DAN, title: "Workshop, Acme", place: "Hudson, New York" },
  { name: "Sofia Marchetti", email: SOFIA, title: "Tilo Rope", place: "Providence, Rhode Island", about: "Nets, ladders and anything that swings." },
  { name: "Yusuf Demir", email: YUSUF, title: "Quarry Lane Stone", place: "Catskill, New York" },
  { name: "Hannah Weiss", email: HANNAH, title: "Landscape, Cobble and Co", place: "Beacon, New York" },
  { name: "Noa Levi", email: NOA, title: "Drawings, Acme", place: "Hudson, New York" },
  { name: "Linden Permits", email: COUNCIL },
  { name: "Ledgerline", email: BOOKS },
  { name: "Slow Freight", email: ROUTES },
  { name: "Small Parks", email: "news@smallparks.example" },
  { name: "Hudson Tools", email: "hello@hudson-tools.example" },
  { name: "Fieldbook", email: "team@fieldbook.example" },
  { name: "Hudson Reads", email: "library@hudson-reads.example" },
  { name: "Jump Now", email: "prize@jump-now.example" },
];

export const LABELS: MailLabel[] = [
  { id: "linden", name: "Linden", tone: "mint" },
  { id: "school", name: "School yard", tone: "yellow" },
  { id: "safety", name: "Safety", tone: "pink" },
  { id: "suppliers", name: "Suppliers", tone: "blue" },
  { id: "money", name: "Money", tone: "lilac" },
];
export const SPLITS = [
  { id: "calendar", name: "Calendar" },
  { id: "important", name: "Important" },
  { id: "other", name: "Other" },
];
export const SNIPPETS: MailSnippet[] = [
  { id: "visit", name: "Ask for a site visit", body: "Hi {name},\n\nCould we walk the site together next week? An hour is enough, and I will bring the drawings.\n\nThanks,\nJo" },
  { id: "drawing", name: "Drawing is ready", body: "Hi {name},\n\nThe new drawing is ready for you. The changes are marked in orange. Say yes and we order the timber the same day.\n\nJo" },
  { id: "late", name: "We are running late", body: "Hi {name},\n\nThe ground is still too wet to dig, so we start a week later than planned. The opening day stays where it is.\n\nSorry for the wait,\nJo" },
  { id: "thanks", name: "Thank you", body: "Thank you, {name}. That is all I need.\n\nJo" },
];

const J = ME.email;
let made = 0;
const say = (from: string, date: string, body: string, more: Partial<MailMessage> = {}): MailMessage => ({ id: `m${(made += 1)}`, from, to: [from === J ? PRIYA : J], date: `${date}:00-05:00`, body, ...more });
const mail = (id: string, subject: string, messages: MailMessage[], more: Partial<MailThread> = {}): MailThread => ({ id, subject, messages, split: "important", ...more });

const IMPORTANT: MailThread[] = [
  mail(
    "tower",
    "Slide tower at Linden Park",
    [
      say(PRIYA, "2026-12-21T09:20", "Morning Jo,\n\nThe board met last night. They love the slide tower, but two of them asked if it can stand further from the road.\n\nCould you look at that before we sign?\n\nPriya"),
      say(J, "2026-12-21T11:05", "Hi Priya,\n\nWe can. If the tower moves nine meters towards the oak, the slide still ends on flat ground and the bench gets the shade.\n\nI will ask Amara for a new drawing.\n\nJo", { opens: [{ who: PRIYA, at: "2026-12-21T11:32:00-05:00" }], quote: "The board met last night. They love the slide tower, but two of them asked if it can stand further from the road." }),
      say(PRIYA, "2026-12-23T14:58", "Hi Jo,\n\nThe new place by the oak is perfect, and the board said yes this morning. Two things before we sign:\n\nCan the lower deck take a wheelchair, and can you start in the second week of March? The school next door has its break then.\n\nBest,\nPriya", {
        cc: [AMARA],
        quote: "We can. If the tower moves nine meters towards the oak, the slide still ends on flat ground and the bench gets the shade.",
        files: [{ id: "f1", name: "Board notes.pdf", size: "184 KB" }, { id: "f2", name: "Oak corner.jpg", size: "2.1 MB" }],
      }),
    ],
    {
      unread: true,
      labels: ["linden"],
      summary: "The board said yes. Priya asks about a wheelchair deck and a start in March",
      points: ["The tower moves nine meters towards the oak.", "Priya wants the lower deck to take a wheelchair.", "She asks to start in the second week of March, in the school break."],
      replies: [
        { label: "Yes to both", body: "Hi Priya,\n\nWonderful news. Yes to both: the lower deck takes a wheelchair with a ramp of six meters, and we can start on March 9.\n\nI will send the papers to sign tomorrow.\n\nJo" },
        { label: "Yes to the deck, ask about March", body: "Hi Priya,\n\nWonderful news. The lower deck can take a wheelchair with a ramp of six meters.\n\nFor March I need a word with Kenji first. Can I tell you tomorrow?\n\nJo" },
        { label: "Suggest a call", body: "Hi Priya,\n\nWonderful news. Shall we go through both on the phone? I am free tomorrow at 9.\n\nJo" },
      ],
    }
  ),
  mail("ladder", "Rope ladder samples are on their way", [say(SOFIA, "2026-12-23T14:41", "Hi Jo,\n\nThree samples left Providence this morning: the 16, the 18 and the 20 millimeter. The 18 is the one I would climb.\n\nTell me which one you like and I hold the rope for you until January.\n\nSofia")], { labels: ["suppliers"], replies: [{ label: "Take the 18", body: "Hi Sofia,\n\nThe 18 it is. Please hold enough for two ladders.\n\nJo" }, { label: "Tell her next week", body: "Hi Sofia,\n\nThank you. I will look at them with Dan and tell you next week.\n\nJo" }] }),
  mail(
    "yard",
    "Brightwater yard, version three",
    [
      say(AMARA, "2026-12-22T16:10", "Jo, version three is on the board. The long bench now follows the wall and the hill got a tunnel.\n\nAmara", { files: [{ id: "f3", name: "Yard v3.pdf", size: "4.6 MB" }] }),
      say(J, "2026-12-22T17:02", "The tunnel is the best idea of the year. Can a teacher see through it from the door?\n\nJo", { to: [AMARA] }),
      say(AMARA, "2026-12-23T13:36", "They can, I turned it twelve degrees. You see daylight at both ends from the step.\n\nShall I send it to Mateo, or do you want to show him yourself?", { cc: [NOA] }),
    ],
    { labels: ["school"], summary: "Version three has a tunnel that a teacher can see through from the door", replies: [{ label: "Send it to him", body: "Please send it, he has been asking every day.\n\nJo" }, { label: "I will show him", body: "I will show him on Monday. Thank you, it looks great.\n\nJo" }] }
  ),
  mail("inspect", "Inspection on January 8", [say(INGRID, "2026-12-23T12:20", "Dear Jo,\n\nI can be at the Northside site on Friday, January 8, at 10:00. I need the fall height of every platform and the papers of the rubber floor.\n\nBring boots, the path is still mud.\n\nIngrid Solheim")], { labels: ["safety"], starred: true, replies: [{ label: "Say yes", body: "Dear Ingrid,\n\nJanuary 8 at 10 is fine. You will have the papers by Monday, and I will bring boots.\n\nJo" }] }),
  mail("larch", "Larch is late, robinia is not", [say(TOMAS, "2026-12-23T11:47", "Hej Jo,\n\nThe saw is down until Tuesday, so the larch posts come on the 5th. The robinia is dry and stacked, you can have it tomorrow if somebody is there.\n\nTomas")], { unread: true, labels: ["suppliers"] }),
  mail("swing", "Which swing seats for Northside?", [say(RUTH, "2026-12-23T11:02", "Hello Jo,\n\nThe parents voted. 41 want the basket swing, 12 want two flat seats, and one wants a zip line, which is my husband.\n\nCan we still change it?\n\nRuth")], { unread: true }),
  mail("budget", "What is left in the Linden budget", [say(LEILA, "2026-12-23T10:26", "Jo, with the ramp we have $6,140 left, and I would keep $4,000 of it for the ground. The rest can go to the bench or to a drinking fountain.\n\nYour call.\n\nLeila", { files: [{ id: "f4", name: "Linden costs.xlsx", size: "61 KB" }] })], { labels: ["money", "linden"] }),
  mail("stones", "Boulders for the climbing hill", [say(YUSUF, "2026-12-23T09:58", "Good morning,\n\nI put five boulders aside for you, all between 600 and 900 kilos, round on top and flat below. Come and sit on them before I cut the price.\n\nYusuf")]),
  mail("crew", "Who is on site in week 2", [say(KENJI, "2026-12-23T09:15", "Morning. Week 2 is me, Dan and two people from the agency. If the frost stays we do the workshop days first and dig later.\n\nI need an answer about the crane by Thursday.\n\nKenji")]),
  mail("screws", "No more hex heads", [say(DAN, "2026-12-23T08:40", "Children can loosen a hex head with a coin, I saw it happen at the fair. I want to go over to the pin type everywhere, it costs 11 cents more per screw.\n\nOK?\n\nDan")], { unread: true, labels: ["safety"] }),
  mail("path", "The path between the willows", [say(HANNAH, "2026-12-23T08:05", "Hi Jo, here is the path I promised you. It bends twice, so nobody can race down it on a scooter, and it stays dry on the north side.\n\nHannah")]),

  mail("plan", "Drawings for the permit", [say(NOA, "2026-12-21T17:30", "All six sheets are done. The only open thing is the height of the fence on sheet four, the town wants 1.20 and we drew 1.10.\n\nNoa")]),
  mail("teach", "Can the children paint the fence?", [say(MATEO, "2026-12-21T14:12", "Dear Jo,\n\nThe third grade asks if they may paint the fence themselves. They already have a plan with whales in it.\n\nMateo Fuentes")], { unread: true, labels: ["school"] }),
  mail("ground", "Ground test, Linden", [say(HANNAH, "2026-12-21T10:44", "The first meter is sand and then it is clay all the way down. Good for the posts, bad for the puddles. I would put a drain under the slide.\n\nHannah")], { labels: ["linden"] }),
  mail("net", "Net for the big tower", [say(SOFIA, "2026-12-20T16:20", "I can knot the net in one piece if I get the final size before the holidays. In two pieces it is cheaper, but you will see the seam.\n\nSofia")], { labels: ["suppliers"] }),
  mail("fair", "They want us at the spring fair", [say(LEILA, "2026-12-20T11:09", "The fair in Kingston gives us a corner of 10 by 10 meters for free if we build something the children can use for the two days.\n\nI said we would think about it until New Year.\n\nLeila")], { unread: true }),
  mail("rubber", "Papers of the rubber floor", [say(INGRID, "2026-12-19T15:33", "Dear Jo,\n\nThe paper you sent is for the 40 millimeter floor. With a platform of 1.80 you need the 60. Please check what was really put down.\n\nIngrid Solheim")], { unread: true, labels: ["safety"] }),
  mail("bench", "The bench that is also a boat", [say(AMARA, "2026-12-19T12:48", "I could not sleep, so I drew a bench that is also a boat. It fits on the Linden budget if we leave out the arm rests.\n\nAmara", { files: [{ id: "f5", name: "Boat bench.pdf", size: "890 KB" }] })], { unread: true }),
  mail("crane", "Crane on March 11", [say(KENJI, "2026-12-18T16:55", "The crane is free on March 11 from 7 to 12. After that it goes to a church in Hudson for three weeks. I would take it.\n\nKenji")]),
  mail("oak", "The oak is older than we thought", [say(PRIYA, "2026-12-18T09:31", "The tree man was here. The oak is about 160 years old and we may not dig within eight meters of it. That still works with your plan, doesn't it?\n\nPriya")], { labels: ["linden"] }),
  mail("tunnel", "How wide is a tunnel?", [say(MATEO, "2026-12-17T13:20", "Dear Jo,\n\nOur caretaker is a large man and he asks how wide the tunnel is. He wants to be able to get a child out of it.\n\nMateo Fuentes")], { labels: ["school"] }),
  mail("saw", "New blade for the band saw", [say(DAN, "2026-12-17T08:12", "The old one sings. I found one for $84 that lasts twice as long. I ordered it, tell me if I should not have.\n\nDan")]),
  mail("photo", "Photos from the opening in Troy", [say(RUTH, "2026-12-16T18:03", "I promised you photos. Look at number seven, that is my son at the top of the hill, and he has not come down since.\n\nRuth")], { unread: true }),
  mail("winter", "Closing the workshop for the holidays", [say(LEILA, "2026-12-12T10:00", "We close on the 24th at noon and open again on January 4. Please take your lunch out of the fridge, all of it this time.\n\nLeila")]),
];

const note = (id: string, from: string, subject: string, date: string, body: string, more: Partial<MailThread> = {}) => mail(id, subject, [say(from, date, body)], { split: "other", ...more });
const OTHER: MailThread[] = [
  note("o1", ROUTES, "Your pallet leaves Providence today", "2026-12-23T13:05", "One pallet, 84 kilos, rope and fittings. It should be at your gate on Monday between 8 and 12."),
  note("o2", BOOKS, "December is ready to check", "2026-12-23T07:30", "All 46 bills of December have a match. Two receipts are missing, both from the hardware store.", { unread: true }),
  note("o3", COUNCIL, "We got your request LP-2207", "2026-12-22T15:44", "Your request for a building permit is in. We answer within 15 working days. You don't need to do anything now."),
  note("o4", "news@smallparks.example", "Ten slides that are not blue", "2026-12-22T09:00", "This month: slides in wood, in steel and in one case in a tree. And why sand is coming back.", { unread: true }),
  note("o5", "hello@hudson-tools.example", "Your order is packed", "2026-12-21T16:12", "One band saw blade, 3,350 millimeters. You can pick it up at the counter from 7 in the morning."),
  note("o6", "team@fieldbook.example", "Three people joined your site diary", "2026-12-21T08:21", "Kenji, Dan and Noa can now write in the diary of Linden Park.", { unread: true }),
  note("o7", ROUTES, "Delivered: five bags of concrete", "2026-12-19T11:50", "Left at the gate, signed for by D. Kowalski."),
  note("o8", "library@hudson-reads.example", "A book you asked for is here", "2026-12-18T14:00", "The Playground of the World waits for you at the front desk until January 2."),
  note("o9", BOOKS, "A bill was paid: Brightwater School", "2026-12-17T09:41", "$12,400 came in for the first part of the yard. Nothing is late right now."),
  note("o10", "news@smallparks.example", "Water, sand and very small boats", "2026-12-08T09:00", "A town of 900 people built the best water play of the year. We asked them what it cost."),
];

const CALENDAR: MailThread[] = [
  mail("c1", "Site walk with Priya, Tuesday 10:00", [say(PRIYA, "2026-12-23T14:20", "Priya Raman invites you to a site walk at Linden Park, north gate, on Tuesday, December 29, from 10:00 to 11:00.")], { split: "calendar", unread: true }),
  mail("c2", "Moved: crew breakfast to 8:30", [say(KENJI, "2026-12-23T08:55", "Crew breakfast is now on Monday, January 4, at 8:30. Same place, same pancakes.")], { split: "calendar" }),
  mail("c3", "Inspection, Northside Nursery", [say(INGRID, "2026-12-23T12:22", "Ingrid Solheim invites you to an inspection on Friday, January 8, from 10:00 to 12:00.")], { split: "calendar", unread: true }),
  mail("c4", "Mateo said yes: yard, version three", [say(MATEO, "2026-12-20T09:10", "Mateo Fuentes said yes to the talk about the yard on Monday, December 28, at 15:00.")], { split: "calendar" }),
];

const REST: MailThread[] = [
  mail("d1", "Price for the second ramp", [say(TOMAS, "2026-12-15T10:20", "Hej Jo, the second ramp is $1,180 in larch and $1,420 in robinia. I would take the robinia, it is outside all its life.\n\nTomas")], { folder: "done", labels: ["suppliers"] }),
  mail("d2", "Thank you from the third grade", [say(MATEO, "2026-12-14T12:00", "Dear Jo, the children made you a card. It is one meter wide, so I will bring it by car.\n\nMateo Fuentes", { files: [{ id: "f6", name: "Card.jpg", size: "3.4 MB" }] })], { folder: "done", labels: ["school"], starred: true }),
  mail("d3", "Fence paint, water based", [say(DAN, "2026-12-11T09:30", "The water based paint held through the whole wet test. No smell after two hours either.\n\nDan")], { folder: "done", labels: ["safety"] }),
  mail("s1", "Drawing for the oak corner", [say(J, "2026-12-22T10:15", "Hi Priya,\n\nHere is the tower in its new place by the oak. The slide ends eleven meters from the road now.\n\nJo", { opens: [{ who: PRIYA, at: "2026-12-22T10:51:00-05:00" }, { who: PRIYA, at: "2026-12-23T14:44:00-05:00" }], files: [{ id: "f7", name: "Oak corner v2.pdf", size: "1.9 MB" }] })], { folder: "done", labels: ["linden"] }),
  mail("s2", "Offer for the school yard", [say(J, "2026-12-21T15:20", "Dear Mateo,\n\nHere is the offer for the yard with the hill, the tunnel and the long bench. It is good until the end of January.\n\nJo", { to: [MATEO], opens: [{ who: MATEO, at: "2026-12-23T13:52:00-05:00" }], files: [{ id: "f8", name: "Offer yard.pdf", size: "240 KB" }] })], { folder: "done", labels: ["school"] }),
  mail("s3", "Rope for the spring", [say(J, "2026-12-20T09:05", "Hi Sofia,\n\nWe need about 240 meters for the spring. Can you hold a price for us?\n\nJo", { to: [SOFIA], opens: [{ who: SOFIA, at: "2026-12-23T10:08:00-05:00" }] })], { folder: "done" }),
  mail("h1", "Water play for the summer", [say(PRIYA, "2026-12-10T14:14", "Not for now, but keep it in your head: there is money for water play from June on.\n\nPriya")], { snoozedUntil: "2027-01-04T08:00:00-05:00", labels: ["linden"] }),
  mail("h2", "The zip line idea", [say(RUTH, "2026-12-09T19:40", "My husband will not let it go. If you ever build a zip line, please tell us first.\n\nRuth")], { snoozedUntil: "someday" }),
  mail("g1", "Answer to the fair", [], { draft: { to: [LEILA], subject: "Answer to the fair", body: "Leila,\n\nLet's do it. Amara's boat bench would fit on 10 by 10, and after the fair", savedAt: "2026-12-22T18:20:00-05:00" }, folder: "done" }),
  mail("g2", "Happy New Year from the workshop", [], { draft: { to: [PRIYA, MATEO, RUTH], subject: "Happy New Year from the workshop", body: "Dear all,\n\nYour three places were the best part of our year. See you outside in March.\n\nJo and everybody at Acme", sendAt: "2026-12-31T10:00:00-05:00" }, folder: "done" }),
  mail("x1", "You won a free trampoline", [say("prize@jump-now.example", "2026-12-22T03:12", "Only the shipping is not free. Answer within one hour.")], { folder: "spam", split: "other" }),
  mail("t1", "Lunch on Friday?", [say(NOA, "2026-12-18T11:15", "The soup place is open again.")], { folder: "trash" }),
];

export const THREADS: MailThread[] = [...IMPORTANT, ...OTHER, ...CALENDAR, ...REST];
/** The same mail, with everything that was important already done. */
export const CLEARED: MailThread[] = THREADS.map((thread) => (thread.split === "important" && !thread.folder && !thread.snoozedUntil ? { ...thread, folder: "done" as const, unread: false } : thread));
