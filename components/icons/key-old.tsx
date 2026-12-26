import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bow", as: "body", d: "M8 8a3.25 3.25 0 1 1 -6.5 0a3.25 3.25 0 1 1 6.5 0Z", low: true, joined: true },
  { part: "hole", as: "dot", d: "M5.75 8a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true },
  { part: "mark", as: "line", d: "M8 8h6.5M11 8v2.5M13.75 8v2.5", stone: true },
]

/* The key turns. */
const motion: IconMotion = {
  bow: stretchY(0.75, "4.75px 8px"),
  hole: stretchY(0.75, "4.75px 8px"),
  mark: stretchY(0.4, "8px 8px"),
}

function KeyOldIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KeyOldIcon }
