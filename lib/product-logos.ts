/*
 * The logo of each product: a mark on a tile in the colours of its app. A mark is one idea in two parts, a body and
 * a stone, as in Plain's own. It is drawn on a 32 grid and fills it from about 2 to 30. The body is `currentColor` and
 * the stone `var(--stone)`, so a mark in one colour sets both the same.
 */
export type ProductLogo = { tile: string; body: string; stone: string; shapes: string };

export const PRODUCT_LOGOS: Record<string, ProductLogo> = {
  /* A smaller page of talk rests in a larger one: the question, and the answer around it. */
  "ai-assistant-app": { tile: "#1d4fdb", body: "#ffffff", stone: "#a9c4ff", shapes: `<path d="M14.5 2A12.5 12.5 0 0 0 2 14.5V25.5A1.5 1.5 0 0 0 3.5 27H11.2A10.6 10.6 0 0 1 21.4 13.4C23.2 13 25 13.2 26.7 13.9A12.5 12.5 0 0 0 14.5 2Z" fill="currentColor"/><g transform="rotate(0)"><path d="M21.4 15.2A7.4 7.4 0 0 0 21.4 30H27.400000000000002A1.4 1.4 0 0 0 28.8 28.6V22.6A7.4 7.4 0 0 0 21.4 15.2Z" fill="var(--stone)"/></g>` },
  /* A block goes up, and its trail shows where it was. */
  "developer-cloud": { tile: "#e8e8ec", body: "#141414", stone: "#7a00e6", shapes: `<path d="M16.6 2H30V15.4H16.6Z" fill="var(--stone)"/><path d="M9.3 2H13.4V18.6H30V22.7H9.3Z" fill="currentColor"/><path d="M2 2H6.1V25.9H30V30H2Z" fill="currentColor"/>` },
  /* A dot to pick, and the tick it turns into. */
  "forms-and-surveys-app": { tile: "#4a2358", body: "#f3ddfb", stone: "#ff9ec4", shapes: `<circle cx="7.8" cy="19.6" r="4.8" fill="var(--stone)"/><path d="M16.2 25L27 7.4" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` },
  /* Four quarters that grow all the way round. */
  "product-analytics-app": { tile: "#bfe0fb", body: "#12263c", stone: "#ff7a1a", shapes: `<path d="M15.5 18.299999999999997V24.299999999999997A6 6 0 0 0 21.5 18.299999999999997Z" fill="currentColor"/><path d="M13.7 18.299999999999997V27.299999999999997A9 9 0 0 1 4.699999999999999 18.299999999999997Z" fill="currentColor"/><path d="M13.7 16.5V4.699999999999999A11.8 11.8 0 0 0 1.8999999999999986 16.5Z" fill="currentColor"/><path d="M15.5 16.5V1.6999999999999993A14.8 14.8 0 0 1 30.3 16.5Z" fill="var(--stone)"/>` },
  /* A coin in the top of a purse. */
  "business-account-app": { tile: "#0e5a41", body: "#e9f5ee", stone: "#f0bd4e", shapes: `<circle cx="16" cy="10.4" r="7" fill="var(--stone)"/><path d="M3.6 8H5.4A1.6 1.6 0 0 1 7 9.6V10.4A9 9 0 0 0 25 10.4V9.6A1.6 1.6 0 0 1 26.6 8H28.4A1.6 1.6 0 0 1 30 9.6V23A6 6 0 0 1 24 29H8A6 6 0 0 1 2 23V9.6A1.6 1.6 0 0 1 3.6 8Z" fill="currentColor"/>` },
  /* A person who is also a padlock. */
  "user-accounts-app": { tile: "#6c47ff", body: "#ffffff", stone: "#c3b4ff", shapes: `<path d="M8 19V10.8A8 8 0 0 1 24 10.8V19" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="11" r="4" fill="var(--stone)"/><path d="M10.5 18.2H21.5A8 8 0 0 1 29 26.2V28.4A1.6 1.6 0 0 1 27.4 30H4.6A1.6 1.6 0 0 1 3 28.4V26.2A8 8 0 0 1 10.5 18.2Z" fill="currentColor"/>` },
  /* Three things that hang on a wall. */
  "inspiration-gallery": { tile: "#f1ebe3", body: "#171412", stone: "#e2603a", shapes: `<g transform="matrix(-1 0 0 1 32 0)"><path d="M2 28.5V11.5A8 8 0 0 1 18 11.5V28.5A1.5 1.5 0 0 1 16.5 30H3.5A1.5 1.5 0 0 1 2 28.5Z" fill="currentColor"/><circle cx="25.2" cy="10.4" r="4.9" fill="var(--stone)"/><path d="M21.8 17.3H28.6A1.5 1.5 0 0 1 30.1 18.8V28.5A1.5 1.5 0 0 1 28.6 30H21.8A1.5 1.5 0 0 1 20.3 28.5V18.8A1.5 1.5 0 0 1 21.8 17.3Z" fill="currentColor"/></g>` },
  /* Woven lines, with the one thing found among them. */
  "code-review-app": { tile: "#171717", body: "#ffffff", stone: "#2be9a0", shapes: `<rect x="2" y="2" width="18.4" height="6.6" rx="1.6" fill="currentColor"/><rect x="23.4" y="2" width="6.6" height="18.4" rx="1.6" fill="currentColor"/><rect x="11.6" y="23.4" width="18.4" height="6.6" rx="1.6" fill="currentColor"/><rect x="2" y="11.6" width="6.6" height="18.4" rx="1.6" fill="currentColor"/><rect x="11.4" y="11.4" width="9.2" height="9.2" rx="1.6" fill="var(--stone)"/>` },
  /* A medical cross that is a person. */
  "clinic-notes-app": { tile: "#f3dcd6", body: "#4c2934", stone: "#d9566a", shapes: `<circle cx="16" cy="6.6" r="4.6" fill="var(--stone)"/><path d="M7.4 13H24.6a3.5 3.5 0 0 1 0 7H22.3a2.8 2.8 0 0 0-2.8 2.8V26.5a3.5 3.5 0 0 1-7 0V22.8a2.8 2.8 0 0 0-2.8-2.8H7.4a3.5 3.5 0 0 1 0-7Z" fill="currentColor"/>` },
  /* One coin in two halves, on its way from one side to the other. */
  "payments-app": { tile: "#ffd93b", body: "#14181b", stone: "#ffffff", shapes: `<g transform="rotate(-45 16 16)"><path d="M15 1.5A11.5 11.5 0 0 0 15 24.5Z" fill="currentColor"/><path d="M17 7.5A11.5 11.5 0 0 1 17 30.5Z" fill="var(--stone)"/></g>` },
  /* A chair that is taken. */
  "booking-app": { tile: "#dcd6ff", body: "#3a27b0", stone: "#ff7a59", shapes: `<path d="M6 4V28.5M6 20.5H26V28.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="15.8" cy="10.8" r="6.1" fill="var(--stone)"/>` },
};
