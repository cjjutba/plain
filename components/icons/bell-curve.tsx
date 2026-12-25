import { Icon, draw, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "base", as: "line", d: "M1.5 14h13" },
  { part: "curve", as: "line", d: "M1.5 11.25c3.6 0 3.6-8.75 6.5-8.75s2.9 8.75 6.5 8.75" },
  { part: "mark", as: "line", d: "M8 5.5v5.75", stone: true },
]

/* The curve is drawn. */
const motion: IconMotion = {
  base: settle(0.2),
  curve: draw(),
  mark: stretchY(0.4, "8px 11.25px"),
}

function BellCurveIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BellCurveIcon }
