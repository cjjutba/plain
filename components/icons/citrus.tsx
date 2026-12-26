import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rind", as: "body", d: "M.37 8.48l9.73-6.81c.39-.27 .72-.21 .99 .17a6.65 6.65 0 0 1 -10.89 7.63c-.27-.39-.21-.72 .17-.99Z", low: true, joined: true },
  { part: "flesh", as: "line", d: "M2.25 7.45a3.8 3.8 0 0 0 6.23-4.36M5.37 5.27l2.13 3.03M5.37 5.27L4.71 8.97M5.37 5.27l3.7 .65", cut: true, stone: true },
]

/* The slice rocks on its rind. */
const motion: IconMotion = {
  rind: swing(12, "8px 9px"),
  flesh: swing(12, "8px 9px"),
}

function CitrusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CitrusIcon }
