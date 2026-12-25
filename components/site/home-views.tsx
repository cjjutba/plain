"use client";

import { useLayoutEffect } from "react";

import { useWho } from "./account/who";

/**
 * Keeps the home page right when someone signs in or out while it is open. Before that,
 * MEMBER_SCRIPT in the head has picked the view, so nobody sees the other one first.
 */
export function HomeViews() {
  const member = useWho() !== "visitor";
  useLayoutEffect(() => {
    document.documentElement.toggleAttribute("data-member", member);
  }, [member]);
  return null;
}
