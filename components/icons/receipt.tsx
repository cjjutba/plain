import { Icon, draw, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "paper", as: "body", d: "M5.5 1.75h5c1.75 0 2.75 1 2.75 2.75v8.1c0 1.4-1.05 1.85-2.05 1l-.45-.4c-.55-.45-1-.45-1.5 0l-.4.35c-.55.5-1.15.5-1.7 0l-.4-.35c-.5-.45-.95-.45-1.5 0l-.45.4c-1 .85-2.05.4-2.05-1V4.5c0-1.75 1-2.75 2.75-2.75Z" },
  { part: "one", as: "line", d: "M5.75 5.25h4.5", cut: true },
  { part: "two", as: "line", d: "M5.75 8.4h2.4", cut: true, stone: true },
]

/* It is pulled back into the printer and feeds out again with its lines printed. */
const motion: IconMotion = {
  paper: nudge(0, 1.2),
  one: draw(6, { delay: 60 }),
  two: draw(4, { delay: 160 }),
}

function ReceiptIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ReceiptIcon }
