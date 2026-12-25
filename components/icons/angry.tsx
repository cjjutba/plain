import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "eyes", as: "line", d: "M4.6 5.5l2.15 1M11.4 5.5l-2.15 1M6 8v.1M10 8v.1", cut: true },
  { part: "mouth", as: "line", d: "M5.5 11.6c.6-.9 1.45-1.35 2.5-1.35s1.9.45 2.5 1.35", cut: true, stone: true },
]

/* It shakes with anger. */
const motion: IconMotion = {
  face: jiggle(6),
  eyes: jiggle(6),
  mouth: jiggle(6),
}

function AngryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AngryIcon }
