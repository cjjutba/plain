import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "line", d: "M5.25 5.5h5.5M8 5.5v5.25", cut: true, stone: true },
]

/* The coin turns. */
const motion: IconMotion = {
  ring: settle(0.2),
  mark: stretch(0.2),
}

function TokenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TokenIcon }
