import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ladder", as: "line", d: "M5.25 9.75V3.75c0-1.35.8-2.25 2.25-2.25M10.75 9.75V3.75c0-1.35.8-2.25 2.25-2.25M5.25 5h5.5M5.25 7.75h5.5" },
  { part: "water", as: "line", d: "M1.5 13c1.1-1.35 2.15-1.35 3.25 0s2.15 1.35 3.25 0 2.15-1.35 3.25 0 2.15 1.35 3.25 0", stone: true },
]

/* The water moves. */
const motion: IconMotion = {
  ladder: settle(0.1),
  water: nudge(-0.9, 0),
}

function SwimmingPoolIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SwimmingPoolIcon }
