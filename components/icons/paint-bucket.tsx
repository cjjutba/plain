import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bucket", as: "body", d: "M7.96 3.77l3.12 3.12c.76 .76 .75 1.68 0 2.43l-3.12 3.12c-.76 .76-1.67 .76-2.43 0l-3.12-3.12c-.75-.75-.76-1.67 0-2.43l3.12-3.12c.75-.75 1.68-.75 2.43 0Z", low: true },
  { part: "handle", as: "line", d: "M3 1.9l4 4", lined: true },
  { part: "handle", as: "line", d: "M3 1.9l2.2 2.2", filled: true },
  { part: "handle", as: "line", d: "M6 4.9l1 1", cut: true, filled: true },
  { part: "level", as: "line", d: "M1.75 8.6h10", cut: true },
  { part: "drop", as: "body", d: "M13.4 10.4C14.2 11.4 14.75 12.2 14.75 13C14.75 13.9 14.15 14.5 13.4 14.5C12.65 14.5 12.05 13.9 12.05 13C12.05 12.2 12.6 11.4 13.4 10.4Z", stone: true },
]

/* It tips and a drop runs out. */
const motion: IconMotion = {
  bucket: swing(9, "7px 8px"),
  handle: swing(9, "7px 8px"),
  level: swing(-4, "7px 8.6px"),
  drop: nudge(0, 0.9),
}

function PaintBucketIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PaintBucketIcon }
