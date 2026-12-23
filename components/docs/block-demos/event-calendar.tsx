"use client";

import { EventCalendar } from "@/components/blocks/event-calendar";
import { toast } from "@/components/ui/toast";

import { EVENTS, TODAY } from "../samples/work";
import { later } from "./shared";

export default function EventCalendarPreview() {
  return (
    <main className="flex h-dvh flex-col bg-page">
      <EventCalendar
        defaultEvents={EVENTS}
        defaultDate={TODAY}
        onMove={() => later(300)}
        onOpen={() => toast("Open the event here")}
        onPick={(span) => toast("Open your form for a new event here", { description: span.start.replace("T", " at ") })}
        className="flex-1 p-4 sm:p-6"
      />
    </main>
  );
}
