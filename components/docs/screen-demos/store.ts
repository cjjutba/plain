import { COMMENTS, ISSUES } from "@/components/screens/issues-screen";

/*
 * Stands in for a database, until the page reloads. The demos share this
 * module, so what you change in one of them is there in the next.
 */
export const store = {
  issues: ISSUES,
  comments: COMMENTS,
  asked: "",
};
