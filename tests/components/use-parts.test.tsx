import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { useParts } from "@/components/ui/find-in-page";

function List({ total }: { total: number }) {
  const { drawn, end, more } = useParts(total, 10);
  return (
    <>
      <ul>
        {Array.from({ length: drawn }, (_, n) => (
          <li key={n}>Row {n + 1}</li>
        ))}
      </ul>
      {drawn < total && (
        <button ref={end} type="button" onClick={more}>
          Show more
        </button>
      )}
    </>
  );
}

const rows = () => screen.getAllByRole("listitem").length;

test("a long list draws the next part on a press, and when its end comes into view", () => {
  let see = () => {};
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(seen: (entries: { isIntersecting: boolean }[]) => void) {
        see = () => seen([{ isIntersecting: true }]);
      }
      observe() {}
      disconnect() {}
    },
  );
  render(<List total={35} />);
  expect(rows()).toBe(10);
  fireEvent.click(screen.getByRole("button", { name: "Show more" }));
  expect(rows()).toBe(20);
  act(() => see());
  expect(rows()).toBe(30);
  act(() => see());
  expect(rows()).toBe(35);
  expect(screen.queryByRole("button")).toBeNull();
  vi.unstubAllGlobals();
});

test("the browser's own find gets every row of a long list", () => {
  render(<List total={35} />);
  fireEvent.keyDown(window, { key: "f", ctrlKey: true });
  expect(rows()).toBe(35);
  fireEvent.pointerDown(window);
  expect(rows()).toBe(10);
});
