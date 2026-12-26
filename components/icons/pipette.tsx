import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M7.6 6.25l2.35 2.35l-3.76 3.76c-.34 .34-.67 .47-1.14 .47L3.4 12.8l-.03-1.65c0-.47 .13-.81 .47-1.14Z", low: true },
  { part: "glass", as: "line", d: "M5.08 8.77l2.35 2.35", cut: true },
  { part: "bulb", as: "body", d: "M12.97 3.23c.91 .91 .74 1.95-.07 2.75l-2.79 2.79l-2.69-2.69l2.79-2.79c.81-.81 1.85-.97 2.75-.07Z", joined: true },
  { part: "collar", as: "body", d: "M7.76 4.74l3.69 3.69c.32 .32 .31 .7 0 1.01l-.17 .17c-.32 .32-.7 .31-1.01 0l-3.69-3.69c-.31-.31-.31-.7 0-1.01l.17-.17c.31-.31 .7-.31 1.01 0Z", over: true, stone: true },
]

/* It dips, takes a drop and springs back. */
const motion: IconMotion = {
  glass: nudge(-1.4, 1.4),
  bulb: nudge(-1.4, 1.4),
  collar: nudge(-1.4, 1.4),
}

function PipetteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PipetteIcon }
