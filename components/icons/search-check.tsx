import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lens", as: "body", d: "M12.5 7a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true, joined: true },
  { part: "handle", as: "line", d: "M11 11l3.5 3.5" },
  { part: "mark", as: "line", d: "M4.8 7.52l1.49 1.49 2.92 -3.3", cut: true, stone: true },
]

/* It is found. */
const motion: IconMotion = {
  lens: settle(0.3),
  handle: settle(0.3),
  mark: draw(),
}

function SearchCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SearchCheckIcon }
