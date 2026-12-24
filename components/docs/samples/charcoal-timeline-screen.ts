import type { TimelinePerson, TimelineProject, TimelineSection, TimelineTask } from "@/components/screens/charcoal-timeline-screen"

/* The launch of a lamp by a small workshop, for the demo of charcoal-timeline-screen. Made up. */

/** A Friday, five days before a month ends. */
export const TODAY = "2026-09-25"

export const people: TimelinePerson[] = [
  { id: "jo", name: "Jo Rivera", email: "jo@plain.dev", color: "purple" },
  { id: "amara", name: "Amara Okafor", email: "amara@plain.dev", color: "yellow" },
  { id: "kenji", name: "Kenji Mori", email: "kenji@plain.dev", color: "sky" },
  { id: "linnea", name: "Linnea Dahl", email: "linnea@plain.dev", color: "pink" },
  { id: "tomas", name: "Tomás Vega", email: "tomas@plain.dev", color: "green" },
  { id: "priya", name: "Priya Nair", email: "priya@plain.dev", color: "red" },
]

export const sections: TimelineSection[] = [
  { id: "design", title: "Design", color: "purple" },
  { id: "make", title: "Make", color: "orange" },
  { id: "store", title: "Store", color: "teal" },
  { id: "launch", title: "Launch", color: "amber" },
  { id: "after", title: "After launch", color: "pink" },
]

export const tasks: TimelineTask[] = [
  { id: "shade", sectionId: "design", name: "Settle the shape of the shade", assigneeId: "linnea", start: "2026-09-14", due: "2026-09-18", done: true, priority: "high" },
  {
    id: "base",
    sectionId: "design",
    name: "Draw the final base and arm",
    assigneeId: "linnea",
    start: "2026-09-21",
    due: "2026-09-25",
    priority: "high",
    after: ["shade"],
    description: "The base has to hold the lamp at full stretch without a weight in it. Keep the arm at 34 cm, the glass maker already has that number.",
    likes: ["jo"],
    memberIds: ["linnea", "jo", "kenji"],
    notes: [
      { id: "n1", who: "linnea", at: "2026-09-21T09:12", text: "created this task", event: true },
      { id: "n2", who: "kenji", at: "2026-09-23T14:40", text: "The arm is fine at 34 cm. Can the hinge take an 8 mm pin? I have two boxes of those." },
      { id: "n3", who: "linnea", at: "2026-09-24T10:05", text: "8 mm works. I will change the drawing today." },
    ],
  },
  { id: "colours", sectionId: "design", name: "Pick three launch colours", assigneeId: "jo", start: "2026-09-23", due: "2026-09-29", priority: "medium", memberIds: ["jo", "linnea"] },
  { id: "signoff", sectionId: "design", name: "Design signed off", assigneeId: "jo", due: "2026-09-30", milestone: true, after: ["base", "colours"], priority: "high" },
  {
    id: "box",
    sectionId: "design",
    name: "Care card and box artwork",
    assigneeId: "amara",
    start: "2026-10-01",
    due: "2026-10-08",
    after: ["signoff"],
    priority: "medium",
    memberIds: ["amara", "tomas"],
    description: "One card in the box, both sides. The box has to stack six high in the van.",
  },
  { id: "card", sectionId: "design", parentId: "box", name: "Write the care card", assigneeId: "amara", start: "2026-10-01", due: "2026-10-02" },
  { id: "net", sectionId: "design", parentId: "box", name: "Draw the box flat", assigneeId: "linnea", start: "2026-10-02", due: "2026-10-06" },
  { id: "proof", sectionId: "design", parentId: "box", name: "Check a proof with the printer", assigneeId: "tomas", due: "2026-10-08", after: ["net"] },

  { id: "glass", sectionId: "make", name: "Order brass and shade glass", assigneeId: "kenji", start: "2026-10-01", due: "2026-10-06", after: ["signoff"], priority: "high", memberIds: ["kenji", "jo"] },
  {
    id: "samples",
    sectionId: "make",
    name: "Build ten sample lamps",
    assigneeId: "kenji",
    start: "2026-10-07",
    due: "2026-10-15",
    after: ["glass"],
    priority: "high",
    memberIds: ["kenji", "priya", "jo"],
    description: "Six go to reviewers, two to the photo studio, one to the test lab and one stays on the bench.",
    notes: [
      { id: "n4", who: "kenji", at: "2026-09-18T11:20", text: "created this task", event: true },
      { id: "n5", who: "priya", at: "2026-09-24T16:32", text: "The lab wants its lamp on the 13th. Can you finish that one first?" },
    ],
  },
  { id: "cutting", sectionId: "make", parentId: "samples", name: "Cut and bend the arms", assigneeId: "kenji", start: "2026-10-07", due: "2026-10-09" },
  { id: "wiring", sectionId: "make", parentId: "samples", name: "Wire and test each one", assigneeId: "priya", start: "2026-10-12", due: "2026-10-14", after: ["cutting"] },
  { id: "labels", sectionId: "make", parentId: "samples", name: "Number the lamps", assigneeId: "priya" },
  { id: "safety", sectionId: "make", name: "Safety test at the lab", assigneeId: "priya", start: "2026-10-13", due: "2026-10-19", after: ["samples"], priority: "high", memberIds: ["priya"] },
  { id: "run", sectionId: "make", name: "First run of 400 lamps", assigneeId: "kenji", start: "2026-10-20", due: "2026-10-31", after: ["safety"], priority: "high", memberIds: ["kenji", "priya", "tomas"] },
  { id: "van", sectionId: "make", name: "Book the van to the warehouse", assigneeId: "tomas", due: "2026-10-28", priority: "low" },

  { id: "price", sectionId: "store", name: "Set the price and shipping", assigneeId: "tomas", due: "2026-09-24", done: true, priority: "medium" },
  { id: "copy", sectionId: "store", name: "Write the product page", assigneeId: "amara", start: "2026-09-28", due: "2026-10-02", priority: "medium", after: ["price"] },
  { id: "page", sectionId: "store", name: "Build the product page", assigneeId: "tomas", start: "2026-10-05", due: "2026-10-16", after: ["copy"], priority: "medium", memberIds: ["tomas", "amara"] },
  { id: "photos", sectionId: "store", name: "Photo day in the studio", assigneeId: "amara", due: "2026-10-16", after: ["samples"], priority: "medium" },
  { id: "phones", sectionId: "store", name: "Try the page on phones", assigneeId: "jo", start: "2026-10-19", due: "2026-10-22", after: ["page", "photos"], priority: "low" },
  { id: "live", sectionId: "store", name: "Product page is live", assigneeId: "tomas", due: "2026-10-26", milestone: true, after: ["phones"], priority: "high" },

  { id: "guests", sectionId: "launch", name: "Guest list for the evening", assigneeId: "jo", due: "2026-09-25", priority: "medium" },
  { id: "film", sectionId: "launch", name: "Film a day in the workshop", assigneeId: "amara", start: "2026-10-07", due: "2026-10-14", priority: "medium", memberIds: ["amara", "kenji"] },
  { id: "cut", sectionId: "launch", name: "Cut the film to 40 seconds", assigneeId: "amara", start: "2026-10-15", due: "2026-10-21", after: ["film"], priority: "low" },
  { id: "reviewers", sectionId: "launch", name: "Send lamps to six reviewers", assigneeId: "jo", start: "2026-10-19", due: "2026-10-23", after: ["samples"], priority: "high" },
  { id: "evening", sectionId: "launch", name: "Launch evening", assigneeId: "jo", due: "2026-10-29", milestone: true, after: ["live"], priority: "high", memberIds: ["jo", "amara", "kenji", "linnea", "tomas", "priya"] },

  { id: "questions", sectionId: "after", name: "Answer the first questions", assigneeId: "tomas", start: "2026-10-30", due: "2026-11-05", after: ["evening"], priority: "medium" },
  { id: "returns", sectionId: "after", name: "Count returns and repairs", assigneeId: "priya", start: "2026-11-09", due: "2026-11-13", after: ["questions"], priority: "low" },
  { id: "museum", sectionId: "after", name: "Reply to the museum shop", assigneeId: "jo", priority: "low" },
  { id: "floor", sectionId: "after", name: "Sketch a floor lamp", assigneeId: "linnea" },
  { id: "second", sectionId: "make", name: "Find a second glass maker", assigneeId: "kenji", priority: "medium" },
]

export const projects: TimelineProject[] = [
  {
    id: "lamp",
    name: "Desk lamp launch",
    color: "blue",
    ownerId: "jo",
    start: "2026-09-14",
    due: "2026-11-13",
    starred: false,
    memberIds: ["jo", "kenji", "amara", "linnea", "tomas", "priya"],
    description: "Our first lamp made start to finish in the workshop. 400 pieces, one shape, three colours, on sale from the end of October.",
    statuses: [
      {
        id: "st1",
        kind: "on-track",
        title: "Drawings done today, glass goes out Thursday",
        text: "The base and the arm are final. Colours follow on Tuesday, and that is the last thing before design is signed off.\n\nWhat I am watching:\n- The lab wants its lamp two days before all ten are ready.\n- The product page waits on one photo day.\n- We still have no second glass maker.",
        who: "jo",
        at: "2026-09-24T16:05",
      },
    ],
  },
  {
    id: "stand",
    name: "Winter market stand",
    color: "green",
    ownerId: "amara",
    start: "2026-10-12",
    due: "2026-12-20",
    memberIds: ["amara", "tomas"],
    doneCount: 3,
    taskCount: 18,
    description: "Four weekends in the square, with the lamp on the counter.",
    statuses: [{ id: "st2", kind: "at-risk", title: "No answer about the corner spot", text: "The market office has not said yes to the corner. The other spot has no power, so the lamps could not be lit.", who: "amara", at: "2026-09-22T11:30" }],
  },
  {
    id: "repair",
    name: "Repair counter",
    color: "orange",
    ownerId: "kenji",
    start: "2026-08-03",
    due: "2026-10-09",
    memberIds: ["kenji", "priya"],
    doneCount: 9,
    taskCount: 24,
    description: "A place in the shop where people bring lamps back to be fixed.",
    statuses: [{ id: "st3", kind: "off-track", title: "The bench arrives three weeks late", text: "The joiner is ill, so the bench comes on October 16 and not on September 25. We cannot open before it is here.\n\nNext step: ask the school if they can lend us one.", who: "kenji", at: "2026-09-21T09:15" }],
  },
  {
    id: "colour",
    name: "Spring colours",
    color: "pink",
    ownerId: "linnea",
    start: "2026-11-02",
    due: "2027-02-26",
    memberIds: ["linnea", "jo"],
    doneCount: 0,
    taskCount: 7,
    description: "Two new glazes for the vases and one for the lamp.",
  },
]
