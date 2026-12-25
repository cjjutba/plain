"use client";

import { useRef } from "react";

import { DialogContent } from "@/components/ui/dialog";

/** Closing gives the focus back to what opened the window. There is no trigger inside it that could. */
export function WindowContent(props: React.ComponentProps<typeof DialogContent>) {
  const from = useRef<Element | null>(null);
  return (
    <DialogContent
      onOpenAutoFocus={() => {
        from.current = document.activeElement;
      }}
      onCloseAutoFocus={(e) => {
        e.preventDefault();
        if (from.current instanceof HTMLElement) from.current.focus();
      }}
      {...props}
    />
  );
}
