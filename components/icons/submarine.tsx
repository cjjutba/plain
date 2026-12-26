import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "periscope", as: "line", d: "M7.75 4.55V2.5c0-.65.35-1 1-1h1" },
  { part: "tower", as: "body", d: "M6.9 4.5h1.95c.56 0 .9 .34 .9 .9v1.6h-3.75v-1.6c0-.56 .34-.9 .9-.9Z", joined: true, stone: true },
  { part: "hull", as: "body", d: "M4 7h6.75c2.35 0 3.75 1.3 3.75 3.25s-1.4 3.25-3.75 3.25H4c-.7 0-1.25-.2-1.65-.6L1.5 14V6.5l.85 1.1C2.75 7.2 3.3 7 4 7Z", low: true },
  { part: "windows", as: "line", d: "M6 10.25h.1M8.5 10.25h.1M11 10.25h.1", cut: true },
]

/* It dives a little. */
const motion: IconMotion = {
  periscope: nudge(0, 0.8),
  tower: nudge(0, 0.8),
  hull: nudge(0, 0.8),
  windows: nudge(0, 0.8),
}

function SubmarineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SubmarineIcon }
