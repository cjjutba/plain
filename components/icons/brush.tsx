import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "body", d: "M7.4 8.1l4.9-5.6c.5-.55 1.2-.6 1.65-.15s.4 1.15-.15 1.65L8.2 8.9", low: true },
  { part: "bristles", as: "body", d: "M5.4 8.25c1.6-.35 2.95.95 2.6 2.6-.45 2.05-2.6 3.4-5.9 2.95-.5-.05-.6-.5-.25-.8.95-.8.95-1.4 1.15-2.4.25-1.2 1.15-2.05 2.4-2.35Z", over: true, stone: true },
]

/* It makes one stroke and flicks up. */
const motion: IconMotion = {
  handle: swing(9, "4px 13px"),
  bristles: swing(9, "4px 13px", { delay: 40 }),
}

function BrushIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BrushIcon }
