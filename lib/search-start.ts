/* What the search shows before anyone types, by address. */
export type StartLook = "marks" | "cards" | "chips" | "glyphs";
export const START_GROUPS: { id: "products" | "screens" | "components" | "icons"; look: StartLook; hrefs: string[] }[] = [
  { id: "products", look: "marks", hrefs: ["ai-assistant-app", "developer-cloud", "product-analytics-app", "business-account-app", "payments-app"].map((slug) => `/products/${slug}`) },
  { id: "screens", look: "cards", hrefs: ["auth", "onboarding", "billing", "booking"].map((id) => `/screens/${id}`) },
  { id: "components", look: "chips", hrefs: ["button", "dialog", "calendar", "data-table", "command", "date-picker", "toast"].map((name) => `/components/${name}`) },
  { id: "icons", look: "glyphs", hrefs: ["home", "search", "bell", "mail", "calendar", "heart", "star", "lock", "camera", "cloud", "rocket", "gift"].map((name) => `/icons/${name}`) },
];
export const START: readonly string[] = START_GROUPS.flatMap((group) => group.hrefs);
