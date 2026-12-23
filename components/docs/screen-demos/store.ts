import { COMMENTS, ISSUES, ME } from "../samples/work";
import { later } from "./shared";

/*
 * Stands in for a database, until the page reloads. The demos share this
 * module, so what you change in one of them is there in the next.
 */
export const store = {
  issues: ISSUES,
  comments: COMMENTS,
  asked: "",
};

/** Saves a new issue, and answers the id the server gives it. */
export async function createIssue() {
  await later(400);
  return { id: `PLN-${Math.max(0, ...store.issues.map((i) => Number(i.id.slice(4)) || 0)) + 1}` };
}

/** Saves a comment, and answers it. */
export async function saveComment(issue: string, text: string) {
  await later(400);
  const comment = { id: `c${Date.now()}`, issue, who: ME, text, time: "Just now" };
  store.comments = [...store.comments, comment];
  return comment;
}
