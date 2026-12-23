"use client";

import { CalendarIcon } from "@/components/icons/calendar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

export default function HoverCardDemo() {
  return (
    <p className="text-ink-2">
      Reviewed by{" "}
      <HoverCard>
        <HoverCardTrigger asChild>
          <a href="#" onClick={(e) => e.preventDefault()} className="font-medium text-ink underline decoration-line-strong underline-offset-4">
            Mia Andersson
          </a>
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="flex items-start gap-3">
            <Avatar>
              <AvatarFallback>MA</AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <p className="font-medium">Mia Andersson</p>
              <p className="text-[13px] text-ink-2">Design lead. Owns the token file and the gallery.</p>
              <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-ink-2">
                <CalendarIcon className="size-3.5" />
                Joined March 2024
              </p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>{" "}
      two days ago.
    </p>
  );
}
