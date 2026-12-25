"use client";

import { createContext, useContext, useState } from "react";

const Paused = createContext<[boolean, (paused: boolean) => void]>([false, () => {}]);

/** Around the top of the home page, so one button stops everything there that moves by itself. */
export function HeroMotion({ children }: { children: React.ReactNode }) {
  return <Paused value={useState(false)}>{children}</Paused>;
}

export const useHeroPaused = () => useContext(Paused);
