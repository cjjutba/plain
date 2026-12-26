import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M3 5.75h10M3 10.25h10" },
  { part: "mark", as: "line", d: "M10.75 2l-5.5 12", joined: true, stone: true },
]

/* It is crossed out. */
const motion: IconMotion = {
  lines: settle(0.3),
  mark: draw(),
}

function NotEqualIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NotEqualIcon }
