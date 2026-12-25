import { Icon, jiggle, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "eyes", as: "line", d: "M4.9 6.6c.5-.55 1.2-.55 1.7 0M9.4 6.6c.5-.55 1.2-.55 1.7 0", cut: true },
  { part: "mouth", as: "body", d: "M5.25 9h5.5c.4 0 .6.25.5.65C10.85 11.05 9.65 12 8 12s-2.85-.95-3.25-2.35c-.1-.4.1-.65.5-.65Z", cut: true, stone: true },
]

/* It throws its head back and laughs. */
const motion: IconMotion = {
  face: jiggle(5, "8px 14.5px"),
  eyes: jiggle(5, "8px 14.5px"),
  mouth: pop(1.15, "8px 9.5px"),
}

function LaughIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LaughIcon }
