/*
 * What jsdom leaves out and the components call: observers, pointer capture,
 * scrolling, media queries and the animation API. They do nothing here, so a
 * test covers behaviour, never layout or motion.
 */
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

class Observer {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

vi.stubGlobal("ResizeObserver", Observer);
vi.stubGlobal("IntersectionObserver", Observer);
window.matchMedia ??= ((query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addEventListener() {},
  removeEventListener() {},
  addListener() {},
  removeListener() {},
  dispatchEvent: () => false,
})) as typeof window.matchMedia;

const proto = Element.prototype as unknown as Record<string, unknown>;
proto.scrollIntoView ??= () => {};
proto.scrollTo ??= () => {};
proto.scrollBy ??= () => {};
proto.hasPointerCapture ??= () => false;
proto.setPointerCapture ??= () => {};
proto.releasePointerCapture ??= () => {};
proto.getAnimations ??= () => [];
proto.animate ??= () => ({ finished: Promise.resolve(), cancel() {}, play() {}, pause() {}, addEventListener() {}, removeEventListener() {} });

afterEach(() => {
  cleanup();
  document.body.removeAttribute("style");
});
