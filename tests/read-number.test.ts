import { expect, test } from "vitest";

import { readNumber, readNumberWithUnit, writeNumber } from "@/lib/read-number";

test.each([
  ["12,50", 12.5],
  ["12.50", 12.5],
  [".50", 0.5],
  [",5", 0.5],
  ["1,250", 1250],
  ["1.250", 1250],
  ["1.250,00", 1250],
  ["1,250.00", 1250],
  ["1,250,000", 1250000],
  ["1.250.000,5", 1250000.5],
  ["12,34,567.80", 1234567.8],
  ["1 250,50", 1250.5],
  ["1\u202f250", 1250],
  ["1'250.50", 1250.5],
  ["0,125", 0.125],
  ["0.125", 0.125],
  ["1234.567", 1234.567],
  ["1,2345", 1.2345],
  ["12.", 12],
  [" 7 ", 7],
  ["-12,50", -12.5],
  ["\u221212.50", -12.5],
  ["1.2e6", 1200000],
  ["1.234e+21", 1.234e21],
  ["1e-7", 1e-7],
])("%s is %d", (text, number) => expect(readNumber(text)).toBe(number));

test.each(["", " ", ".", ",", "-", "abc", "12abc", "12 50", "1,2,3", "12,50.00", "1,250,00", "1.250.50", "1,250.00,5", "1..5", "--5", "5-", "$5", "10 - 12", "2026-12-25", "0x10", "1e999", "Infinity"])("%j is not a number", (text) => expect(readNumber(text)).toBeNaN());

test("a point before three digits is the decimal mark where a value can have three decimals", () => {
  expect(readNumber("12.500", 3)).toBe(12.5);
  expect(readNumber("12,500", 3)).toBe(12500);
  expect(readNumber("1,250.500", 3)).toBe(1250.5);
});

test.each([
  ["$12.50", 12.5],
  ["12,50 \u20ac", 12.5],
  ["-$5", -5],
  ["$-5", -5],
  ["$.50", 0.5],
  [".50", 0.5],
  ["-.5", -0.5],
  ["Rs.500", 500],
  ["kr. 1.250,00", 1250],
  ["1200 EUR", 1200],
  ["1.2e6", 1200000],
  ["50%", 50],
  ["5 kg", 5],
  ["12,50", 12.5],
])("%s with its unit is %d", (text, number) => expect(readNumberWithUnit(text)).toBe(number));

test.each(["", "$", "5k", "1.2M", "10 - 12", "(12.50)", "T-shirt 5", "12 m2", "4/5", "2026-12-25", "12 to 14"])("%j with a unit is not a number", (text) => expect(readNumberWithUnit(text)).toBeNaN());

test.each([1.234, -999.125, 0.125, 12.5, 1234.567, 1250, 1e21, 1e-7, 0])("%d is read back as it was written", (number) => expect(readNumber(writeNumber(number))).toBe(number));
