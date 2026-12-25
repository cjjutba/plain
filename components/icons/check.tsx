import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dip", as: "line", d: "M2.75 8.6c1.6.7 2.8 1.9 3.5 3.65" },
  { part: "flick", as: "line", d: "M6.25 12.25c1.3-3.6 3.6-6.4 7-8.5", stone: true },
]

/* The short stroke goes down and the long one flicks up, the way a hand draws a tick. */
const motion: IconMotion = {
  dip: draw(5, { duration: 340 }),
  flick: draw(12, { duration: 520, delay: 60 }),
}

function CheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CheckIcon }
