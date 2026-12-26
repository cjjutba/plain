import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M3.75 2h8.5c1.4 0 2.25 .86 2.25 2.25v4.5c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-4.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M6.5 4.75L4.75 6.5 6.5 8.25M9.5 4.75l1.75 1.75L9.5 8.25", cut: true, stone: true },
  { part: "foot", as: "line", d: "M8 11v3M5.25 14h5.5" },
]

/* The brackets open. */
const motion: IconMotion = {
  screen: settle(0.3),
  foot: settle(0.1),
  mark: stretch(1.15, "8px 6.5px"),
}

function MonitorCodeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MonitorCodeIcon }
