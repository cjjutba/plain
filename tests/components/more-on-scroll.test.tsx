import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { MoreOnScroll } from "@/components/site/more-on-scroll";

/* The window sees everything that is watched. */
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(private tell: (entries: { isIntersecting: boolean }[]) => void) {}
      observe() {
        this.tell([{ isIntersecting: true }]);
      }
      disconnect() {}
    },
  );
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function setup(props: Partial<React.ComponentProps<typeof MoreOnScroll>> = {}) {
  const onWant = vi.fn();
  const onMore = vi.fn();
  const part = (more = {}) => <MoreOnScroll shown={12} total={600} ready onWant={onWant} onMore={onMore} grid="grid" skeletons={<li />} {...props} {...more} />;
  const { rerender } = render(part());
  return { onWant, onMore, change: (more: Partial<React.ComponentProps<typeof MoreOnScroll>>) => rerender(part(more)) };
}
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

test("before the first scroll it shows that more is loading, also when the next ones are here", () => {
  const { onMore } = setup();
  expect(screen.getByRole("status").textContent).toBe("Loading more");
  wait(400);
  expect(onMore).not.toHaveBeenCalled();
  wait(200);
  expect(onMore).toHaveBeenCalledTimes(1);
});

test("once someone scrolls, the next ones are added ahead with no wait", () => {
  const { onMore, change } = setup();
  expect(onMore).not.toHaveBeenCalled();
  fireEvent.scroll(window);
  expect(onMore).toHaveBeenCalledTimes(1);
  change({ shown: 24 });
  expect(onMore).toHaveBeenCalledTimes(2);
});

test("it says that more is loading while the next ones are on their way, and adds them when they come", () => {
  const { onWant, onMore, change } = setup({ ready: false });
  fireEvent.scroll(window);
  expect(onWant).toHaveBeenCalled();
  expect(screen.getByRole("status").textContent).toBe("Loading more");
  expect(onMore).not.toHaveBeenCalled();
  change({ ready: true });
  expect(onMore).toHaveBeenCalledTimes(1);
});

test("Tab goes past the list, and the next scroll by hand adds again", () => {
  const { onMore } = setup();
  fireEvent.keyDown(document.body, { key: "Tab" });
  fireEvent.scroll(window);
  wait(2000);
  expect(onMore).not.toHaveBeenCalled();
  fireEvent.wheel(window);
  fireEvent.scroll(window);
  expect(onMore).toHaveBeenCalledTimes(1);
});

test("it asks again when what came is too little", () => {
  const { onWant, onMore, change } = setup({ ready: false });
  wait(600);
  onWant.mockClear();
  change({ ready: false });
  expect(onWant).toHaveBeenCalled();
  expect(onMore).not.toHaveBeenCalled();
  change({ ready: true });
  expect(onMore).toHaveBeenCalledTimes(1);
});

test("after End nothing comes, not even what was on its way", () => {
  const { onMore, change } = setup({ ready: false });
  wait(600);
  fireEvent.keyDown(document.body, { key: "End" });
  change({ ready: true });
  wait(2000);
  expect(onMore).not.toHaveBeenCalled();
  screen.getByText("12 of 600");
});

test("after 240 it waits for the button, and says when it is done", () => {
  const { onMore, change } = setup();
  change({ shown: 252 });
  onMore.mockClear();
  wait(2000);
  expect(onMore).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Show more" }));
  expect(onMore).toHaveBeenCalledTimes(1);
  change({ shown: 600 });
  expect(screen.getByRole("status").textContent).toBe("That is all 600.");
  expect(screen.queryByRole("button")).toBeNull();
});
