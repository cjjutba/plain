import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "disc", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "label", as: "body", d: "M10 8a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", cut: true, stone: true },
  { part: "groove", as: "line", d: "M4.25 8A3.75 3.75 0 0 1 8 4.25M11.75 8A3.75 3.75 0 0 1 8 11.75", cut: true },
]

/* The record spins. */
const motion: IconMotion = {
  disc: pop(0.96),
  label: pop(0.9),
  groove: turn(180),
}

function DiscIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DiscIcon }
