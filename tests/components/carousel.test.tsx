import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { Carousel, CarouselContent, CarouselControls, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

/* jsdom has no layout, so every slide is 100 wide in a box of 100. */
const scrollTo = vi.fn();
const SIZES: Record<string, (el: HTMLElement) => number> = {
  offsetLeft: (el) => (el.parentElement ? Array.from(el.parentElement.children).indexOf(el) * 100 : 0),
  offsetWidth: () => 100,
  clientWidth: () => 100,
  scrollWidth: (el) => el.children.length * 100,
};

beforeEach(() => {
  scrollTo.mockClear();
  for (const [name, get] of Object.entries(SIZES))
    Object.defineProperty(HTMLElement.prototype, name, { configurable: true, get(this: HTMLElement) { return get(this); } });
  vi.spyOn(Element.prototype, "scrollTo").mockImplementation(scrollTo as never);
});
afterEach(() => {
  for (const name of Object.keys(SIZES)) delete (HTMLElement.prototype as unknown as Record<string, unknown>)[name];
  vi.restoreAllMocks();
});

const viewport = () => document.querySelector<HTMLElement>("[data-slot=carousel-content]")!;
function arrive(left: number) {
  viewport().scrollLeft = left;
  fireEvent.scroll(viewport());
}

function Slides({ count = 3, row, next, ...props }: React.ComponentProps<"div"> & { count?: number; row?: React.ComponentProps<typeof CarouselContent>; next?: React.ComponentProps<typeof CarouselNext> }) {
  return (
    <Carousel aria-label="Photos" {...props}>
      <CarouselContent {...row}>
        {Array.from({ length: count }, (_, i) => (
          <CarouselItem key={i}>
            <input aria-label={`Note ${i + 1}`} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselDots />
        <CarouselPrevious />
        <CarouselNext {...next} />
      </CarouselControls>
    </Carousel>
  );
}
const next = () => screen.getByRole("button", { name: "Next slide" });
const dots = () => screen.getAllByRole("button", { name: /^Slide/ });

test("your own ref and handlers join the built-in ones", async () => {
  const user = userEvent.setup();
  const ref = React.createRef<HTMLDivElement>();
  const [onScroll, onClick, onKeyDown] = [vi.fn(), vi.fn(), vi.fn()];
  render(<Slides row={{ ref, onScroll }} next={{ onClick }} onKeyDown={onKeyDown} />);
  expect(ref.current).toBe(viewport());

  await user.click(next());
  expect(onClick).toHaveBeenCalledOnce();
  expect(scrollTo).toHaveBeenLastCalledWith({ left: 100 });
  arrive(100);
  expect(onScroll).toHaveBeenCalled();
  expect(dots()[1].getAttribute("aria-current")).toBe("true");

  await user.keyboard("{ArrowRight}");
  expect(onKeyDown).toHaveBeenCalled();
  expect(scrollTo).toHaveBeenLastCalledWith({ left: 200 });
});

test("an event you prevent is left alone", async () => {
  const user = userEvent.setup();
  render(<Slides next={{ onClick: (event) => event.preventDefault() }} />);
  await user.click(next());
  expect(scrollTo).not.toHaveBeenCalled();
});

test("two quick presses move two slides", async () => {
  const user = userEvent.setup();
  render(<Slides />);
  await user.dblClick(next());
  expect(scrollTo).toHaveBeenLastCalledWith({ left: 200 });
});

test("slides that come later are counted", async () => {
  const { rerender } = render(<Slides count={1} />);
  expect(next().getAttribute("aria-disabled")).toBe("true");
  rerender(<Slides count={4} />);
  await act(async () => {});
  expect(dots()).toHaveLength(4);
  expect(next().getAttribute("aria-disabled")).toBeNull();
});

test("leaves the browser's shortcuts and typing alone", async () => {
  const user = userEvent.setup();
  render(<Slides />);
  next().focus();
  expect(fireEvent.keyDown(next(), { key: "ArrowLeft", altKey: true })).toBe(true);
  await user.click(screen.getByLabelText("Note 1"));
  expect(fireEvent.keyDown(screen.getByLabelText("Note 1"), { key: "ArrowRight" })).toBe(true);
  expect(scrollTo).not.toHaveBeenCalled();
});

test("Next keeps the focus on the last slide", async () => {
  const user = userEvent.setup();
  render(<Slides count={2} />);
  await user.click(next());
  arrive(100);
  expect(next().getAttribute("aria-disabled")).toBe("true");
  expect(document.activeElement).toBe(next());
});

test("a right to left row scrolls the other way", async () => {
  const user = userEvent.setup();
  /* In rtl the second slide sits 100 to the left of the first. */
  Object.defineProperty(HTMLElement.prototype, "offsetLeft", { configurable: true, get(this: HTMLElement) { return -SIZES.offsetLeft(this); } });
  render(<Slides style={{ direction: "rtl" }} row={{ style: { direction: "rtl" } }} />);
  next().focus();
  await user.keyboard("{ArrowLeft}");
  expect(scrollTo).toHaveBeenLastCalledWith({ left: -100 });
});

test("does not submit the form it is in", async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
  render(<form onSubmit={onSubmit}><Slides /></form>);
  await user.click(next());
  await user.click(dots()[2]);
  expect(onSubmit).not.toHaveBeenCalled();
});

test("with several slides in view, one press leaves the end", async () => {
  const user = userEvent.setup();
  /* Three of the six slides fit, so the row stops at 300. */
  Object.defineProperty(HTMLElement.prototype, "clientWidth", { configurable: true, get: () => 300 });
  render(<Slides count={6} />);
  arrive(300);
  await user.click(dots()[5]);
  await user.keyboard("{ArrowRight}{ArrowRight}{ArrowLeft}");
  expect(scrollTo).toHaveBeenLastCalledWith({ left: 200 });
});

test("a press during the scroll to the end counts from where it will stop", async () => {
  const user = userEvent.setup();
  Object.defineProperty(HTMLElement.prototype, "clientWidth", { configurable: true, get: () => 300 });
  render(<Slides count={6} />);
  await user.click(dots()[5]);
  await user.keyboard("{ArrowLeft}");
  expect(scrollTo).toHaveBeenLastCalledWith({ left: 200 });
});
