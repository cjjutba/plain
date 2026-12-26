import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "knot", as: "line", d: "M5.75 5.75h4.5v4.5h-4.5Z" },
  { part: "knot", as: "line", d: "M5.75 5.75h-2a2 2 0 1 1 2-2ZM10.25 5.75v-2a2 2 0 1 1 2 2ZM5.75 10.25v2a2 2 0 1 1-2-2Z" },
  { part: "knot", as: "line", d: "M10.25 10.25h2a2 2 0 1 1-2 2Z", joined: true, stone: true },
]

/* The four loops turn once round, go a little too far and settle. */
const motion: IconMotion = {
  knot: turn(360, "8px 8px", { duration: 850 }),
}

function CommandIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CommandIcon }
