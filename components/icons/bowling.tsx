import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pin", as: "body", d: "M10.75 1.5c1.2 0 2 .8 2 2 0 1.5-.85 2.2-.85 3.6 0 1.35 1.85 2.4 1.85 4.75 0 1.75-.7 2.65-1.9 2.65H9.65c-1.2 0-1.9-.9-1.9-2.65 0-2.35 1.85-3.4 1.85-4.75 0-1.4-.85-2.1-.85-3.6 0-1.2.8-2 2-2Z", low: true, joined: true },
  { part: "stripe", as: "line", d: "M9.75 5.75h2", cut: true },
  { part: "ball", as: "body", d: "M8 11.25a3.25 3.25 0 1 1 -6.5 0a3.25 3.25 0 1 1 6.5 0Z", over: true, stone: true },
  { part: "holes", as: "line", d: "M4.1 10h.1M5.75 10.4h.1", cut: true },
]

/* The ball knocks the pin. */
const motion: IconMotion = {
  pin: swing(12, "11px 14.5px", { delay: 100 }),
  stripe: swing(12, "11px 14.5px", { delay: 100 }),
  ball: nudge(1, 0),
  holes: nudge(1, 0),
}

function BowlingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BowlingIcon }
