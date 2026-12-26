import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true, joined: true },
  { part: "hole", as: "body", d: "M10.75 8a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", cut: true, joined: true },
  { part: "bands", as: "line", d: "M3.55 3.55L5.9 5.9M12.45 3.55L10.1 5.9M3.55 12.45L5.9 10.1M12.45 12.45L10.1 10.1", cut: true, stone: true },
]

/* It turns on the water. */
const motion: IconMotion = {
  ring: turn(90),
  hole: turn(90),
  bands: turn(90),
}

function LifebuoyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LifebuoyIcon }
