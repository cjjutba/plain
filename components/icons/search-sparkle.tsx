import { Icon, drift, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lens", as: "body", d: "M12.5 7a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true, joined: true },
  { part: "handle", as: "line", d: "M11 11l3.5 3.5" },
  { part: "mark", as: "body", d: "M7 4.1C7.46 6.12 7.88 6.54 9.9 7C7.88 7.46 7.46 7.88 7 9.9C6.54 7.88 6.12 7.46 4.1 7C6.12 6.54 6.54 6.12 7 4.1Z", cut: true, stone: true },
]

/* It finds the answer. */
const motion: IconMotion = {
  lens: drift(0.7),
  handle: drift(0.7),
  mark: turn(90, "7px 7px"),
}

function SearchSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SearchSparkleIcon }
