import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "boxes", as: "body", d: "M2.75 8.5h3.5c.78 0 1.25 .48 1.25 1.25v3c0 .78-.47 1.25-1.25 1.25h-3.5c-.77 0-1.25-.47-1.25-1.25v-3c0-.77 .48-1.25 1.25-1.25Z", low: true },
  { part: "boxes", as: "body", d: "M9.75 8.5h3.5c.78 0 1.25 .48 1.25 1.25v3c0 .78-.47 1.25-1.25 1.25h-3.5c-.77 0-1.25-.47-1.25-1.25v-3c0-.77 .48-1.25 1.25-1.25Z", low: true },
  { part: "top", as: "body", d: "M6.25 2h3.5c.78 0 1.25 .48 1.25 1.25v3c0 .78-.47 1.25-1.25 1.25h-3.5c-.77 0-1.25-.47-1.25-1.25v-3c0-.77 .48-1.25 1.25-1.25Z", stone: true },
  { part: "lines", as: "line", d: "M4.5 10.5v1.5M11.5 10.5v1.5M8 4v1.5", cut: true },
]

/* One more is stacked. */
const motion: IconMotion = {
  boxes: settle(0.2, { delay: 120 }),
  top: hop(0.8, "8px 7.5px"),
  lines: settle(0.2),
}

function ContainersIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ContainersIcon }
