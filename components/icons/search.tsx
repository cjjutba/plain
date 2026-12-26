import { Icon, look, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M11.17 11.17L14.5 14.5", stone: true },
  { part: "lens", as: "body", d: "M12.5 7a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true, joined: true },
]

/* The glass looks round in a loop, and the handle is late on every turn. It turns about the middle of the lens, so it never leaves the edge. */
const looking = look(1.1)
const motion: IconMotion = {
  lens: looking,
  handle: [...looking, trail(looking[0], 7, "7px 7px", 80)],
}

function SearchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SearchIcon }
