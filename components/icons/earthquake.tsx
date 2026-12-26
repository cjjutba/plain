import { Icon, jiggle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M2.75 7.6L7 3.6c.65-.6 1.35-.6 2 0l4.25 4v5.65c0 .85-.4 1.25-1.25 1.25H4c-.85 0-1.25-.4-1.25-1.25Z", low: true, joined: true },
  { part: "crack", as: "line", d: "M8.5 3.4L7.25 6.5l2 1.75-1.75 2.5 1 3.5", cut: true, stone: true },
  { part: "shake", as: "line", d: "M1.25 3.75v2M14.75 3.75v2" },
]

/* The house shakes. */
const motion: IconMotion = {
  house: jiggle(4, "8px 14px"),
  crack: jiggle(4, "8px 14px"),
  shake: stretch(1.08),
}

function EarthquakeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EarthquakeIcon }
