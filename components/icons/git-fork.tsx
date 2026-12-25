import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M4 5.75v.75c0 1 .5 1.5 1.5 1.5h5c1 0 1.5-.5 1.5-1.5v-.75M8 8.25V10" },
  { part: "top", as: "body", d: "M5.75 3.75a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", low: true },
  { part: "top", as: "body", d: "M13.75 3.75a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", low: true },
  { part: "low", as: "body", d: "M9.75 12.25a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", stone: true },
]

/* The branches grow. */
const motion: IconMotion = {
  lines: settle(0.3),
  top: nudge(0, -0.6, { delay: 60 }),
  low: settle(0.6),
}

function GitForkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitForkIcon }
