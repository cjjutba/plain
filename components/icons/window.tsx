import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.75 1.5h6.5c1.4 0 2.25 .86 2.25 2.25v6.5c0 1.4-.85 2.25-2.25 2.25h-6.5c-1.39 0-2.25-.85-2.25-2.25v-6.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "bars", as: "line", d: "M8 1.75v10.5M2.75 7h10.5", cut: true },
  { part: "sill", as: "line", d: "M1.5 14.5h13", stone: true },
]

/* The frame sinks, and the sill narrows under it. */
const motion: IconMotion = {
  frame: settle(0.3),
  bars: settle(0.3),
  sill: stretch(0.85, "8px 14.5px"),
}

function WindowIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WindowIcon }
