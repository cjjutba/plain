import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M6.25 1.5h3.5v4c1.9.7 3.25 2.3 3.25 4.25C13 12.5 10.8 14.5 8 14.5S3 12.5 3 9.75C3 7.8 4.35 6.2 6.25 5.5Z", low: true },
  { part: "rim", as: "line", d: "M5 1.5h6" },
  { part: "level", as: "line", d: "M3.5 9.25c1.2-.8 2.3-.8 3.4-.1s2.3.9 3.3.2 1.6-.8 2.4-.5", cut: true, stone: true },
]

/* The potion bubbles. */
const motion: IconMotion = {
  glass: swing(8, "8px 14px"),
  rim: swing(8, "8px 14px"),
  level: swing(-6, "8px 9px"),
}

function FlaskRoundIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FlaskRoundIcon }
