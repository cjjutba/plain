import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M2.11 5.25A6.5 6.5 0 1 1 1.59 9.1" },
  { part: "arrow", as: "line", d: "M1.75 1.75V4.5c0 .5.25.75.75.75h2.75", joined: true, stone: true },
]

/* It winds forward, then goes one full turn back to where it began. */
const motion: IconMotion = {
  arrow: turn(-360, "8px 8px", { duration: 750 }),
}

function RotateCcwIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RotateCcwIcon }
