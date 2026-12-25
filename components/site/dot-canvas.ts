/*
 * What a drawing of dots on the site needs besides its dots: a sharp canvas, the colours
 * of the page, the mouse, and no work when nobody can see it. The drawing itself says
 * what to draw. Nothing runs off screen, in a hidden tab, or once the drawing says it is
 * done moving. For less motion it is one still picture.
 */

export type Frame = {
  pen: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** Seconds it has been moving. It stands still while the drawing does. */
  time: number;
  /** Seconds since the last frame. 0 for a still picture. */
  step: number;
  /** The canvas is empty: it is the first frame, or the size or the colours changed. Otherwise the last frame is still on it. */
  fresh: boolean;
  ink: string;
  brand: string;
};

export type Drawing = {
  /** Called when the size changes, before the next frame. */
  layOut: (width: number, height: number) => void;
  /** Draws one frame and says how it goes on: at full speed, slowly, or not at all. */
  draw: (frame: Frame) => "fast" | "slow" | "still";
  /** A mouse over the area, or a tap in it, in pixels of the canvas. Not called for less motion. */
  point?: (x: number, y: number, tap: boolean) => void;
  /** The mouse is gone. `now` is for less motion: nothing of it stays in the still picture. */
  leave?: (now: boolean) => void;
};

/** How long a slow drawing waits before it asks for a frame, so the page can rest in between. About 20 a second. */
const SLOW = 40;

/** Plays a drawing on a canvas. `area` is the element whose mouse it follows. */
export function playDots(canvas: HTMLCanvasElement, area: HTMLElement, drawing: Drawing) {
  const pen = canvas.getContext("2d");
  if (!pen) return;
  const less = window.matchMedia("(prefers-reduced-motion: reduce)");
  let [width, height, time, last, frame, timer] = [0, 0, 0, 0, 0, 0];
  let [ink, brand] = ["", ""];
  let pace: ReturnType<Drawing["draw"]> = "still";
  let seen = false;

  const paint = (step: number, fresh = false) => {
    if (!width || !height) return;
    if (fresh) pen.clearRect(0, 0, width, height);
    pace = drawing.draw({ pen, width, height, time, step, fresh, ink, brand });
    pen.globalAlpha = 1;
  };
  const tick = (now: number) => {
    frame = 0;
    /* After a pause it goes on where it was. */
    const step = Math.max(0, Math.min(0.1, (now - last) / 1000));
    last = now;
    time += step;
    paint(step);
    if (pace === "slow") timer = window.setTimeout(next, SLOW);
    else if (pace === "fast") next();
  };
  const next = () => {
    timer = 0;
    frame = requestAnimationFrame(tick);
  };
  const sleep = () => {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    frame = timer = 0;
  };
  const wake = () => {
    if (!seen || less.matches) return;
    if (frame) return;
    /* One that waits for its slow frame gets it now. */
    if (timer) clearTimeout(timer);
    else last = performance.now();
    next();
  };

  const colours = () => {
    const style = getComputedStyle(canvas);
    ink = style.getPropertyValue("--ink").trim();
    brand = style.getPropertyValue("--brand").trim();
  };
  const recolour = () => {
    colours();
    paint(0, true);
  };
  const measure = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const sharp = Math.min(3, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * sharp);
    canvas.height = Math.round(height * sharp);
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    drawing.layOut(width, height);
    paint(0, true);
    wake();
  };
  const quiet = () => {
    sleep();
    drawing.leave?.(true);
    paint(0, true);
    wake();
  };

  const point = (event: PointerEvent) => {
    const tap = event.type === "pointerdown";
    if (!seen || less.matches || (event.pointerType !== "mouse" && !tap)) return;
    const box = canvas.getBoundingClientRect();
    drawing.point?.(event.clientX - box.left, event.clientY - box.top, tap);
    wake();
  };
  const leave = () => {
    drawing.leave?.(false);
    wake();
  };

  const resized = new ResizeObserver(measure);
  const shown = new IntersectionObserver((entries) => {
    /* A busy page can hand over several at once. The last one is how it is now. */
    seen = entries[entries.length - 1].isIntersecting;
    if (seen) wake();
    else sleep();
  });
  const mode = new MutationObserver(recolour);
  colours();
  resized.observe(canvas);
  shown.observe(canvas);
  mode.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  less.addEventListener("change", quiet);
  area.addEventListener("pointermove", point, { passive: true });
  area.addEventListener("pointerdown", point, { passive: true });
  area.addEventListener("pointerleave", leave);

  return {
    /** Goes on after the drawing said it was still, for a change from outside. */
    wake,
    /** Measures again, when something around the canvas moved. */
    measure,
    stop() {
      sleep();
      resized.disconnect();
      shown.disconnect();
      mode.disconnect();
      less.removeEventListener("change", quiet);
      area.removeEventListener("pointermove", point);
      area.removeEventListener("pointerdown", point);
      area.removeEventListener("pointerleave", leave);
    },
  };
}
