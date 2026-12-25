import { Icon, jiggle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dashes", as: "line", d: "M9.35 14.36A6.5 6.5 0 0 1 6.65 14.36M4.46 13.45A6.5 6.5 0 0 1 2.55 11.54M1.64 9.35A6.5 6.5 0 0 1 1.64 6.65M2.55 4.46A6.5 6.5 0 0 1 4.46 2.55M6.65 1.64A6.5 6.5 0 0 1 14.36 9.35A6.5 6.5 0 0 1 11.54 13.45" },
  { part: "mark", as: "line", d: "M6.1 6.1l3.8 3.8M9.9 6.1l-3.8 3.8", stone: true },
]

/* It has stopped. */
const motion: IconMotion = {
  dashes: turn(360, "8px 8px", { duration: 900 }),
  mark: jiggle(10),
}

function ProgressXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ProgressXIcon }
