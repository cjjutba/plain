import { Icon, draw, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5.25 2.5h5.5c1.71 0 2.75 1.05 2.75 2.75v6.5c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-6.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "line", as: "line", d: "M2.5 6.5h11", cut: true },
  { part: "rings", as: "line", d: "M5.5 1.25v2.5M10.5 1.25v2.5" },
  { part: "slash", as: "line", d: "M2 2l12 12", over: true, stone: true },
]

/* The day is taken off. */
const motion: IconMotion = {
  page: settle(0.4),
  line: settle(0.4),
  rings: hop(0.6, "8px 4px"),
  slash: draw(),
}

function CalendarOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CalendarOffIcon }
