import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5 6v-.75c0-2.4 1.1-3.75 3-3.75s3 1.35 3 3.75V6" },
  { part: "bag", as: "body", d: "M4.1 6h7.8c.95 0 1.5.45 1.65 1.4l.8 5c.2 1.3-.45 2.1-1.8 2.1h-9.1c-1.35 0-2-.8-1.8-2.1l.8-5C2.6 6.45 3.15 6 4.1 6Z", low: true, joined: true },
  { part: "flap", as: "line", d: "M2.25 9h11.5", cut: true, joined: true },
  { part: "clasp", as: "line", d: "M8 9v1.75", cut: true, stone: true },
]

/* It swings from its handle. */
const motion: IconMotion = {
  handle: swing(7, "8px 1.5px"),
  bag: swing(7, "8px 1.5px"),
  flap: swing(7, "8px 1.5px"),
  clasp: swing(7, "8px 1.5px"),
}

function HandbagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HandbagIcon }
