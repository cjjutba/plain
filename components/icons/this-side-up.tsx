import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M4.25 1.5h7.5c1.71 0 2.75 1.05 2.75 2.75v7.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-7.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "mark", as: "line", d: "M5.5 9.25V4.5M3.9 5.85L5.05 4.7Q5.5 4.09 5.95 4.7L7.1 5.85M10.5 9.25V4.5M8.9 5.85L10.05 4.7Q10.5 4.09 10.95 4.7L12.1 5.85", cut: true, stone: true },
  { part: "line", as: "line", d: "M4 12h8", cut: true },
]

/* Up is up. */
const motion: IconMotion = {
  box: settle(0.2),
  mark: nudge(0, -0.8),
  line: settle(0.2),
}

function ThisSideUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ThisSideUpIcon }
