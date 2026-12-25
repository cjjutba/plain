import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M1.5 3H6.5M1.5 6.35H6.5M1.5 9.7H6.5M1.5 13H5" },
  { part: "mark", as: "line", d: "M9.5 3h5M9.5 6.35h5M9.5 9.7h5M9.5 13H13", stone: true },
]

/* The columns fill up. */
const motion: IconMotion = {
  one: nudge(-0.6, 0),
  mark: nudge(0.6, 0),
}

function TextColumnsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TextColumnsIcon }
