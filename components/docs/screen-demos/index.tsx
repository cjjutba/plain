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
  "auth-screen": dynamic(() => import("./auth-screen")),
  "pill-auth-screen": dynamic(() => import("./pill-auth-screen")),
  "grid-auth-screen": dynamic(() => import("./grid-auth-screen")),
  "panel-auth-screen": dynamic(() => import("./panel-auth-screen")),
  "wave-auth-screen": dynamic(() => import("./wave-auth-screen")),
  "sky-auth-screen": dynamic(() => import("./sky-auth-screen")),
  "gallery-auth-screen": dynamic(() => import("./gallery-auth-screen")),
  "circuit-auth-screen": dynamic(() => import("./circuit-auth-screen")),
  "lattice-auth-screen": dynamic(() => import("./lattice-auth-screen")),
  "dialog-auth-screen": dynamic(() => import("./dialog-auth-screen")),
  "lilac-auth-screen": dynamic(() => import("./lilac-auth-screen")),
  "overview-screen": dynamic(() => import("./overview-screen")),
  "issues-screen": dynamic(() => import("./issues-screen")),
  "settings-screen": dynamic(() => import("./settings-screen")),
  "ask-screen": dynamic(() => import("./ask-screen")),
  "chat-screen": dynamic(() => import("./chat-screen")),
  "inbox-screen": dynamic(() => import("./inbox-screen")),
  "issue-detail-screen": dynamic(() => import("./issue-detail-screen")),
  "board-screen": dynamic(() => import("./board-screen")),
  "calendar-screen": dynamic(() => import("./calendar-screen")),
  "projects-screen": dynamic(() => import("./projects-screen")),
  "preview-onboarding-screen": dynamic(() => import("./preview-onboarding-screen")),
  "focus-onboarding-screen": dynamic(() => import("./focus-onboarding-screen")),
  "paper-onboarding-screen": dynamic(() => import("./paper-onboarding-screen")),
  "plum-onboarding-screen": dynamic(() => import("./plum-onboarding-screen")),
  "chunky-onboarding-screen": dynamic(() => import("./chunky-onboarding-screen")),
  "rail-onboarding-screen": dynamic(() => import("./rail-onboarding-screen")),
  "deck-onboarding-screen": dynamic(() => import("./deck-onboarding-screen")),
  "lime-onboarding-screen": dynamic(() => import("./lime-onboarding-screen")),
  "tiles-onboarding-screen": dynamic(() => import("./tiles-onboarding-screen")),
  "mosaic-onboarding-screen": dynamic(() => import("./mosaic-onboarding-screen")),
  "peach-onboarding-screen": dynamic(() => import("./peach-onboarding-screen")),
  "slides-onboarding-screen": dynamic(() => import("./slides-onboarding-screen")),
  "coral-onboarding-screen": dynamic(() => import("./coral-onboarding-screen")),
  "neon-onboarding-screen": dynamic(() => import("./neon-onboarding-screen")),
  "midnight-onboarding-screen": dynamic(() => import("./midnight-onboarding-screen")),
  "onboarding-screen": dynamic(() => import("./onboarding-screen")),
  "plans-screen": dynamic(() => import("./plans-screen")),
  "status-screen": dynamic(() => import("./status-screen")),
};

/** The live screen, for /view/<name>, by registry name. */
export function ScreenDemo({ name }: { name: string }) {
  const Preview = DEMOS[name];
  return Preview ? <Preview /> : null;
}
