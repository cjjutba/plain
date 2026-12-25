import { Icon, look, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lens", as: "body", d: "M12.5 7a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true },
  { part: "handle", as: "line", d: "M10.9 10.9l3.6 3.6", stone: true },
]

/* The lens looks round in a loop and the handle trails after it. */
const motion: IconMotion = {
  lens: look(1.1),
  handle: look(0.8, { delay: 40 }),
}

function SearchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SearchIcon }
