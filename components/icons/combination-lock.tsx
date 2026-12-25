import { Icon, nudge, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shackle", as: "line", d: "M5 5.75V4.5a3 3 0 0 1 6 0v1.25" },
  { part: "body", as: "body", d: "M12.75 9.75a4.75 4.75 0 1 1 -9.5 0a4.75 4.75 0 1 1 9.5 0Z", low: true },
  { part: "ticks", as: "line", d: "M8 6.9v.1M10.85 9.75h.1M8 12.55v.1M5.05 9.75h.1", cut: true },
  { part: "mark", as: "line", d: "M8 9.75l1.1-1.1", cut: true, stone: true },
]

/* It clicks shut. */
const motion: IconMotion = {
  ticks: settle(0.2),
  shackle: nudge(0, 0.5),
  body: settle(0.3),
  mark: turn(360, "8px 9.75px"),
}

function CombinationLockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CombinationLockIcon }
