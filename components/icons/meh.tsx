import { Icon, blink, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "eyes", as: "line", d: "M5.75 6v.9M10.25 6v.9", cut: true },
  { part: "mouth", as: "line", d: "M5.5 10.25h5", cut: true, stone: true },
]

/* It blinks, and its mouth narrows. */
const motion: IconMotion = {
  face: pop(0.96),
  eyes: [pop(0.96), blink("8px 6.5px")],
  mouth: stretch(0.7, "8px 10.25px"),
}

function MehIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MehIcon }
