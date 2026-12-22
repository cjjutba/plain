"use client";

import { CalendarScreen } from "@/components/screens/calendar-screen";

import { SHELL } from "../samples/shell";
import { EVENTS, ME, TODAY } from "../samples/work";
import { Fresh, later, search, useGo } from "./shared";

let events = EVENTS;

function CalendarDemo() {
  const go = useGo();
  return (
    <CalendarScreen
      defaultEvents={events}
      defaultDate={TODAY}
      me={ME}
      onCreate={async () => {
        await later(400);
        return { id: `e${Date.now()}` };
      }}
      onUpdate={() => later(300)}
      onDelete={() => later(300)}
      onRestore={() => later(300)}
      onChange={(next) => {
        events = next;
      }}
      onNavigate={go}
      onSearch={search}
      shell={SHELL}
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
