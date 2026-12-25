import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M3.25 1.5h9.5c1.09 0 1.75 .67 1.75 1.75v1.5c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-1.5c0-1.08 .67-1.75 1.75-1.75Z", low: true },
  { part: "top", as: "dot", d: "M5.25 4a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true },
  { part: "top", as: "line", d: "M8.5 4h3", cut: true },
  { part: "bottom", as: "body", d: "M3.25 9.5h3c1.09 0 1.75 .67 1.75 1.75v1.5c0 1.09-.66 1.75-1.75 1.75h-3c-1.08 0-1.75-.66-1.75-1.75v-1.5c0-1.08 .67-1.75 1.75-1.75Z", low: true },
  { part: "bottom", as: "dot", d: "M5.25 12a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true },
  { part: "mark", as: "line", d: "M12.25 14.5v-4.75M10.25 11.6L11.8 10.05Q12.25 9.44 12.7 10.05L14.25 11.6", stone: true },
]

/* The new version goes up. */
const motion: IconMotion = {
  top: nudge(-0.7, 0),
  bottom: nudge(0.5, 0, { delay: 60 }),
  mark: nudge(0, -0.9),
}

function ServerUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ServerUpIcon }
