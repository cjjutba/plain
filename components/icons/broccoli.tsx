import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stem", as: "body", d: "M6 9l.4 4.1c.1.95.6 1.4 1.6 1.4s1.5-.45 1.6-1.4L10 9Z", stone: true },
  { part: "head", as: "body", d: "M4.4 9.5C2.7 9.5 1.5 8.5 1.5 7c0-1.35.9-2.3 2.2-2.45C3.9 2.7 5.2 1.5 7 1.5c.75 0 1.4.2 1.95.55.45-.2.95-.3 1.45-.3 1.7 0 2.85 1.1 2.9 2.75.8.5 1.2 1.3 1.2 2.3 0 1.65-1.2 2.7-2.9 2.7Z", over: true, low: true },
  { part: "dots", as: "line", d: "M5.5 6.25h.1M8.25 5h.1M10.6 6.6h.1", cut: true },
]

/* The florets shake. */
const motion: IconMotion = {
  stem: settle(0.3),
  head: jiggle(4, "8px 13px"),
  dots: jiggle(4, "8px 13px"),
}

function BroccoliIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BroccoliIcon }
