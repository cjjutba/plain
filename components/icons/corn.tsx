import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cob", as: "body", d: "M8 1.5C10 1.5 10.75 3.4 10.75 6L10.75 12L8 12L5.25 12L5.25 6C5.25 3.4 6 1.5 8 1.5Z", low: true },
  { part: "grains", as: "line", d: "M6.9 4.5h.1M9 4.5h.1M6.9 6.75h.1M9 6.75h.1", cut: true },
  { part: "leaves", as: "body", d: "M8 14.5c-3.4 0-5.25-2.4-5-7C6 8.1 8 10.6 8 14.5Z", stone: true },
  { part: "leaves", as: "body", d: "M8 14.5c3.4 0 5.25-2.4 5-7-3 .6-5 3.1-5 7Z", stone: true },
]

/* The leaves open. */
const motion: IconMotion = {
  cob: nudge(0, -0.6),
  grains: nudge(0, -0.6),
  leaves: stretch(1.07, "8px 14px"),
}

function CornIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CornIcon }
