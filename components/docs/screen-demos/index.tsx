"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/*
 * One module per demo, loaded by name. A page that shows one screen gets the
 * code of that screen and not of the others.
 * This file has to stay a client component. A server page that imports the
 * list would send every one of them.
 */
const DEMOS: Record<string, ComponentType> = {
  "overview-screen": dynamic(() => import("./overview-screen")),
  "issues-screen": dynamic(() => import("./issues-screen")),
  "settings-screen": dynamic(() => import("./settings-screen")),
  "ask-screen": dynamic(() => import("./ask-screen")),
  "chat-screen": dynamic(() => import("./chat-screen")),
  "sign-in-screen": dynamic(() => import("./sign-in-screen")),
  "email-sign-in-screen": dynamic(() => import("./email-sign-in-screen")),
  "split-sign-in-screen": dynamic(() => import("./split-sign-in-screen")),
  "sign-up-screen": dynamic(() => import("./sign-up-screen")),
  "forgot-password-screen": dynamic(() => import("./forgot-password-screen")),
  "check-email-screen": dynamic(() => import("./check-email-screen")),
  "inbox-screen": dynamic(() => import("./inbox-screen")),
  "issue-detail-screen": dynamic(() => import("./issue-detail-screen")),
  "board-screen": dynamic(() => import("./board-screen")),
  "calendar-screen": dynamic(() => import("./calendar-screen")),
  "projects-screen": dynamic(() => import("./projects-screen")),
  "onboarding-screen": dynamic(() => import("./onboarding-screen")),
  "plans-screen": dynamic(() => import("./plans-screen")),
  "status-screen": dynamic(() => import("./status-screen")),
};

/** The live screen, for /view/<name>, by registry name. */
export function ScreenDemo({ name }: { name: string }) {
  const Preview = DEMOS[name];
  return Preview ? <Preview /> : null;
}
