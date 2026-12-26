import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M3.75 2h8.5c1.4 0 2.25 .86 2.25 2.25v4.5c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-4.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M6.4 4.9l3.2 3.2M9.6 4.9l-3.2 3.2", cut: true, stone: true },
  { part: "foot", as: "line", d: "M8 11v3M5.25 14h5.5" },
]

/* It has a problem. */
const motion: IconMotion = {
  screen: settle(0.3),
  foot: settle(0.1),
  mark: jiggle(10, "8px 6.5px"),
}

function MonitorXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MonitorXIcon }
