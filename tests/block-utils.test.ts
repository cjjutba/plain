import { expect, test, vi } from "vitest";

import { attempt, followLink, formatDate, initials, localDay, minorUnits, money, newId } from "@/lib/block-utils";

test("initials take the first and the last word", () => {
  expect(initials("Jo Rivera")).toBe("JR");
  expect(initials("  Maria  Clara de la Cruz ")).toBe("MC");
  expect(initials("Acme")).toBe("A");
  expect(initials("")).toBe("");
});

test("money uses the decimals of the currency", () => {
  expect(money(4800, "USD")).toBe("$48.00");
  expect(money(4800, "JPY")).toBe("¥4,800");
  expect(minorUnits("KWD")).toBe(1000);
  expect(money(150_000_00, "USD", { notation: "compact", maximumFractionDigits: 1 })).toBe("$150K");
});

test("money keeps each language, currency and set of options apart", () => {
  for (let again = 0; again < 2; again += 1) {
    expect(money(150050, "USD")).toBe("$1,500.50");
    expect(money(150050, "EUR")).toBe("€1,500.50");
    expect(money(150050, "EUR", { locale: "de-DE" })).toBe("1.500,50\u00a0€");
    expect(money(150050, "USD", { maximumFractionDigits: 0 })).toBe("$1,501");
    expect(money(150050, "USD", { notation: "compact", maximumFractionDigits: 1 })).toBe("$1.5K");
    expect(money(150000, "USD", { minimumFractionDigits: 0 })).toBe("$1,500");
    expect(() => money(100, "not a currency")).toThrow(RangeError);
    expect(() => minorUnits("not a currency")).toThrow(RangeError);
  }
});

test("money makes a formatter once, not once for each amount", () => {
  const made = vi.spyOn(Intl, "NumberFormat");
  try {
    for (let n = 0; n < 500; n += 1) money(n, "CHF", { minimumFractionDigits: 0 });
    expect(made.mock.calls.length).toBeLessThanOrEqual(2);
    /* Far more currencies than it keeps, and it is still right. */
    const code = (n: number) => `Q${String.fromCharCode(65 + (n % 26), 65 + Math.floor(n / 26))}`;
    for (let n = 0; n < 300; n += 1) expect(money(1200, code(n))).toContain("12.00");
    expect(money(4800, "JPY")).toBe("¥4,800");
    /* The first one was let go, so it is made again. */
    made.mockClear();
    money(1, "CHF", { minimumFractionDigits: 0 });
    expect(made).toHaveBeenCalled();
  } finally {
    made.mockRestore();
  }
});

test("a callback fails by throwing or by answering with an error", async () => {
  expect(await attempt(async () => 3, "No")).toEqual({ ok: true, value: 3 });
  expect(await attempt(() => undefined, "No")).toEqual({ ok: true, value: undefined });
  expect(await attempt(async () => ({ error: "That name is taken" }), "No")).toEqual({ ok: false, message: "That name is taken" });
  expect(
    await attempt(async () => {
      throw new Error("ECONNREFUSED 10.0.0.4");
    }, "It was not saved"),
  ).toEqual({ ok: false, message: "It was not saved" });
});

test("a link goes to the router on a plain click only", () => {
  const go = vi.fn();
  const click = (over = {}) => ({ metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, button: 0, defaultPrevented: false, preventDefault: vi.fn(), ...over });
  const plain = click();
  followLink(plain, "/a", go);
  expect(go).toHaveBeenCalledWith("/a");
  expect(plain.preventDefault).toHaveBeenCalled();
  for (const over of [{ metaKey: true }, { ctrlKey: true }, { shiftKey: true }, { button: 1 }, { defaultPrevented: true }]) followLink(click(over), "/b", go);
  followLink(click(), "/c");
  expect(go).toHaveBeenCalledTimes(1);
});

test("dates that are missing or broken do not throw", () => {
  const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
  expect(formatDate("2026-12-22T00:00:00Z", day)).toBe("Dec 22, 2026");
  expect(formatDate("soon", day, "No date")).toBe("No date");
  expect(formatDate(undefined, day)).toBe("");
});

test("the local day is the day on the reader's calendar", () => {
  expect(localDay(new Date(2026, 0, 5, 0, 30))).toBe("2026-01-05");
});

test("ids differ, with no crypto.randomUUID", () => {
  expect(new Set(Array.from({ length: 50 }, () => newId())).size).toBe(50);
});
