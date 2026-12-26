import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ball", as: "body", d: "M2.9 13.1c-.95-3.42-.55-6.37 1.64-8.56S9.68 1.95 13.1 2.9c.95 3.42 .55 6.37-1.64 8.56S6.32 14.05 2.9 13.1Z", low: true, joined: true },
  { part: "laces", as: "line", d: "M6.36 9.64l3.28-3.28M6.36 8.18l1.46 1.46M8.18 6.36l1.46 1.46", cut: true, stone: true },
  { part: "ends", as: "line", d: "M3.08 9.27c1.6 .73 2.91 2.04 3.64 3.64M9.27 3.08c.73 1.6 2.04 2.91 3.64 3.64", cut: true },
]

/* It spirals through the air. */
const motion: IconMotion = {
  ball: nudge(1.2, -1.2),
  laces: nudge(1.2, -1.2),
  ends: nudge(1.2, -1.2),
}

function AmericanFootballIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AmericanFootballIcon }
