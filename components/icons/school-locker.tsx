import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M5.25 1.5h5.5c1.09 0 1.75 .67 1.75 1.75v9.5c0 1.09-.66 1.75-1.75 1.75h-5.5c-1.08 0-1.75-.66-1.75-1.75v-9.5c0-1.08 .67-1.75 1.75-1.75Z", low: true },
  { part: "vents", as: "line", d: "M6.25 4.25h3.5M6.25 6.25h3.5", cut: true },
  { part: "mark", as: "line", d: "M10 9v1.75", cut: true, stone: true },
]

/* The door swings. */
const motion: IconMotion = {
  case: settle(0.3),
  vents: settle(0.3),
  mark: nudge(0, 0.9),
}

function SchoolLockerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SchoolLockerIcon }
