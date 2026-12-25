import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { ShowInAddress } from "@/components/docs/show-in-address";

/* The router follows each change of the address, but only when a test says so. */
let followed = "";
let changes: string[] = [];
vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams(followed) }));

const page = () => (
  <>
    {["all", "free", "pro"].map((value) => (
      <input key={value} type="radio" name="show" value={value} aria-label={value} defaultChecked={value === "all"} />
    ))}
    <ShowInAddress name="show" />
  </>
);
const press = (name: string) => act(() => screen.getByRole<HTMLInputElement>("radio", { name }).click());
const picked = () => screen.getAllByRole<HTMLInputElement>("radio").find((one) => one.checked)?.value;

beforeEach(() => {
  window.history.replaceState(null, "", "/blocks");
  followed = "";
  changes = [];
  const replace = History.prototype.replaceState;
  vi.spyOn(window.history, "replaceState").mockImplementation((...to) => {
    replace.apply(window.history, to);
    changes.push(window.location.search);
  });
});
afterEach(() => vi.restoreAllMocks());

test("a second press stays when the router is still busy with the first", () => {
  const { rerender } = render(page());
  const follow = () => {
    followed = changes.shift() ?? followed;
    rerender(page());
  };
  press("free");
  press("pro");
  follow();
  expect(picked()).toBe("pro");
  follow();
  expect([picked(), window.location.search]).toEqual(["pro", "?show=pro"]);
  press("all");
  follow();
  expect([picked(), window.location.search]).toEqual(["all", ""]);
});

test("a link to another filter wins", () => {
  const { rerender } = render(page());
  press("free");
  window.history.replaceState(null, "", "/blocks?show=pro");
  followed = "?show=pro";
  rerender(page());
  expect(picked()).toBe("pro");
});
