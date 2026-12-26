import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lens", as: "body", d: "M12.5 7a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true, joined: true },
  { part: "handle", as: "line", d: "M11 11l3.5 3.5" },
  { part: "mark", as: "line", d: "M5.25 5.25l3.5 3.5M8.75 5.25l-3.5 3.5", cut: true, stone: true },
]

/* Nothing is there. */
const motion: IconMotion = {
  lens: settle(0.3),
  handle: settle(0.3),
  mark: pop(0.6, "7px 7px"),
}

function SearchXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SearchXIcon }
