import { Icon, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arc", as: "body", d: "M2 11.5a6 6 0 0 1 12 0c0 .65-.35 1-1 1H3c-.65 0-1-.35-1-1Z", low: true, joined: true },
  { part: "inner", as: "line", d: "M5.5 9.75a2.5 2.5 0 0 1 5 0Z", cut: true, stone: true },
  { part: "marks", as: "line", d: "M8 5.75v.1M4.25 7.75l.05.05M11.75 7.75l-.05.05", cut: true },
]

/* The angle opens. */
const motion: IconMotion = {
  arc: settle(0.4),
  inner: settle(0.4),
  marks: twist(14, "8px 11px"),
}

function ProtractorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ProtractorIcon }
