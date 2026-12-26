import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "boxes", as: "body", d: "M2.75 9h3.5c.78 0 1.25 .48 1.25 1.25v2.75c0 .78-.47 1.25-1.25 1.25h-3.5c-.77 0-1.25-.47-1.25-1.25v-2.75c0-.77 .48-1.25 1.25-1.25Z", low: true },
  { part: "boxes", as: "body", d: "M9.75 9h3.5c.78 0 1.25 .48 1.25 1.25v2.75c0 .78-.47 1.25-1.25 1.25h-3.5c-.77 0-1.25-.47-1.25-1.25v-2.75c0-.77 .48-1.25 1.25-1.25Z", low: true },
  { part: "top", as: "body", d: "M6.25 1.75h3.5c.78 0 1.25 .48 1.25 1.25v2.75c0 .78-.47 1.25-1.25 1.25h-3.5c-.77 0-1.25-.47-1.25-1.25v-2.75c0-.77 .48-1.25 1.25-1.25Z", stone: true },
  { part: "upper", as: "line", d: "M8 3.65v1.45", cut: true },
  { part: "lines", as: "line", d: "M4.5 10.9v1.45M11.5 10.9v1.45", cut: true },
]

/* One more is stacked. */
const landing = hop(0.8, "8px 7px")
const motion: IconMotion = {
  boxes: settle(0.2, { delay: 120 }),
  top: landing,
  upper: landing,
  lines: settle(0.2, { delay: 120 }),
}

function ContainersIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ContainersIcon }
