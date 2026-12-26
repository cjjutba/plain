import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dip", as: "line", d: "M2.5 8.5l3.75 3.75" },
  { part: "flick", as: "line", d: "M6.25 12.25L13.5 4", joined: true, stone: true },
]

/* The short stroke goes down and the long one flicks up, the way a hand draws a tick. */
const motion: IconMotion = {
  dip: draw({ duration: 340 }),
  flick: draw({ duration: 520, delay: 60 }),
}

function CheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CheckIcon }
