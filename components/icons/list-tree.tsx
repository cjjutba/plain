import { Icon, draw, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "links", as: "line", d: "M3.5 4.5v6c0 1.35.65 2 2 2h1.25M3.5 7.75h3.25" },
  { part: "rows", as: "line", d: "M2 3h9" },
  { part: "mark", as: "line", d: "M9 7.75h5.5M9 12.5h5.5", stone: true },
]

/* The branches grow. */
const motion: IconMotion = {
  links: draw(),
  rows: settle(0.2),
  mark: nudge(0.8, 0),
}

function ListTreeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListTreeIcon }
