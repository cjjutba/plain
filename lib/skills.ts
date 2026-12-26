/*
 * The skills in Plain Pro: files that teach a coding agent. They are paid, so this repository
 * has their names and our own words about them, never a line of what is in them.
 */
export type Skill = { id: string; title: string; /** One line for the page. */ text: string; /** Search words of its own. */ words: string };

export const SKILLS: Skill[] = [
  { id: "kill-ai-slop", title: "Kill AI slop", text: "Replaces the generic look with your product.", words: "generic template gradient emoji clean fix redesign" },
  { id: "design-rules", title: "Design rules", text: "New pages match the ones you have.", words: "spacing type colour color layout consistent style" },
  { id: "build-a-screen", title: "Build a screen", text: "Loading, empty, failed and saving included.", words: "page create new loading empty error state" },
  { id: "test-like-a-real-user", title: "Test like a real user", text: "Tries it by keyboard, on a phone, in light and dark.", words: "testing check browser accessibility mobile" },
];

/**
 * What we measured: three requests to two Claude models, without the skills and with them.
 * Every number is from that test. The keyboard was tried on four of the six pages.
 */
export const RESULTS: { title: string; without: number; with: number; of: number }[] = [
  { title: "Keep your place by keyboard", without: 0, with: 4, of: 4 },
  { title: "Work in dark mode", without: 3, with: 6, of: 6 },
  { title: "Have text you can read", without: 4, with: 6, of: 6 },
  { title: "Fit a phone", without: 5, with: 6, of: 6 },
];
