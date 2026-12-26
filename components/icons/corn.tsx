import { Icon, nudge, stretch, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cob", as: "body", d: "M5.25 8.45V6C5.25 3.4 6 1.5 8 1.5S10.75 3.4 10.75 6v2.45", low: true, fill: "M8 1.5C10 1.5 10.75 3.4 10.75 6V12H5.25V6C5.25 3.4 6 1.5 8 1.5Z" },
  { part: "grains", as: "line", d: "M6.9 4.5h.1M9 4.5h.1M6.9 6.75h.1M9 6.75h.1", cut: true },
  { part: "leaves", as: "body", d: "M8 14.5c-3.4 0-5.25-2.4-5-7C6 8.1 8 10.6 8 14.5Z", joined: true, stone: true },
  { part: "leaves", as: "body", d: "M8 14.5c3.4 0 5.25-2.4 5-7-3 .6-5 3.1-5 7Z", joined: true, stone: true },
]

/* The leaves open. */
const motion: IconMotion = {
  cob: stretchY(1.08, "8px 8.45px"),
  grains: nudge(0, -0.25),
  leaves: stretch(1.07, "8px 14px"),
}

function CornIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CornIcon }
