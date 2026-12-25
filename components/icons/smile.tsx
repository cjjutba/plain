import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "face", as: "line", d: "M5.75 6v.9M10.25 6v.9", cut: true },
  { part: "mouth", as: "line", d: "M5 9.5c.7 1.2 1.7 1.8 3 1.8s2.3-.6 3-1.8", cut: true, stone: true },
]

/* It laughs: the face bobs and rocks, less each time. */
const motion: IconMotion = {
  face: jiggle(8),
  mouth: jiggle(8),
}

function SmileIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SmileIcon }
