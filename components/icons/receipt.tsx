import { Icon, draw, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "paper", as: "body", d: "M5 1.5h6c1.65 0 2.5.85 2.5 2.5v10.5l-1.85-1.25L9.8 14.5 8 13.25 6.2 14.5l-1.85-1.25L2.5 14.5V4c0-1.65.85-2.5 2.5-2.5Z", low: true },
  { part: "one", as: "line", d: "M5.5 5.5h5", cut: true },
  { part: "two", as: "line", d: "M5.5 8.5h3", cut: true, stone: true },
]

/* It is pulled back into the printer and feeds out again with its lines printed. */
const motion: IconMotion = {
  paper: nudge(0, 1.2),
  one: draw({ delay: 60 }),
  two: draw({ delay: 160 }),
}

function ReceiptIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ReceiptIcon }
