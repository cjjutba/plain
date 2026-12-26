import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "data", as: "body", d: "M8 1.5c3.4 0 5.5 1 5.5 2.5v8c0 1.5-2.1 2.5-5.5 2.5S2.5 13.5 2.5 12V4C2.5 2.5 4.6 1.5 8 1.5Z", low: true, joined: true },
  { part: "top", as: "line", d: "M2.75 4.5C3.4 5.75 5.35 6.5 8 6.5s4.6-.75 5.25-2", cut: true },
  { part: "mark", as: "line", d: "M8 8.35v4M9.6 10.9L8.45 12.05Q8 12.66 7.55 12.05L6.4 10.9", cut: true, stone: true },
]

/* The data comes down. */
const motion: IconMotion = {
  data: settle(0.4),
  top: settle(0.4),
  mark: nudge(0, 0.7),
}

function DatabaseDownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DatabaseDownIcon }
