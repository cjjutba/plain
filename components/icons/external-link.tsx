import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "line", d: "M7 2.5H5C3.35 2.5 2.5 3.35 2.5 5v6c0 1.65.85 2.5 2.5 2.5h6c1.65 0 2.5-.85 2.5-2.5V9" },
  { part: "mark", as: "line", d: "M7.5 8.5l5.75-5.75", stone: true },
  { part: "mark", as: "line", d: "M10 2.5h2.5c.65 0 1 .35 1 1V6", stone: true },
]

/* It opens somewhere else. */
const motion: IconMotion = {
  box: settle(0.3),
  mark: nudge(1, -1),
}

function ExternalLinkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ExternalLinkIcon }
