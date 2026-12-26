import { Icon, blink, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "eyes", as: "line", d: "M5.75 6v.9M10.25 6v.9", cut: true },
  { part: "mouth", as: "line", d: "M5.25 11.25c.65-1.15 1.55-1.7 2.75-1.7s2.1.55 2.75 1.7", cut: true, stone: true },
]

/* It blinks, and its mouth widens. */
const motion: IconMotion = {
  face: pop(0.96),
  eyes: [pop(0.96), blink("8px 6.5px")],
  mouth: stretch(1.2, "8px 10.5px"),
}

function FrownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FrownIcon }
