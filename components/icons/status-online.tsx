import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M13.9 5.25A6.5 6.5 0 1 0 8.6 14.45 4 4 0 0 1 14.45 8.6 6.5 6.5 0 0 0 13.9 5.25Z", low: true },
  { part: "mark", as: "body", d: "M14.5 12a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", stone: true },
]

/* The light comes on. */
const motion: IconMotion = {
  face: settle(0.3),
  mark: pop(0.6, "12px 12px"),
}

function StatusOnlineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StatusOnlineIcon }
