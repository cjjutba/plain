import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "body", d: "M10.5 8a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", cut: true, stone: true },
]

/* It is chosen. */
const motion: IconMotion = {
  ring: settle(0.3),
  mark: pop(1.25),
}

function RadioButtonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RadioButtonIcon }
