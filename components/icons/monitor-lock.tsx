import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M3.75 2h8.5c1.4 0 2.25 .86 2.25 2.25v4.5c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-4.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M6.75 6.5v-1a1.25 1.25 0 0 1 2.5 0v1M6 6.5h4v2.25H6Z", cut: true, stone: true },
  { part: "foot", as: "line", d: "M8 11v3M5.25 14h5.5" },
]

/* The screen is locked. */
const motion: IconMotion = {
  screen: settle(0.3),
  mark: hop(0.7, "8px 8.75px"),
  foot: settle(0.3),
}

function MonitorLockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MonitorLockIcon }
