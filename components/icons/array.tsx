import { Icon, hop, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M4.5 2.5H3c-.65 0-1 .35-1 1v9c0 .65.35 1 1 1h1.5" },
  { part: "right", as: "line", d: "M11.5 2.5H13c.65 0 1 .35 1 1v9c0 .65-.35 1-1 1h-1.5" },
  { part: "dots", as: "dot", d: "M6.05 8a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", stone: true },
  { part: "dots", as: "dot", d: "M8.8 8a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", stone: true },
  { part: "dots", as: "dot", d: "M11.55 8a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", stone: true },
]

/* The items hop by. */
const motion: IconMotion = {
  left: nudge(-0.6, 0),
  right: nudge(0.6, 0),
  dots: hop(1, "8px 9px"),
}

function ArrayIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrayIcon }
