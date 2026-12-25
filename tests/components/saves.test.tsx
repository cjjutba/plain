import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { keep, savedNow, useChosen } from "@/components/site/account/saves";
import { toast } from "@/components/ui/toast";

/* A server that answers when the test says so. */
let asked: { method: string; answer: (status: number) => void }[] = [];
beforeEach(() => {
  document.cookie = "plain_account=free";
  asked = [];
  vi.stubGlobal("fetch", (_: string, { method }: { method: string }) => new Promise((resolve) => asked.push({ method, answer: (status) => resolve(Response.json(status === 200 ? {} : { error: "No." }, { status })) })));
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  cleanup();
});

const Shown = ({ name }: { name: string }) => <output>{String(useChosen().get(name))}</output>;
const shown = () => screen.getByRole("status").textContent;
const answer = async (at: number, status: number) => {
  await act(async () => asked[at].answer(status));
  await act(() => new Promise((resolve) => setTimeout(resolve)));
};

test("fast presses send one question at a time, and the last one wins", async () => {
  render(<Shown name="a" />);
  act(() => keep("a", "A", true));
  expect(shown()).toBe("true");
  act(() => keep("a", "A", false));
  expect(asked.map((one) => one.method)).toEqual(["PUT"]);
  await answer(0, 200);
  expect(asked.map((one) => one.method)).toEqual(["PUT", "DELETE"]);
  await answer(1, 200);
  expect(shown()).toBe("false");
});

test("a save that fails goes back to what the server has, and says so once", async () => {
  const error = vi.spyOn(toast, "error");
  render(<Shown name="b" />);
  act(() => keep("b", "B", true));
  act(() => keep("b", "B", false));
  act(() => keep("b", "B", true));
  await answer(0, 503);
  expect(shown()).toBe("false");
  expect(error).toHaveBeenCalledTimes(1);
  expect(error.mock.calls[0][0]).toBe("B wasn't saved");
});

test("a failure nobody can see says nothing", async () => {
  const error = vi.spyOn(toast, "error");
  render(<Shown name="c" />);
  act(() => keep("c", "C", true));
  act(() => keep("c", "C", false));
  await answer(0, 503);
  await answer(1, 503);
  expect(shown()).toBe("false");
  expect(error).not.toHaveBeenCalled();
});

test("another item that is saved leaves the message about this one", async () => {
  const dismiss = vi.spyOn(toast, "dismiss");
  const error = vi.spyOn(toast, "error");
  act(() => keep("d", "D", false));
  act(() => keep("e", "E", false));
  await answer(0, 503);
  await answer(1, 200);
  expect(error.mock.calls.map(([, more]) => more?.id)).toEqual(["not-saved d"]);
  expect(dismiss.mock.calls.flat()).toEqual(["removed d", "not-saved e"]);
});

test("what one person pressed is gone after signing out, also when it was on its way", async () => {
  const error = vi.spyOn(toast, "error");
  render(<Shown name="f" />);
  act(() => keep("f", "F", true));
  document.cookie = "plain_account=; max-age=0";
  act(() => void window.dispatchEvent(new Event("plain:who")));
  expect(shown()).toBe("undefined");
  await answer(0, 401);
  expect([shown(), asked.length, error.mock.calls.length]).toEqual(["undefined", 1, 0]);
});

test("the list has what was pressed since, the newest first, and the rest in its place", () => {
  expect(savedNow(["a", "b", "c"], new Map([["b", false], ["c", true], ["x", true], ["y", true]]))).toEqual(["y", "x", "a", "c"]);
});
