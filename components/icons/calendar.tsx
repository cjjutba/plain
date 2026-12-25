import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5 3h6c1.8 0 3 1.2 3 3v3.1c0 3.15-1.85 5-5 5h-2c-3.15 0-5-1.85-5-5v-3.1c0-1.8 1.2-3 3-3Z" },
  { part: "rings", as: "line", d: "M5.4 1.4v1.6M10.6 1.4v1.6" },
  { part: "line", as: "line", d: "M5 7h6", cut: true },
  { part: "day", as: "dot", d: "M8.62 10.4a1.38 1.38 0 1 0 2.76 0a1.38 1.38 0 1 0 -2.76 0Z", cut: true, stone: true },
]

/* The day hops into place as the rings lift and the page gives. */
const motion: IconMotion = {
  rings: hop(0.9, "8px 4px"),
  day: hop(1.6, "10px 11.6px", { delay: 60 }),
  page: settle(0.5, { delay: 200 }),
  line: settle(0.5, { delay: 200 }),
}

function CalendarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CalendarIcon }
