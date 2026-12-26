import { Icon, blink, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "eyes", as: "line", d: "M5.75 6v.9M9.4 6.6c.5-.4 1.2-.4 1.7 0", cut: true },
  { part: "mouth", as: "line", d: "M5 9.5c.7 1.2 1.7 1.8 3 1.8s2.3-.6 3-1.8", cut: true, stone: true },
]

/* It winks at you. */
const motion: IconMotion = {
  face: pop(0.96),
  eyes: [pop(0.96), blink("8px 6.5px")],
  mouth: stretch(1.2, "8px 10.5px"),
}

function WinkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WinkIcon }
