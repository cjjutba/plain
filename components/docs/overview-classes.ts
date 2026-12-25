/* What the overview shares with the cards the search puts in its place. */
export const GRID = "grid gap-4 md:grid-cols-2 3xl:grid-cols-3 4xl:grid-cols-4";

/* The filter above the cards is a row of radio buttons, and these hide what it leaves out. So it needs no script. */
export const HIDDEN = {
  free: "group-has-[[value=pro]:checked]/overview:hidden",
  pro: "group-has-[[value=free]:checked]/overview:hidden",
};

/* A wide window has more cards in a row. The page carries enough for the widest one, and these hide what would start another row. */
export const ROWS = {
  1: "max-3xl:[&>:nth-child(n+3)]:hidden 3xl:max-4xl:[&>:nth-child(n+4)]:hidden",
  2: "max-3xl:[&>:nth-child(n+5)]:hidden 3xl:max-4xl:[&>:nth-child(n+7)]:hidden",
};
