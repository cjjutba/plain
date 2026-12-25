"use client";

import { useRef } from "react";

import { useCloseOnLeave } from "@/components/site/leave";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

import { SignIn } from "./sign-in";
import type { Join } from "./who";

/** Joining without leaving the page. The page /signin is the same, for the links in emails. */
export function JoinWindow({ open, onOpenChange, what }: { open: boolean; onOpenChange: (open: boolean) => void; what: Join }) {
  const from = useRef<Element | null>(null);
  useCloseOnLeave(open, onOpenChange);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="p-7 sm:max-w-[420px] sm:p-9"
        onOpenAutoFocus={() => {
          from.current = document.activeElement;
        }}
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          if (from.current instanceof HTMLElement) from.current.focus();
        }}
      >
        <DialogTitle className="sr-only">Join or sign in</DialogTitle>
        <DialogDescription className="sr-only">With Google, or with a code in an email.</DialogDescription>
        <SignIn title={what.title} text={what.text} wish={what.wish} />
      </DialogContent>
    </Dialog>
  );
}
