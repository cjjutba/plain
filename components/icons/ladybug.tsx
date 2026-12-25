import { Icon, nudge, settle, stretch, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "feelers", as: "line", d: "M5.75 3L4.75 1.5M10.25 3l1-1.5" },
  { part: "head", as: "body", d: "M5 5.25C5.1 3.6 6.2 2.6 8 2.6s2.9 1 3 2.65Z", low: true },
  { part: "shell", as: "body", d: "M13.4 9.1a5.4 5.4 0 1 1 -10.8 0a5.4 5.4 0 1 1 10.8 0Z", over: true, low: true },
  { part: "seam", as: "line", d: "M8 4v10.25", cut: true },
  { part: "dots", as: "line", d: "M5.4 8h.1M5.9 11.25h.1M10.5 8h.1M10 11.25h.1", cut: true, stone: true },
]

/* The wings open a little. */
const motion: IconMotion = {
  feelers: swing(9, "8px 3px"),
  head: nudge(0, -0.4),
  shell: stretch(1.06),
  seam: settle(0.2),
  dots: stretch(1.12),
}

function LadybugIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LadybugIcon }
