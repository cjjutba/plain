import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cell", as: "body", d: "M4 1.5h8c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "bars", as: "line", d: "M5 1.75v12.5M8 1.75v12.5M11 1.75v12.5", cut: true },
  { part: "bar", as: "line", d: "M1.75 8h12.5", cut: true, joined: true, stone: true },
]

/* The bars slide shut. */
const motion: IconMotion = {
  cell: settle(0.2),
  bars: nudge(0.8, 0),
  bar: settle(0.2),
}

function PrisonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PrisonIcon }
