import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "feelers", as: "line", d: "M6 2.35L5 1M10 2.35L11 1" },
  { part: "head", as: "body", d: "M5 4.65C5.1 3 6.2 2 8 2s2.9 1 3 2.65", low: true, joined: true, fill: "M5 4.65C5.1 3 6.2 2 8 2s2.9 1 3 2.65Z" },
  { part: "shell", as: "body", d: "M13.4 9.1a5.4 5.4 0 1 1 -10.8 0a5.4 5.4 0 1 1 10.8 0Z", low: true, joined: true },
  { part: "seam", as: "line", d: "M8 4v10.25", cut: true },
  { part: "dots", as: "line", d: "M5.4 8h.1M5.9 11.25h.1M10.5 8h.1M10 11.25h.1", cut: true, stone: true },
]

/* It lands and folds its wings. */
const landing = settle(0.4)
const motion: IconMotion = {
  feelers: [landing, stretch(1.15, "8px 2.3px")],
  head: landing,
  shell: landing,
  seam: landing,
  dots: landing,
}

function LadybugIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LadybugIcon }
