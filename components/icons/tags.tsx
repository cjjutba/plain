import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tag", as: "body", d: "M7.52 1.41l2.92 0c1.42 0 2.15 .73 2.15 2.15l0 2.92c0 .65-.21 1.16-.64 1.63l-3.78 3.78c-.99 .99-2.28 .99-3.27 0L2.1 9.11c-.99-.99-.99-2.28 0-3.27l3.78-3.78c.47-.43 .99-.64 1.63-.64Z", low: true },
  { part: "tag", as: "dot", d: "M10.5 3.9a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z", cut: true },
  { part: "back", as: "line", d: "M14.5 5.5v2.4c0 .85-.3 1.5-.85 2.1L9.5 14.15", stone: true },
]

/* The tags swing. */
const motion: IconMotion = {
  tag: swing(9, "9.6px 3.9px"),
  back: swing(5, "14px 5px"),
}

function TagsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TagsIcon }
