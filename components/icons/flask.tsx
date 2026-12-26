import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M6.25 1.5h3.5V5.6l3.95 6.4c.85 1.4.1 2.5-1.45 2.5h-8.5C2.2 14.5 1.45 13.4 2.3 12l3.95-6.4Z", low: true, joined: true },
  { part: "rim", as: "line", d: "M5 1.5h6" },
  { part: "level", as: "line", d: "M4.4 9.25h7.2", cut: true, stone: true },
]

/* The liquid swirls. */
const tipping = swing(8, "8px 14px")
const motion: IconMotion = {
  glass: tipping,
  rim: tipping,
  level: tipping,
}

function FlaskIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FlaskIcon }
