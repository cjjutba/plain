import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "line", d: "M6.25 11V5H8.4a1.75 1.75 0 0 1 0 3.5H6.25M8.25 8.5L10 11", cut: true, stone: true },
]

/* It is registered. */
const motion: IconMotion = {
  ring: settle(0.3),
  mark: pop(0.85),
}

function RegisteredIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RegisteredIcon }
