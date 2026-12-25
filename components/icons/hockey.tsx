import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stick", as: "line", d: "M12.75 1.5L8.6 11.6c-.35.85-.95 1.25-1.85 1.25H3" },
  { part: "puck", as: "body", d: "M10.75 12h3c.62 0 1 .38 1 1v.5c0 .62-.38 1-1 1h-3c-.62 0-1-.38-1-1v-.5c0-.62 .38-1 1-1Z", stone: true },
]

/* The puck is hit. */
const motion: IconMotion = {
  stick: swing(8, "12.75px 1.5px"),
  puck: nudge(0.7, 0),
}

function HockeyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HockeyIcon }
