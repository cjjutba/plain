"use client";

import dynamic from "next/dynamic";
import { Suspense, type ComponentType } from "react";

import { ViewReady } from "@/components/site/view-talk";

/*
 * One module per demo, loaded by name. A page that shows one screen gets the
 * code of that screen and not of the others.
 * This file has to stay a client component. A server page that imports the
 * list would send every one of them.
 */
const DEMOS: Record<string, ComponentType> = {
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
  "focus-issues-screen": dynamic(() => import("./focus-issues-screen")),
  "thread-issue-screen": dynamic(() => import("./thread-issue-screen")),
  "wallpaper-board-screen": dynamic(() => import("./wallpaper-board-screen")),
  "rainbow-projects-screen": dynamic(() => import("./rainbow-projects-screen")),
  "charcoal-timeline-screen": dynamic(() => import("./charcoal-timeline-screen")),
  "pastel-calendar-screen": dynamic(() => import("./pastel-calendar-screen")),
  "paper-docs-screen": dynamic(() => import("./paper-docs-screen")),
  "record-crm-screen": dynamic(() => import("./record-crm-screen")),
  "plum-chat-screen": dynamic(() => import("./plum-chat-screen")),
  "orchid-mail-screen": dynamic(() => import("./orchid-mail-screen")),
  "linen-support-screen": dynamic(() => import("./linen-support-screen")),
  "stone-files-screen": dynamic(() => import("./stone-files-screen")),
  "violet-analytics-screen": dynamic(() => import("./violet-analytics-screen")),
  "apricot-table-screen": dynamic(() => import("./apricot-table-screen")),
  "counter-orders-screen": dynamic(() => import("./counter-orders-screen")),
  "meadow-home-screen": dynamic(() => import("./meadow-home-screen")),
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
};

/** The live screen, for /view/<name>, by registry name. It reads ?step= or ?view= from the address, which a page can only do inside a Suspense. */
export function ScreenDemo({ name }: { name: string }) {
  const Preview = DEMOS[name];
  return (
    <Suspense>
      {Preview && <Preview />}
      <ViewReady />
    </Suspense>
  );
}
