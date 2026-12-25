import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "phone", as: "body", d: "M6.25 1.5h3.5c1.65 0 2.75 1.1 2.75 2.75v6.75c0 2.21-1.29 3.5-3.5 3.5h-2c-2.2 0-3.5-1.29-3.5-3.5v-6.75c0-1.65 1.1-2.75 2.75-2.75Z" },
  { part: "button", as: "dot", d: "M6.85 11.4a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z", cut: true, stone: true },
]

/* It buzzes, less each time. */
const motion: IconMotion = {
  phone: jiggle(8),
  button: jiggle(8),
}

function SmartphoneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SmartphoneIcon }
