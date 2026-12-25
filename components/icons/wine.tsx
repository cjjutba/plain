import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M4.5 1.5h7l.45 3.75C12.25 7.75 10.6 9.5 8 9.5S3.75 7.75 4.05 5.25Z", low: true },
  { part: "level", as: "line", d: "M4.25 5.25h7.5", cut: true, stone: true },
  { part: "stem", as: "line", d: "M8 9.5v5M5 14.5h6" },
]

/* The wine swirls in the glass. */
const motion: IconMotion = {
  glass: swing(-9, "8px 14.5px"),
  level: swing(5, "8px 5px"),
  stem: swing(-9, "8px 14.5px"),
}

function WineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WineIcon }
