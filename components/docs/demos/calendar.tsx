"use client";

import { useState, useSyncExternalStore } from "react";

import { Calendar } from "@/components/ui/calendar";

/* The build writes this page once, so "today" comes from the browser after load. */
const subscribe = () => () => {};

function useToday() {
  const key = useSyncExternalStore(
    subscribe,
    () => new Date().toDateString(),
    () => "Tue Dec 22 2026",
  );
  return new Date(key);
}

export default function CalendarDemo() {
  const today = useToday();
  const [day, setDay] = useState<Date | undefined>(new Date(2026, 11, 24));
  return (
    <Calendar
      mode="single"
      today={today}
      defaultMonth={new Date(2026, 11)}
      selected={day}
      onSelect={setDay}
      className="rounded-xl border border-line bg-surface shadow-card"
    />
  );
}
