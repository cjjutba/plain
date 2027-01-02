import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { MoreOnScroll } from "@/components/site/more-on-scroll";

/* The window sees everything that is watched. What the browser tells of it at once is in here. */
let told = [{ isIntersecting: true }];
beforeEach(() => {
  told = [{ isIntersecting: true }];
  vi.useFakeTimers();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(private tell: (entries: { isIntersecting: boolean }[]) => void) {}
      observe() {
        this.tell(told);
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

test("it shows that more is loading before it adds, also when the next ones are here", () => {
  const { onMore } = setup();
  expect(screen.getByRole("status").textContent).toBe("Loading more");
  wait(400);
  expect(onMore).not.toHaveBeenCalled();
  wait(200);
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

test("a busy browser that tells two things at once still gets the next ones", () => {
  told = [{ isIntersecting: false }, { isIntersecting: true }];
  const { onMore } = setup({ ahead: true });
  wait(10);
  expect(onMore).toHaveBeenCalledTimes(1);
});
