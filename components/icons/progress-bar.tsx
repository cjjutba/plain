import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "track", as: "body", d: "M3.95 5.25h8.1c1.67 0 2.7 1.03 2.7 2.7v.1c0 1.67-1.03 2.7-2.7 2.7h-8.1c-1.67 0-2.7-1.03-2.7-2.7v-.1c0-1.67 1.03-2.7 2.7-2.7Z", low: true },
  { part: "mark", as: "line", d: "M4.1 8h4.4", cut: true, stone: true },
]

/* It fills up. */
const motion: IconMotion = {
  track: settle(0.1),
  mark: stretch(1.45, "4.1px 8px"),
}

function ProgressBarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ProgressBarIcon }
