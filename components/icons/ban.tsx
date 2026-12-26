import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true, joined: true },
  { part: "bar", as: "line", d: "M3.4 3.4l9.2 9.2", cut: true, stone: true },
]

/* It shakes its head. */
const motion: IconMotion = {
  ring: jiggle(10),
  bar: jiggle(14),
}

function BanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BanIcon }
