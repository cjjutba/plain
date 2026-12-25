"use client";

import { useLayoutEffect } from "react";

import { useWho, whoNow } from "./account/who";

/**
 * Keeps the home page right when someone signs in or out while it is open. Before that,
 * MEMBER_SCRIPT in the head has picked the view, so nobody sees the other one first.
 */
export function HomeViews() {
  const who = useWho();
  useLayoutEffect(() => {
    /* The first `who` is always a visitor, because the page is a file. So this asks again, and the library never blinks. */
    document.documentElement.toggleAttribute("data-member", whoNow() !== "visitor");
  }, [who]);
  return null;
}
