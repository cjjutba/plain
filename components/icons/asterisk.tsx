import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M8 2l0 12", joined: true, stone: true },
  { part: "rest", as: "line", d: "M13.2 5l-10.39 6" },
  { part: "rest", as: "line", d: "M13.2 11l-10.39-6" },
]

/* It makes a small turn. */
const motion: IconMotion = {
  one: turn(180),
  rest: turn(180),
}

function AsteriskIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AsteriskIcon }
