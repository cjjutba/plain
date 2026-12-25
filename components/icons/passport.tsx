import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cover", as: "body", d: "M5 1.5h6c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "globe", as: "line", d: "M10.75 6.5a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0ZM5.5 6.5h5", cut: true, stone: true },
  { part: "line", as: "line", d: "M5.75 12h4.5", cut: true },
]

/* The globe turns on the cover. */
const motion: IconMotion = {
  cover: settle(0.4),
  globe: turn(180, "8px 6.5px"),
  line: settle(0.4),
}

function PassportIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PassportIcon }
