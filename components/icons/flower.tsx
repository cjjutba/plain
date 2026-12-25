import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "petals", as: "body", d: "M5.55 3.76A2.6 2.6 0 0 1 10.45 3.76A2.6 2.6 0 0 1 12.90 8.00A2.6 2.6 0 0 1 10.45 12.24A2.6 2.6 0 0 1 5.55 12.24A2.6 2.6 0 0 1 3.10 8.00A2.6 2.6 0 0 1 5.55 3.76Z", low: true },
  { part: "heart", as: "body", d: "M9.9 8a1.9 1.9 0 1 1 -3.8 0a1.9 1.9 0 1 1 3.8 0Z", cut: true, stone: true },
]

/* It turns to the sun. */
const motion: IconMotion = {
  petals: turn(60),
  heart: pop(1.15),
}

function FlowerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FlowerIcon }
