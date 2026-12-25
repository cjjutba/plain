import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M8 1.75c-4 0-6.25 2.25-6.25 6.25s2.25 6.25 6.25 6.25 6.25-2.25 6.25-6.25-2.25-6.25-6.25-6.25Z" },
  { part: "face", as: "line", d: "M5.75 6.1v1M10.25 6.1v1", cut: true },
  { part: "mouth", as: "line", d: "M5.4 9.8c.65 1.1 1.5 1.65 2.6 1.65s1.95-.55 2.6-1.65", cut: true, stone: true },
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
