import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "road", as: "body", d: "M4.48 3.33C4.74 2.51 5.43 2 6.3 2L9.7 2C10.57 2 11.26 2.51 11.52 3.33L14.39 12.38C14.7 13.38 14.25 14 13.2 14L2.8 14C1.75 14 1.3 13.38 1.61 12.38Z", low: true },
  { part: "lines", as: "line", d: "M8 4v1.25M8 7.25v1.5M8 10.75v1.5", cut: true, stone: true },
]

/* The lines run towards you. */
const motion: IconMotion = {
  road: settle(0.3),
  lines: nudge(0, 0.55),
}

function RoadIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RoadIcon }
