import { Icon, jiggle, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "base", as: "body", d: "M3.5 1.75h9c.62 0 1 .38 1 1v.75c0 .62-.38 1-1 1h-9c-.62 0-1-.38-1-1v-.75c0-.62 .38-1 1-1Z", low: true },
  { part: "sensor", as: "body", d: "M4 4.5h8c0 2.1-1.4 3.25-4 3.25S4 6.6 4 4.5Z", joined: true, stone: true },
  { part: "smoke", as: "line", d: "M4.5 10.25c-.75.85.75 1.5 0 2.5s.3 1.25.3 1.25M8 10.25c-.75.85.75 1.5 0 2.5M11.5 10.25c-.75.85.75 1.5 0 2.5" },
]

/* It sounds the alarm. */
const motion: IconMotion = {
  base: jiggle(2, "8px 2px"),
  sensor: jiggle(2, "8px 2px"),
  smoke: nudge(0, -0.7),
}

function SmokeDetectorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SmokeDetectorIcon }
