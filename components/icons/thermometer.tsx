import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M6 8.7V3.5a2 2 0 0 1 4 0v5.2a3.25 3.25 0 1 1-4 0Z", low: true },
  { part: "level", as: "line", d: "M8 5v6.25", cut: true, stone: true },
]

/* The line climbs up the glass. */
const motion: IconMotion = {
  glass: settle(0.3),
  level: stretchY(0.45, "8px 11.25px"),
}

function ThermometerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ThermometerIcon }
