import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "record", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "groove", as: "line", d: "M8 4a4 4 0 0 0-4 4M8 12a4 4 0 0 0 4-4", cut: true },
  { part: "label", as: "body", d: "M9.6 8a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", cut: true, stone: true },
]

/* The record spins. */
const motion: IconMotion = {
  record: settle(0.2),
  groove: turn(180),
  label: settle(0.2),
}

function VinylIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VinylIcon }
