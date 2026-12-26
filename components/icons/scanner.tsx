import { Icon, nudge, pop, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lid", as: "line", d: "M2 7.5L12.75 2.5", stone: true },
  { part: "body", as: "body", d: "M3.25 7.5h9.5c1.09 0 1.75 .67 1.75 1.75v2.5c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-2.5c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "line", as: "line", d: "M4 10.5h5", cut: true },
  { part: "light", as: "line", d: "M11.9 10.5h.1", cut: true },
]

/* The light passes over. */
const motion: IconMotion = {
  lid: swing(-5, "2px 7.5px"),
  body: settle(0.2),
  line: nudge(1, 0),
  light: pop(0.1, "11.95px 10.5px"),
}

function ScannerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ScannerIcon }
