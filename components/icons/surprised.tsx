import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "eyes", as: "line", d: "M5.75 6v.9M10.25 6v.9", cut: true },
  { part: "mouth", as: "line", d: "M9.4 10.6a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", cut: true, stone: true },
]

/* Its mouth falls open. */
const motion: IconMotion = {
  face: settle(0.3),
  eyes: nudge(0, -0.5),
  mouth: pop(1.25, "8px 10.6px"),
}

function SurprisedIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SurprisedIcon }
