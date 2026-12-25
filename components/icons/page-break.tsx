import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M3 1.5v2.75c0 .85.4 1.25 1.25 1.25h7.5c.85 0 1.25-.4 1.25-1.25V1.5" },
  { part: "bottom", as: "line", d: "M3 14.5v-2.75c0-.85.4-1.25 1.25-1.25h7.5c.85 0 1.25.4 1.25 1.25v2.75" },
  { part: "mark", as: "line", d: "M1.5 8h2.25M6.9 8h2.25M12.25 8h2.25", stone: true },
]

/* The pages part. */
const motion: IconMotion = {
  top: nudge(0, -0.6),
  bottom: nudge(0, 0.6),
  mark: settle(0.1),
}

function PageBreakIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PageBreakIcon }
