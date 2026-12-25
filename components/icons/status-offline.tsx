import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M13.9 5.25A6.5 6.5 0 1 0 8.6 14.45 4 4 0 0 1 14.45 8.6 6.5 6.5 0 0 0 13.9 5.25Z", low: true },
  { part: "mark", as: "line", d: "M10.5 10.5l3.5 3.5M14 10.5l-3.5 3.5", stone: true },
]

/* The light goes out. */
const motion: IconMotion = {
  face: settle(0.3),
  mark: jiggle(10, "12.25px 12.25px"),
}

function StatusOfflineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StatusOfflineIcon }
