"use client";

import { CalendarScreen, type TeamEvent } from "@/components/screens/calendar-screen";

import { Fresh, search, useGo } from "./shared";

let events: TeamEvent[] | undefined;

function CalendarDemo() {
  const go = useGo();
  return (
    <CalendarScreen
      defaultEvents={events}
      onChange={(next) => {
        events = next;
      }}
      onNavigate={go}
      onSearch={search}
    />
  );
}

export default function CalendarScreenPreview() {
  return (
    <Fresh>
      <CalendarDemo />
    </Fresh>
  );
}
