import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M7 1.5h4c1.35 0 2 .65 2 2v9c0 1.35-.65 2-2 2H5c-1.35 0-2-.65-2-2V5.75c0-.5.2-.95.55-1.3L5.7 2.05c.35-.35.75-.55 1.3-.55Z", low: true },
  { part: "pins", as: "line", d: "M7.25 4v1.75M9 4v1.75M10.75 4v1.75", cut: true, stone: true },
]

/* It slides in. */
const motion: IconMotion = {
  card: nudge(0, -0.8),
  pins: nudge(0, -0.8),
}

function SdCardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SdCardIcon }
