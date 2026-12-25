import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M13.5 5.5a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", stone: true },
  { part: "body", as: "line", d: "M1.75 9.5l4.6-3.1L4.6 4.1c-.35-.5-.2-1 .3-1.3l2.6-1.3M6.35 6.4L9.75 9.5" },
  { part: "water", as: "line", d: "M1.5 13c1.1 0 1.1-1 2.2-1s1.1 1 2.15 1S6.95 12 8 12s1.1 1 2.15 1 1.1-1 2.15-1 1.1 1 2.2 1" },
]

/* The swimmer glides past. */
const motion: IconMotion = {
  head: nudge(1, 0),
  body: nudge(1, 0),
  water: shift(-0.9, 0),
}

function SwimmingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SwimmingIcon }
