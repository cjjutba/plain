"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/*
 * One module per demo, loaded by name. A page that shows one block gets the
 * code of that block and not of the others.
 * This file has to stay a client component. A server page that imports the
 * list would send every one of them.
 */
const DEMOS: Record<string, ComponentType> = {
  "app-shell": dynamic(() => import("./app-shell")),
  "page-header": dynamic(() => import("./page-header")),
  "sign-in": dynamic(() => import("./sign-in")),
  "verify-code": dynamic(() => import("./verify-code")),
  "provider-buttons": dynamic(() => import("./provider-buttons")),
  "email-sign-in": dynamic(() => import("./email-sign-in")),
  "sign-up": dynamic(() => import("./sign-up")),
  "forgot-password": dynamic(() => import("./forgot-password")),
  "check-email": dynamic(() => import("./check-email")),
  "auth-layout": dynamic(() => import("./auth-layout")),
  "settings-group": dynamic(() => import("./settings-group")),
  billing: dynamic(() => import("./billing")),
  "api-keys": dynamic(() => import("./api-keys")),
  "setup-checklist": dynamic(() => import("./setup-checklist")),
  "activity-feed": dynamic(() => import("./activity-feed")),
  "chat-composer": dynamic(() => import("./chat-composer")),
  "detail-panel": dynamic(() => import("./detail-panel")),
  "notification-panel": dynamic(() => import("./notification-panel")),
  "create-workspace": dynamic(() => import("./create-workspace")),
  board: dynamic(() => import("./board")),
  "event-calendar": dynamic(() => import("./event-calendar")),
  comments: dynamic(() => import("./comments")),
  "plan-picker": dynamic(() => import("./plan-picker")),
  "danger-zone": dynamic(() => import("./danger-zone")),
  analytics: dynamic(() => import("./analytics")),
  "chat-thread": dynamic(() => import("./chat-thread")),
  "agent-steps": dynamic(() => import("./agent-steps")),
  "approval-card": dynamic(() => import("./approval-card")),
  "team-members": dynamic(() => import("./team-members")),
  "filter-table": dynamic(() => import("./filter-table")),
};

/** The live block, for /view/<name>, by registry name. */
export function BlockDemo({ name }: { name: string }) {
  const Preview = DEMOS[name];
  return Preview ? <Preview /> : null;
}
