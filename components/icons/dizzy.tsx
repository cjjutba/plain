import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "eyes", as: "line", d: "M4.75 5.65l1.7 1.7M6.45 5.65l-1.7 1.7M9.55 5.65l1.7 1.7M11.25 5.65l-1.7 1.7", cut: true, stone: true },
  { part: "mouth", as: "line", d: "M5.25 10.9c.9-1.1 1.85-1.1 2.75 0s1.85 1.1 2.75 0", cut: true },
]

/* Its head spins. */
const motion: IconMotion = {
  face: jiggle(10),
  eyes: jiggle(10),
  mouth: jiggle(10),
}

function DizzyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DizzyIcon }
