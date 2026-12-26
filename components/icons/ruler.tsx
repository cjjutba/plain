import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ruler", as: "body", d: "M1.81 9.94l8.13-8.13c.66-.66 1.46-.66 2.12 0l2.12 2.12c.66 .66 .66 1.46 0 2.12l-8.13 8.13c-.66 .66-1.46 .66-2.12 0l-2.12-2.12c-.66-.66-.66-1.46 0-2.12Z", low: true, joined: true },
  { part: "marks", as: "line", d: "M3.05 9.06l1.41 1.41M5.07 7.05l2.12 2.12M7.05 5.07l1.41 1.41M9.06 3.05l2.12 2.12", cut: true, stone: true },
]

/* The marks are counted off. */
const motion: IconMotion = {
  ruler: swing(9),
  marks: swing(9),
}

function RulerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RulerIcon }
