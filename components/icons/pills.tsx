import { Icon, swing, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pill", as: "body", d: "M12.03 3.07l0 0c1.05 1.05 1.05 2.34 0 3.39l-3.96 3.96c-1.05 1.05-2.34 1.05-3.39 0l0 0c-1.05-1.05-1.05-2.34 0-3.39l3.96-3.96c1.05-1.05 2.34-1.05 3.39 0Z", low: true, joined: true },
  { part: "seam", as: "line", d: "M6.66 5.05l3.39 3.39", cut: true },
  { part: "tablet", as: "body", d: "M14.5 11.1a3.4 3.4 0 1 1 -6.8 0a3.4 3.4 0 1 1 6.8 0Z", over: true, stone: true },
  { part: "score", as: "line", d: "M9.6 12.6l3-3", cut: true },
]

/* The capsule rocks and the tablet turns. */
const motion: IconMotion = {
  pill: swing(-10, "5px 6px"),
  seam: swing(-10, "5px 6px"),
  tablet: turn(180, "11.1px 11.1px"),
  score: turn(180, "11.1px 11.1px"),
}

function PillsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PillsIcon }
