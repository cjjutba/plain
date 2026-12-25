import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M5.7 10.3L1.64 10.69c-.78 .07-1.06 .78-.49 1.34l2.83 2.83c.57 .57 1.27 .28 1.34-.49Z", low: true, stone: true },
  { part: "right", as: "body", d: "M10.3 5.7l.39-4.07c.07-.78 .78-1.06 1.34-.49l2.83 2.83c.57 .57 .28 1.27-.49 1.34Z", low: true, stone: true },
  { part: "candy", as: "body", d: "M10.47 5.53a3.5 3.5 0 1 1 -4.95 4.95a3.5 3.5 0 1 1 4.95-4.95Z", over: true },
  { part: "stripes", as: "line", d: "M5.35 7.12c1.56 .57 2.97 1.98 3.54 3.54M7.12 5.35c1.56 .57 2.97 1.98 3.54 3.54", cut: true },
]

/* The wrapper is twisted. */
const motion: IconMotion = {
  left: swing(14, "5.5px 10.5px"),
  right: swing(-14, "10.5px 5.5px"),
  candy: pop(0.93),
  stripes: pop(0.93),
}

function CandyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CandyIcon }
