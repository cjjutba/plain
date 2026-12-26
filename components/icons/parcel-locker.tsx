import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M4.25 1.5h7.5c1.71 0 2.75 1.05 2.75 2.75v7.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-7.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "lines", as: "line", d: "M8 1.75v12.5M1.75 6.5H8M8 9.5h6.25", cut: true },
  { part: "knobs", as: "line", d: "M5.75 4.1v.1M5.75 10.4v.1M10.25 11.9v.1", cut: true },
  { part: "mark", as: "line", d: "M10.25 5.25v.75", cut: true, stone: true },
]

/* A door unlocks. */
const motion: IconMotion = {
  case: settle(0.2),
  lines: settle(0.2),
  knobs: settle(0.2),
  mark: nudge(0.8, 0),
}

function ParcelLockerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ParcelLockerIcon }
