import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M6 4.25V2.5c0-.65.35-1 1-1h2c.65 0 1 .35 1 1v1.75" },
  { part: "case", as: "body", d: "M5.5 4.25h5c1.55 0 2.5 .95 2.5 2.5v3.75c0 1.55-.95 2.5-2.5 2.5h-5c-1.55 0-2.5-.95-2.5-2.5v-3.75c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "ribs", as: "line", d: "M6.25 7v3.25M9.75 7v3.25", cut: true, stone: true },
  { part: "wheels", as: "line", d: "M5.5 13.25v1.25M10.5 13.25v1.25" },
]

/* It is pulled along. */
const motion: IconMotion = {
  handle: swing(8, "10.5px 14px"),
  case: swing(8, "10.5px 14px"),
  ribs: swing(8, "10.5px 14px"),
  wheels: swing(8, "10.5px 14px"),
}

function LuggageIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LuggageIcon }
