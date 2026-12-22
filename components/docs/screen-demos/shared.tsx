"use client";

import { Fragment, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { toast } from "@/components/ui/toast";

/** Stands in for a server. */
export const later = (ms = 900) => new Promise<void>((done) => setTimeout(done, ms));

/*
 * The screens are one small app. A link in one of them goes to the next
 * inside the same window, so the frame on a screen's page is that app too.
 */
export const ROUTES: Record<string, string> = {
  "/overview": "/view/overview-screen",
  "/inbox": "/view/inbox-screen",
  "/issues": "/view/issues-screen",
  "/board": "/view/board-screen",
  "/projects": "/view/projects-screen",
  "/calendar": "/view/calendar-screen",
  "/ask": "/view/ask-screen",
  "/settings": "/view/settings-screen",
  "/settings/members": "/view/settings-screen?page=members",
  "/settings/billing": "/view/settings-screen?page=billing",
  "/plans": "/view/plans-screen",
  "/sign-in": "/view/sign-in-screen",
  "/welcome": "/view/onboarding-screen",
};

export function useGo() {
  const router = useRouter();
  return (href: string) => {
    if (href.startsWith("/ask/")) return router.push("/view/chat-screen");
    if (href.startsWith("/issues/")) return router.push(`/view/issue-detail-screen?id=${href.slice(8)}`);
    /* A project is its issues. */
    if (href.startsWith("/projects/")) return router.push("/view/issues-screen");
    if (href === "#") return;
    /* Anything else is a page the demo does not have, which has a screen too. */
    router.push(ROUTES[href] ?? "/view/status-screen");
  };
}

export const search = () => toast("Open your command menu here");

/*
 * Next keeps a page you left and shows it again as it was. A new key each
 * time it hides makes the screen read the data above when you come back.
 */
export function Fresh({ children }: { children: React.ReactNode }) {
  const [visit, setVisit] = useState(0);
  useEffect(() => () => setVisit((n) => n + 1), []);
  return <Fragment key={visit}>{children}</Fragment>;
}

/** Opens an item at the start on a wide window only, so a phone starts on the list. Null until it knows. */
export function useWide() {
  const [wide, setWide] = useState<boolean | null>(null);
  useEffect(() => {
    queueMicrotask(() => setWide(window.matchMedia("(min-width: 1024px)").matches));
  }, []);
  return wide;
}

/* The links around the sign in pages. They are plain links, so they stay in the frame. */
export const AROUND = { homeHref: "#", helpHref: "#", termsHref: "#", privacyHref: "#" };

export const FORGOT = "/view/forgot-password-screen";

export const SIGN_UP = "/view/sign-up-screen";

export const SIGN_IN = "/view/sign-in-screen";

export async function checkCode(code: string) {
  await later();
  if (code !== "123456") return "That code is wrong. In this demo it is 123456.";
}
