import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "petals", as: "body", d: "M13.00 8.00A1.62 1.62 0 0 1 12.05 10.94A1.62 1.62 0 0 1 9.55 12.76A1.62 1.62 0 0 1 6.45 12.76A1.62 1.62 0 0 1 3.95 10.94A1.62 1.62 0 0 1 3.00 8.00A1.62 1.62 0 0 1 3.95 5.06A1.62 1.62 0 0 1 6.45 3.24A1.62 1.62 0 0 1 9.55 3.24A1.62 1.62 0 0 1 12.05 5.06A1.62 1.62 0 0 1 13.00 8.00Z", low: true },
  { part: "heart", as: "body", d: "M10.5 8a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", cut: true, stone: true },
]

/* It turns to the sun. */
const motion: IconMotion = {
  petals: turn(36),
  heart: pop(1.1),
}

function SunflowerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SunflowerIcon }
