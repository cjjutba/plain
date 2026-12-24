import { expect, test } from "vitest";

import { DAY, dragTo, likeBefore, MINUTE, onTheWall, pullEnd, shift, stack, times, toMoments, toMs, toTime } from "@/lib/event-time";

const night = { start: "2026-12-22T22:00", end: "2026-12-23T02:00" };
const at = toMs;

test("the end of an overnight event follows the pointer past midnight", () => {
  expect(pullEnd(night, at("2026-12-23T02:00"), at("2026-12-23T02:30"))).toEqual({ start: "2026-12-22T22:00", end: "2026-12-23T02:30" });
  expect(pullEnd(night, at("2026-12-23T02:00"), at("2026-12-22T23:00"))).toEqual({ start: "2026-12-22T22:00", end: "2026-12-22T23:00" });
});

test("an event keeps some length, and stays under a day", () => {
  const short = { start: "2026-12-22T10:00", end: "2026-12-22T11:00" };
  expect(pullEnd(short, at("2026-12-22T11:00"), at("2026-12-22T08:00")).end).toBe("2026-12-22T10:15");
  expect(pullEnd(short, at("2026-12-22T11:00"), at("2026-12-24T11:00")).end).toBe("2026-12-23T09:45");
});

test("dragging the part after midnight keeps the start on the day before", () => {
  expect(dragTo(night, at("2026-12-23T01:00"), at("2026-12-23T01:15"))).toEqual({ start: "2026-12-22T22:15", end: "2026-12-23T02:15" });
  expect(dragTo(night, at("2026-12-23T01:00"), at("2026-12-24T01:00"))).toEqual({ start: "2026-12-23T22:00", end: "2026-12-24T02:00" });
});

test("the start does not slip to the day before the one under the pointer", () => {
  const e = { start: "2026-12-22T10:00", end: "2026-12-22T11:00" };
  expect(dragTo(e, at("2026-12-22T10:45"), at("2026-12-22T00:10")).start).toBe("2026-12-22T00:00");
});

test("holding an event without moving it changes nothing", () => {
  const odd = { start: "2026-12-22T09:10", end: "2026-12-22T09:20" };
  expect(dragTo(odd, at("2026-12-22T09:12"), at("2026-12-22T09:13"))).toEqual(odd);
  expect(pullEnd(odd, at("2026-12-22T09:20"), at("2026-12-22T09:20"))).toEqual(odd);
});

test("a time with a zone shows as the clock in the calendar's zone", () => {
  const show = (start: string, zone: string) => onTheWall({ start, end: start }, zone)?.start;
  expect(show("2026-12-22T09:30:00Z", "Asia/Manila")).toBe("2026-12-22T17:30");
  expect(show("2026-12-22T09:30:00.000+01:00", "America/New_York")).toBe("2026-12-22T03:30");
  expect(show("2026-12-22 23:30:00+00", "Asia/Manila")).toBe("2026-12-23T07:30");
  expect(show("2026-12-22T09:30", "Asia/Manila")).toBe("2026-12-22T09:30");
  expect(show("2026-12-22T09:30:15", "Asia/Manila")).toBe("2026-12-22T09:30");
  expect(show("2026-12-24", "Asia/Manila")).toBe("2026-12-24");
  expect(show("next Tuesday", "Asia/Manila")).toBeUndefined();
  expect(onTheWall({ start: "2026-12-22T09:30", end: undefined as unknown as string }, "UTC")).toBeNull();
});

test("moved times go back in the form they came in, also on the day the clock changes", () => {
  const next = { start: "2026-03-08T09:00", end: "2026-03-08T10:00" };
  expect(likeBefore({ start: "2026-03-07T14:00:00Z", end: "2026-03-07T15:00:00Z" }, next, "America/New_York")).toEqual({
    start: "2026-03-08T13:00:00.000Z",
    end: "2026-03-08T14:00:00.000Z",
  });
  expect(likeBefore({ start: "2026-03-07T09:00", end: "2026-03-07T10:00" }, next, "America/New_York")).toEqual(next);
});

test("two short events in a row share the width when they are drawn taller than they are", () => {
  const events = ["09:00/09:15", "09:15/09:30"].map((pair) => {
    const [start, end] = pair.split("/").map((t) => `2026-12-22T${t}`);
    return { start, end };
  });
  const day = at("2026-12-22");
  expect(stack(events, day).map((i) => i.columns)).toEqual([1, 1]);
  expect(stack(events, day, 25 * 60_000).map((i) => i.columns)).toEqual([2, 2]);
});

test("an event with no length still has a place, and a long one says its times", () => {
  const point = { start: "2026-12-22T09:00", end: "2026-12-22T09:00" };
  expect(stack([point], at("2026-12-22"))).toHaveLength(1);
  expect(times({ start: "2026-12-22T09:00", end: "2026-12-23T11:00" })).toBe("Dec 22, 9 AM to Dec 23, 11 AM");
});

test("an event dropped around a clock change keeps its end after its start", () => {
  const before = { start: "2026-01-01T00:00Z", end: "2026-01-01T01:00Z" };
  const changes = {
    "America/New_York": ["2026-03-08", "2026-11-01"],
    "Europe/Berlin": ["2026-03-29", "2026-10-25"],
    "America/Santiago": ["2026-04-04", "2026-09-05"],
    "Australia/Lord_Howe": ["2026-04-05", "2026-10-04"],
  };
  for (const [zone, days] of Object.entries(changes)) {
    for (const day of days) {
      for (let minute = 0; minute < 2 * 1440; minute += 15) {
        const next = likeBefore(before, { start: toTime(toMs(day) + minute * MINUTE), end: toTime(toMs(day) + (minute + 30) * MINUTE) }, zone);
        if (Date.parse(next.end) <= Date.parse(next.start)) expect.fail(`${zone}: ${next.start} to ${next.end}`);
      }
    }
  }
  expect(likeBefore(before, { start: "2026-03-29T02:45", end: "2026-03-29T03:15" }, "Europe/Berlin")).toEqual({ start: "2026-03-29T01:45:00.000Z", end: "2026-03-29T02:15:00.000Z" });
});

test("in the hour the clock repeats an event keeps its length and its moment", () => {
  const event = { start: "2026-11-01T05:30:00Z", end: "2026-11-01T06:15:00Z" };
  const zone = "America/New_York";
  const wall = onTheWall(event, zone)!;
  expect(wall).toEqual({ start: "2026-11-01T01:30", end: "2026-11-01T02:15" });
  expect(likeBefore(event, wall, zone)).toEqual(event);
  expect(likeBefore(event, shift(wall, DAY), zone)).toEqual({ start: "2026-11-02T06:30:00.000Z", end: "2026-11-02T07:15:00.000Z" });
});

test("only times without a zone become moments", () => {
  expect(toMoments({ title: "Call", start: "2026-12-22T09:00", end: "2026-12-22T10:00" }, "Asia/Manila")).toEqual({ title: "Call", start: "2026-12-22T01:00:00.000Z", end: "2026-12-22T02:00:00.000Z" });
  const days = { start: "2026-12-22", end: "2026-12-24" };
  expect(toMoments(days, "Asia/Manila")).toEqual(days);
  const zoned = { start: "2026-12-22T09:00:00+08:00", end: "2026-12-22T10:00:00+08:00" };
  expect(toMoments(zoned, "America/New_York")).toEqual(zoned);
  expect(toMoments({ title: "Call", start: undefined }, "Asia/Manila")).toEqual({ title: "Call" });
});

test("a time the clock skips lands after the change, also west of UTC", () => {
  /* 2:30 AM is not on the clock that night in New York. It becomes 3:30 AM. */
  expect(toMoments({ start: "2026-03-08T02:30", end: "2026-03-08T04:30" }, "America/New_York")).toEqual({ start: "2026-03-08T07:30:00.000Z", end: "2026-03-08T08:30:00.000Z" });
});

test("an event moved to a time the clock skips keeps its length", () => {
  const event = { start: "2026-03-07T14:00:00Z", end: "2026-03-07T16:00:00Z" };
  expect(likeBefore(event, { start: "2026-03-08T02:30", end: "2026-03-08T04:30" }, "America/New_York")).toEqual({ start: "2026-03-08T07:30:00.000Z", end: "2026-03-08T09:30:00.000Z" });
});

test("in the hour the clock repeats, a side nobody pulled stays the moment it was", () => {
  const zone = "America/New_York";
  /* The second 1:30 AM of that night. */
  const event = { start: "2026-11-01T06:30:00Z", end: "2026-11-01T07:30:00Z" };
  const wall = onTheWall(event, zone)!;
  expect(likeBefore(event, { ...wall, end: "2026-11-01T03:00" }, zone)).toEqual({ start: event.start, end: "2026-11-01T08:00:00.000Z" });
  /* The new end is a time that night has twice. It still comes after the start. */
  expect(likeBefore(event, { ...wall, end: "2026-11-01T01:45" }, zone)).toEqual({ start: event.start, end: "2026-11-01T06:45:00.000Z" });
});
