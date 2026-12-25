import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plane", as: "body", d: "M2.1 8.7c-.44-.51-.22-1.08 .4-1.29c.47-.17 .91-.07 1.35 .23l1.19 .84l2.72-1.5L4.75 4.22c-.47-.45-.3-1.01 .3-1.26c.47-.17 .89-.17 1.31 .09L10.84 5.28l1.59-.86c.76-.45 1.53-.28 1.88 .3s.11 1.26-.66 1.71L6.09 10.64c-.95 .55-1.75 .44-2.45-.32Z" },
  { part: "ground", as: "line", d: "M1.5 14h13", stone: true },
]

/* The plane leaves the runway. */
const motion: IconMotion = {
  plane: nudge(1.3, -0.9),
  ground: stretch(0.7, "8px 14px"),
}

function PlaneTakeoffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlaneTakeoffIcon }
