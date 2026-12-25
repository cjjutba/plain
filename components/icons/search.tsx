import { Icon, look, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lens", as: "body", d: "M7 2c-3.2 0-5 1.8-5 5s1.8 5 5 5 5-1.8 5-5-1.8-5-5-5Z" },
  { part: "glint", as: "line", d: "M4.8 6.7c.1-.95.75-1.65 1.75-1.8", cut: true, filled: true },
  { part: "handle", as: "line", d: "M11 11l2.9 2.9", stone: true },
]

/* The lens looks round in a loop and the handle trails after it. */
const motion: IconMotion = {
  lens: look(1.1),
  glint: look(1.1),
  handle: look(0.8, { delay: 40 }),
}

function SearchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SearchIcon }
