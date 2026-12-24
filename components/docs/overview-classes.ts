/* What the overview shares with the cards the search puts in its place. */
export const GRID = "grid gap-4 md:grid-cols-2";

/* The filter above the cards is a row of radio buttons, and these hide what it leaves out. So it needs no script. */
export const HIDDEN = {
  free: "group-has-[[value=pro]:checked]/overview:hidden",
  pro: "group-has-[[value=free]:checked]/overview:hidden",
};
