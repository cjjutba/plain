import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "trunk", as: "line", d: "M8 14.5v-4.25c0-.9-.3-1.6-.95-2.25L2.9 3.9" },
  { part: "trunk", as: "line", d: "M2.5 7V4.5c0-.65.35-1 1-1H6" },
  { part: "branch", as: "line", d: "M10 7l3.1-3.1", stone: true },
  { part: "branch", as: "line", d: "M13.5 7V4.5c0-.65-.35-1-1-1H10", stone: true },
]

/* One way becomes two. */
const motion: IconMotion = {
  trunk: shift(-0.7, -0.7),
  branch: nudge(1.2, -1.2, { delay: 60 }),
}

function SplitIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SplitIcon }
