import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bowl", as: "body", d: "M2.25 6.75h11.5c.5 0 .75.25.75.75a6.5 6.5 0 0 1-13 0c0-.5.25-.75.75-.75Z", low: true, joined: true },
  { part: "noodles", as: "line", d: "M5 7v2.5M7 7v3.5M9 7v2", cut: true },
  { part: "sticks", as: "line", d: "M7.25 6.5L13.5 1.5M4.5 6.5L11 1.25", joined: true, stone: true },
]

/* The chopsticks stir the noodles. */
const motion: IconMotion = {
  sticks: swing(4, "5.9px 6.5px"),
  bowl: settle(0.2),
  noodles: settle(0.2),
}

function NoodlesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NoodlesIcon }
