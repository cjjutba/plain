import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rice", as: "body", d: "M3.25 7a4.75 4.75 0 0 1 9.5 0Z", stone: true },
  { part: "grains", as: "line", d: "M5.6 5.5l.35-.25M7.6 4.25l.4.1M10 5.3l.25.3", cut: true },
  { part: "bowl", as: "body", d: "M2.25 7h11.5c.5 0 .75.25.75.75 0 2.6-1.5 4.75-3.75 5.75H5.25C3 12.5 1.5 10.35 1.5 7.75c0-.5.25-.75.75-.75Z", over: true, low: true },
  { part: "foot", as: "line", d: "M5.5 14.5h5" },
]

/* Freshly cooked. */
const motion: IconMotion = {
  rice: nudge(0, -0.6),
  grains: nudge(0, -0.6),
  bowl: settle(0.3),
  foot: settle(0.1),
}

function RiceBowlIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RiceBowlIcon }
