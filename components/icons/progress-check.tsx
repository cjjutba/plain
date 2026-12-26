import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "line", d: "M10.6 2.05A6.5 6.5 0 1 0 14.4 6.9" },
  { part: "mark", as: "line", d: "M5.5 7.75l2.1 2.1L14 3.4", stone: true },
]

/* The last part is done. */
const motion: IconMotion = {
  ring: settle(0.3),
  mark: draw({ delay: 100 }),
}

function ProgressCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ProgressCheckIcon }
