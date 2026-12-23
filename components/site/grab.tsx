"use client";

import { useEffect } from "react";

/** React Grab, from the installed package. Development only: a build leaves the import out. */
export function Grab() {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") void import("react-grab");
  }, []);
  return null;
}
